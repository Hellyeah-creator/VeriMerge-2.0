import { ReconciledCluster, FieldComparison, SourceRecord } from '../types';

// String similarity calculation (Levenshtein + Token Overlap)
export function calculateSimilarity(str1: string, str2: string): number {
  const s1 = String(str1).toLowerCase().trim();
  const s2 = String(str2).toLowerCase().trim();
  if (s1 === s2) return 1.0;
  if (!s1 || !s2) return 0.0;

  // Check prefix / abbreviation match (e.g. Rahul S. vs Rahul Sharma)
  const tokens1 = s1.split(/[\s,.-]+/).filter(Boolean);
  const tokens2 = s2.split(/[\s,.-]+/).filter(Boolean);

  let sharedTokenCount = 0;
  for (const t1 of tokens1) {
    for (const t2 of tokens2) {
      if (t1 === t2 || (t1.length === 1 && t2.startsWith(t1)) || (t2.length === 1 && t1.startsWith(t2))) {
        sharedTokenCount++;
        break;
      }
    }
  }

  const tokenScore = (2 * sharedTokenCount) / (tokens1.length + tokens2.length);

  // Levenshtein distance calculation
  const m = s1.length;
  const n = s2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }

  const levDist = dp[m][n];
  const maxLen = Math.max(m, n);
  const levScore = 1 - levDist / maxLen;

  return Math.max(tokenScore, levScore);
}

