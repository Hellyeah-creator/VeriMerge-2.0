export interface SourceRecord {
  id: string;
  sourceName: string;
  sourceType: 'CRM' | 'ERP' | 'KYC_DB' | 'EHR' | 'PORTAL' | 'BILLING';
  timestamp: string;
  confidenceScore?: number;
  data: Record<string, string | number>;
}

export interface FieldComparison {
  field: string;
  values: {
    source: string;
    value: string | number;
    timestamp: string;
    reliabilityScore: number;
  }[];
  winningValue: string | number;
  winningSource: string;
  decisionReason: string;
  confidence: number;
}

export interface ReconciledCluster {
  id: string;
  entityType: string;
  confidenceScore: number;
  status: 'AUTO_RESOLVED' | 'THRESHOLD_REVIEW' | 'VERIFIED';
  sourcesCount: number;
  sources: SourceRecord[];
  fieldComparisons: FieldComparison[];
  goldenRecord: Record<string, string | number>;
  provenanceHash: string;
  reconciledAt: string;
}

export interface ReconciliationMetric {
  totalProcessed: number;
  duplicatesDetected: number;
  conflictsResolved: number;
  avgConfidence: number;
  sourcesBreakdown: { name: string; percentage: number; count: number; color: string }[];
}

export interface ActivityItem {
  id: string;
  timestamp: string;
  entity: string;
  type: 'AUTO_MERGE' | 'CONFLICT_DETECTED' | 'EVIDENCE_SEALED' | 'MANUAL_OVERRIDE';
  description: string;
  confidence: number;
  sources: string[];
}