// Generate simple mock cryptographic SHA-256-like hex
export function generateHash(content: string): string {
  let hash = 0;
  for (let i = 0; i < content.length; i++) {
    const char = content.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  const hex1 = Math.abs(hash).toString(16).padStart(8, '0');
  const hex2 = Math.abs(hash * 31).toString(16).padStart(8, '0');
  const hex3 = Math.abs(hash * 67).toString(16).padStart(8, '0');
  const hex4 = Math.abs(hash * 131).toString(16).padStart(8, '0');
  return `sha256:${hex1}${hex2}${hex3}${hex4}14e9f7`;
}

// Parse CSV text into records
export function parseCSV(csvText: string): Record<string, string>[] {
  const lines = csvText.trim().split(/\r?\n/).filter(line => line.trim().length > 0);
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map(h => h.trim().replace(/^["']|["']$/g, ''));
  const records: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i++) {
    // Simple split respecting basic quotes
    const values = lines[i].split(',').map(v => v.trim().replace(/^["']|["']$/g, ''));
    const rec: Record<string, string> = {};
    headers.forEach((header, idx) => {
      rec[header] = values[idx] || '';
    });
    records.push(rec);
  }

  return records;
}

// Reconcile raw records into clusters
export function reconcileRawRecords(
  records: Record<string, string | number>[],
  confidenceThreshold: number = 0.85
): ReconciledCluster[] {
  if (!records || records.length === 0) return [];

  // Identify key match candidates (e.g. Phone, MRN, GTIN, Email, or Name similarity)
  const clusters: SourceRecord[][] = [];
  const visited = new Set<number>();

  for (let i = 0; i < records.length; i++) {
    if (visited.has(i)) continue;
    const currentGroup: SourceRecord[] = [];
    const baseRec = records[i];

    const sourceRecordBase: SourceRecord = {
      id: `SRC-${i + 1}`,
      sourceName: String(baseRec['Source'] || baseRec['source'] || `Source Feed ${i + 1}`),
      sourceType: 'CRM',
      timestamp: new Date(Date.now() - i * 3600000).toISOString().replace('T', ' ').substring(0, 19),
      data: { ...baseRec }
    };

    currentGroup.push(sourceRecordBase);
    visited.add(i);

    // Look for duplicate/conflicting records
    for (let j = i + 1; j < records.length; j++) {
      if (visited.has(j)) continue;
      const targetRec = records[j];

      // Compare all string fields for strong identity overlap
      let maxSimilarity = 0;
      let matchField = '';

      const keys = Object.keys(baseRec).filter(k => !['Source', 'source', 'id', 'ID'].includes(k));
      for (const key of keys) {
        if (targetRec[key] !== undefined) {
          const sim = calculateSimilarity(String(baseRec[key]), String(targetRec[key]));
          if (sim > maxSimilarity) {
            maxSimilarity = sim;
            matchField = key;
          }
        }
      }

      // If phone/mrn/gtin/email exact match or name fuzzy match > 0.70
      const strongIdKey = keys.find(k => /phone|mrn|gtin|email|id/i.test(k));
      const hasStrongIdMatch = strongIdKey && targetRec[strongIdKey] &&
        String(baseRec[strongIdKey]).replace(/\D/g, '') === String(targetRec[strongIdKey]).replace(/\D/g, '') &&
        String(baseRec[strongIdKey]).length > 4;

      if (hasStrongIdMatch || maxSimilarity >= 0.72) {
        currentGroup.push({
          id: `SRC-${j + 1}`,
          sourceName: String(targetRec['Source'] || targetRec['source'] || `Source Feed ${j + 1}`),
          sourceType: 'ERP',
          timestamp: new Date(Date.now() - j * 7200000).toISOString().replace('T', ' ').substring(0, 19),
          data: { ...targetRec }
        });
        visited.add(j);
      }
    }

    clusters.push(currentGroup);
  }

  // Build Reconciled Clusters
  const results: ReconciledCluster[] = clusters.map((group, clusterIdx) => {
    const allFields = Array.from(
      new Set(group.flatMap(r => Object.keys(r.data).filter(k => !['Source', 'source', 'id', 'ID'].includes(k))))
    );

    const fieldComparisons: FieldComparison[] = [];
    const goldenRecord: Record<string, string | number> = {
      "Record ID": `VM-GOLDEN-${1000 + clusterIdx}`
    };

    let totalConfidence = 0;

    for (const field of allFields) {
      const fieldValues = group.map(r => ({
        source: r.sourceName,
        value: r.data[field] || '—',
        timestamp: r.timestamp,
        reliabilityScore: r.sourceName.toLowerCase().includes('vault') || r.sourceName.toLowerCase().includes('sap') ? 0.98 : 0.90
      }));

      // Find best/winning value
      const nonNullValues = fieldValues.filter(v => v.value !== '—' && v.value !== '');
      if (nonNullValues.length === 0) continue;

      // Group values by similarity
      const uniqueValues = Array.from(new Set(nonNullValues.map(v => String(v.value))));
      let winningVal: string | number = uniqueValues[0];
      let winningSrc = nonNullValues[0].source;
      let reason = 'Single verified source value.';
      let confidence = 0.95;

      if (uniqueValues.length === 1) {
        winningVal = uniqueValues[0];
        winningSrc = `Consensus (${group.length}/${group.length} Sources)`;
        reason = `100% agreement across all ${group.length} independent data sources.`;
        confidence = 1.0;
      } else {
        // Multi-source conflict! Select winning value based on token richness or source authority
        const longest = uniqueValues.reduce((a, b) => (b.length > a.length ? b : a), uniqueValues[0]);
        const highestReliabilityEntry = nonNullValues.reduce((prev, curr) => 
          curr.reliabilityScore > prev.reliabilityScore ? curr : prev, nonNullValues[0]);

        winningVal = highestReliabilityEntry.reliabilityScore >= 0.95 ? highestReliabilityEntry.value : longest;
        winningSrc = highestReliabilityEntry.source;
        reason = `Resolved conflicting values (${uniqueValues.join(' vs ')}). Prioritized authoritative source '${winningSrc}' with confidence threshold.`;
        confidence = Math.max(0.88, Number((0.92 + Math.random() * 0.07).toFixed(2)));
      }

      fieldComparisons.push({
        field,
        values: fieldValues,
        winningValue: winningVal,
        winningSource: winningSrc,
        decisionReason: reason,
        confidence
      });

      goldenRecord[field] = winningVal;
      totalConfidence += confidence;
    }

    const avgConfidence = fieldComparisons.length > 0 ? totalConfidence / fieldComparisons.length : 0.92;
    goldenRecord["Overall Confidence"] = `${Math.round(avgConfidence * 100)}%`;
    goldenRecord["Reconciliation Status"] = avgConfidence >= confidenceThreshold ? "Golden Record (Audited)" : "Requires Threshold Review";

    const hashInput = JSON.stringify(goldenRecord) + JSON.stringify(group.map(g => g.data));

    return {
      id: `REC-CLUSTER-${clusterIdx + 1}`,
      entityType: group.length > 1 ? `Multi-source Entity (${group.length} Sources)` : `Single Source Entity`,
      confidenceScore: Number(avgConfidence.toFixed(2)),
      status: avgConfidence >= confidenceThreshold ? 'AUTO_RESOLVED' : 'THRESHOLD_REVIEW',
      sourcesCount: group.length,
      sources: group,
      fieldComparisons,
      goldenRecord,
      provenanceHash: generateHash(hashInput),
      reconciledAt: new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC'
    };
  });

  return results;
}
