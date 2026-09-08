import { ReconciledCluster, ReconciliationMetric, ActivityItem } from '../types';

export const HERO_DEMO_SCENARIO: ReconciledCluster = {
  id: "REC-KYC-9921",
  entityType: "Customer Identity (KYC)",
  confidenceScore: 0.96,
  status: "AUTO_RESOLVED",
  sourcesCount: 3,
  provenanceHash: "sha256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
  reconciledAt: "2026-09-08 11:42:19 UTC",
  sources: [
    {
      id: "SRC-A",
      sourceName: "Aadhaar / National KYC Vault",
      sourceType: "KYC_DB",
      timestamp: "2026-03-01 10:14:00",
      data: {
        Name: "Rahul Sharma",
        Phone: "+91 98765 43210",
        City: "Chennai",
        Address: "42 Anna Salai, Guindy",
        Status: "Verified"
      }
    },
    {
      id: "SRC-B",
      sourceName: "Salesforce Global CRM",
      sourceType: "CRM",
      timestamp: "2026-01-15 08:30:00",
      data: {
        Name: "Rahul S.",
        Phone: "+91 98765 43210",
        City: "Chennai",
        Address: "42 Anna Salai",
        Status: "Active"
      }
    },
    {
      id: "SRC-C",
      sourceName: "Core Banking System (CBS)",
      sourceType: "ERP",
      timestamp: "2025-11-20 14:22:00",
      data: {
        Name: "R. Sharma",
        Phone: "+91 98765 43210",
        City: "Chennai",
        Address: "Plot 42 Anna Salai, Chennai 600032",
        Status: "Active"
      }
    }
  ],
  fieldComparisons: [
    {
      field: "Full Name",
      winningValue: "Rahul Sharma",
      winningSource: "Aadhaar / National KYC Vault",
      decisionReason: "Standardized token expansion: 'Rahul Sharma' phonetically validates 'Rahul S.' (0.94) and 'R. Sharma' (0.91). Selected highest authority source (KYC Vault reliability 0.99).",
      confidence: 0.97,
      values: [
        { source: "Aadhaar / National KYC Vault", value: "Rahul Sharma", timestamp: "2026-03-01", reliabilityScore: 0.99 },
        { source: "Salesforce Global CRM", value: "Rahul S.", timestamp: "2026-01-15", reliabilityScore: 0.85 },
        { source: "Core Banking System (CBS)", value: "R. Sharma", timestamp: "2025-11-20", reliabilityScore: 0.92 }
      ]
    },
    {
      field: "Phone Number",
      winningValue: "+91 98765 43210",
      winningSource: "Consensus (3/3 Sources)",
      decisionReason: "100% normalized E.164 consistency across all 3 independent enterprise feeds.",
      confidence: 1.0,
      values: [
        { source: "Aadhaar / National KYC Vault", value: "+91 98765 43210", timestamp: "2026-03-01", reliabilityScore: 0.99 },
        { source: "Salesforce Global CRM", value: "+91 98765 43210", timestamp: "2026-01-15", reliabilityScore: 0.85 },
        { source: "Core Banking System (CBS)", value: "+91 98765 43210", timestamp: "2025-11-20", reliabilityScore: 0.92 }
      ]
    },
    {
      field: "City",
      winningValue: "Chennai",
      winningSource: "Consensus (3/3 Sources)",
      decisionReason: "Exact geographic match across all sources. ISO 3166-2:IN canonical locality verified.",
      confidence: 1.0,
      values: [
        { source: "Aadhaar / National KYC Vault", value: "Chennai", timestamp: "2026-03-01", reliabilityScore: 0.99 },
        { source: "Salesforce Global CRM", value: "Chennai", timestamp: "2026-01-15", reliabilityScore: 0.85 },
        { source: "Core Banking System (CBS)", value: "Chennai", timestamp: "2025-11-20", reliabilityScore: 0.92 }
      ]
    },
    {
      field: "Standardized Address",
      winningValue: "Plot 42 Anna Salai, Guindy, Chennai 600032",
      winningSource: "Enriched Hybrid (KYC + CBS)",
      decisionReason: "Fused Guindy locality from KYC Vault with postal code 600032 from Core Banking record. High resolution geocoding confidence.",
      confidence: 0.94,
      values: [
        { source: "Aadhaar / National KYC Vault", value: "42 Anna Salai, Guindy", timestamp: "2026-03-01", reliabilityScore: 0.99 },
        { source: "Salesforce Global CRM", value: "42 Anna Salai", timestamp: "2026-01-15", reliabilityScore: 0.85 },
        { source: "Core Banking System (CBS)", value: "Plot 42 Anna Salai, Chennai 600032", timestamp: "2025-11-20", reliabilityScore: 0.92 }
      ]
    }
  ],
  goldenRecord: {
    "Entity ID": "VM-REC-88410",
    "Full Name": "Rahul Sharma",
    "Primary Phone": "+91 98765 43210",
    "City": "Chennai",
    "Standardized Address": "Plot 42 Anna Salai, Guindy, Chennai 600032",
    "Match Confidence": "96%",
    "Reconciliation Status": "Golden Record (Sealed)"
  }
};

export const HEALTHCARE_SCENARIO: ReconciledCluster = {
  id: "REC-MED-4412",
  entityType: "Electronic Health Record (EHR)",
  confidenceScore: 0.98,
  status: "AUTO_RESOLVED",
  sourcesCount: 3,
  provenanceHash: "sha256:3b942a129ef45cd8912bcde09a55219e88b81fa3910c284addd288126d0124",
  reconciledAt: "2026-09-08 10:18:42 UTC",
  sources: [
    {
      id: "HOSP-A",
      sourceName: "Epic Systems EHR (City Memorial)",
      sourceType: "EHR",
      timestamp: "2026-02-18 09:12:00",
      data: {
        PatientName: "Elena Rodriguez-Chen",
        MRN: "MRN-884920",
        DOB: "1988-04-14",
        BloodGroup: "O-Positive",
        PrimaryAllergy: "Penicillin G"
      }
    },
    {
      id: "HOSP-B",
      sourceName: "Cerner Millennium (Outpatient Clinic)",
      sourceType: "EHR",
      timestamp: "2025-12-05 16:45:00",
      data: {
        PatientName: "Elena R. Chen",
        MRN: "CLI-9912",
        DOB: "1988-04-14",
        BloodGroup: "O+",
        PrimaryAllergy: "Penicillin"
      }
    },
    {
      id: "HOSP-C",
      sourceName: "LabCorp Diagnostic Feed",
      sourceType: "PORTAL",
      timestamp: "2026-03-02 11:30:00",
      data: {
        PatientName: "Rodriguez-Chen, Elena",
        MRN: "LAB-40410",
        DOB: "1988-04-14",
        BloodGroup: "O+",
        PrimaryAllergy: "Severe: Penicillin"
      }
    }
  ],
  fieldComparisons: [
    {
      field: "Patient Legal Name",
      winningValue: "Elena Rodriguez-Chen",
      winningSource: "Epic Systems EHR",
      decisionReason: "Hyphenated surname validated across all 3 tokens. Standard hospital registry protocol overrides inverted lab nomenclature.",
      confidence: 0.99,
      values: [
        { source: "Epic Systems EHR", value: "Elena Rodriguez-Chen", timestamp: "2026-02-18", reliabilityScore: 0.98 },
        { source: "Cerner Millennium", value: "Elena R. Chen", timestamp: "2025-12-05", reliabilityScore: 0.90 },
        { source: "LabCorp Diagnostic", value: "Rodriguez-Chen, Elena", timestamp: "2026-03-02", reliabilityScore: 0.95 }
      ]
    },
    {
      field: "Critical Allergy Profile",
      winningValue: "Severe: Penicillin G & Beta-Lactams",
      winningSource: "LabCorp Diagnostic + Epic EHR",
      decisionReason: "Clinical safety threshold rule: maximum allergy severity retained to avoid medication adverse events.",
      confidence: 0.98,
      values: [
        { source: "Epic Systems EHR", value: "Penicillin G", timestamp: "2026-02-18", reliabilityScore: 0.98 },
        { source: "Cerner Millennium", value: "Penicillin", timestamp: "2025-12-05", reliabilityScore: 0.90 },
        { source: "LabCorp Diagnostic", value: "Severe: Penicillin", timestamp: "2026-03-02", reliabilityScore: 0.95 }
      ]
    },
    {
      field: "Date of Birth",
      winningValue: "1988-04-14",
      winningSource: "Consensus (3/3 Sources)",
      decisionReason: "Exact ISO-8601 date match across all clinical systems.",
      confidence: 1.0,
      values: [
        { source: "Epic Systems EHR", value: "1988-04-14", timestamp: "2026-02-18", reliabilityScore: 0.98 },
        { source: "Cerner Millennium", value: "1988-04-14", timestamp: "2025-12-05", reliabilityScore: 0.90 },
        { source: "LabCorp Diagnostic", value: "1988-04-14", timestamp: "2026-03-02", reliabilityScore: 0.95 }
      ]
    }
  ],
  goldenRecord: {
    "Enterprise MPI": "EMPI-984019",
    "Patient Legal Name": "Elena Rodriguez-Chen",
    "Date of Birth": "1988-04-14",
    "Blood Group": "O+",
    "Critical Allergy Profile": "Severe: Penicillin G & Beta-Lactams",
    "Match Confidence": "98%",
    "Reconciliation Status": "Golden Patient Record"
  }
};

export const ECOMMERCE_SCENARIO: ReconciledCluster = {
  id: "REC-SKU-7721",
  entityType: "Multi-Marketplace Catalog SKU",
  confidenceScore: 0.94,
  status: "AUTO_RESOLVED",
  sourcesCount: 3,
  provenanceHash: "sha256:8891cf1209ba43ec9821de4091a55219e88b81fa3910c284addd288126d8841",
  reconciledAt: "2026-09-08 09:35:10 UTC",
  sources: [
    {
      id: "AMZN",
      sourceName: "Amazon Seller Central Feed",
      sourceType: "PORTAL",
      timestamp: "2026-03-05 14:00:00",
      data: {
        Title: "Sony WH-1000XM5 Wireless Noise Canceling Headphones - Black",
        GTIN: "00027242924048",
        Stock: 142,
        MSRP: "$399.99"
      }
    },
    {
      id: "SHOPIFY",
      sourceName: "Direct Shopify Flagship Store",
      sourceType: "PORTAL",
      timestamp: "2026-03-05 14:15:00",
      data: {
        Title: "Sony WH1000XM5 Over-Ear Headphones (Black)",
        GTIN: "027242924048",
        Stock: 138,
        MSRP: "$398.00"
      }
    },
    {
      id: "SAP-ERP",
      sourceName: "Central Warehouse SAP ERP",
      sourceType: "ERP",
      timestamp: "2026-03-05 14:20:00",
      data: {
        Title: "SONY HEADPHONE WH-1000XM5/B",
        GTIN: "00027242924048",
        Stock: 140,
        MSRP: "$399.99"
      }
    }
  ],
  fieldComparisons: [
    {
      field: "Canonical Product Title",
      winningValue: "Sony WH-1000XM5 Wireless Noise Canceling Headphones (Black)",
      winningSource: "Enriched Hybrid (Amazon + Direct Store)",
      decisionReason: "Normalized GTIN-14 match '00027242924048' (100% confidence). SEO-optimized product title generated preserving manufacturer model code.",
      confidence: 0.96,
      values: [
        { source: "Amazon Seller Central", value: "Sony WH-1000XM5 Wireless Noise Canceling Headphones - Black", timestamp: "2026-03-05", reliabilityScore: 0.90 },
        { source: "Shopify Store", value: "Sony WH1000XM5 Over-Ear Headphones (Black)", timestamp: "2026-03-05", reliabilityScore: 0.95 },
        { source: "Central Warehouse SAP", value: "SONY HEADPHONE WH-1000XM5/B", timestamp: "2026-03-05", reliabilityScore: 0.99 }
      ]
    },
    {
      field: "Available Physical Stock",
      winningValue: 140,
      winningSource: "Central Warehouse SAP ERP",
      decisionReason: "Physical warehouse ERP stock count prioritized over cached third-party channel feeds. Timestamp freshness 14:20 UTC.",
      confidence: 0.98,
      values: [
        { source: "Amazon Seller Central", value: 142, timestamp: "2026-03-05", reliabilityScore: 0.88 },
        { source: "Shopify Store", value: 138, timestamp: "2026-03-05", reliabilityScore: 0.91 },
        { source: "Central Warehouse SAP", value: 140, timestamp: "2026-03-05", reliabilityScore: 0.99 }
      ]
    }
  ],
  goldenRecord: {
    "Master SKU": "SNY-WH1000XM5-BLK",
    "Canonical Title": "Sony WH-1000XM5 Wireless Noise Canceling Headphones (Black)",
    "GTIN-14": "00027242924048",
    "Harmonized MSRP": "$399.99",
    "Verified Physical Stock": 140,
    "Match Confidence": "94%",
    "Reconciliation Status": "Golden Catalog Record"
  }
};

export const ENTERPRISE_METRICS: ReconciliationMetric = {
  totalProcessed: 1428950,
  duplicatesDetected: 34210,
  conflictsResolved: 18940,
  avgConfidence: 98.4,
  sourcesBreakdown: [
    { name: "Salesforce CRM", percentage: 38, count: 542900, color: "#F4512A" },
    { name: "SAP S/4HANA ERP", percentage: 29, count: 414400, color: "#FB7A53" },
    { name: "PostgreSQL Billing", percentage: 21, count: 299800, color: "#FDA788" },
    { name: "Govt / KYC Portals", percentage: 12, count: 171850, color: "#1E2228" }
  ]
};

export const RECENT_ACTIVITIES: ActivityItem[] = [
  {
    id: "ACT-8841",
    timestamp: "Just now",
    entity: "Customer #894021 (R. Sharma / Rahul S.)",
    type: "AUTO_MERGE",
    description: "Reconciled 3 conflicting sources across KYC & CRM feeds with 96% confidence score.",
    confidence: 0.96,
    sources: ["Aadhaar KYC", "Salesforce", "Core Banking"]
  },
  {
    id: "ACT-8840",
    timestamp: "2 mins ago",
    entity: "Patient #EMPI-984019 (Elena Rodriguez)",
    type: "EVIDENCE_SEALED",
    description: "Merged duplicate MRN records. Cryptographic evidence token generated & anchored.",
    confidence: 0.98,
    sources: ["Epic EHR", "Cerner", "LabCorp"]
  },
  {
    id: "ACT-8839",
    timestamp: "6 mins ago",
    entity: "Merchant Entity #TAX-7729 (Apex Retailers Inc)",
    type: "CONFLICT_DETECTED",
    description: "Address divergence (DE vs TX tax jurisdiction) routed to policy threshold rule.",
    confidence: 0.88,
    sources: ["Stripe Connect", "IRS TIN Database"]
  },
  {
    id: "ACT-8838",
    timestamp: "14 mins ago",
    entity: "Global SKU #SNY-WH1000XM5-BLK",
    type: "AUTO_MERGE",
    description: "Overrode stale marketplace stock cache with central SAP ERP warehouse ledger.",
    confidence: 0.94,
    sources: ["Amazon Seller", "Shopify", "SAP ERP"]
  }
];

export const USE_CASES_DATA = [
  {
    id: "healthcare",
    title: "Healthcare & Life Sciences",
    badge: "Patient Safety & HIPAA",
    headline: "Eliminate duplicate patient identities without risking clinical errors",
    conflictText: "Patients visit different clinics, urgent care centers, and labs where names are typed phonetically, insurance IDs vary, and nicknames or hyphenated surnames cause fragmentation.",
    solutionText: "VeriMerge performs clinical field-matching across MRNs, DOBs, and addresses. It seals every decision with a provenance audit trail so doctors always know the exact clinical source.",
    impact: "99.8% duplicate resolution, 0% overwriting of critical allergy warnings.",
    icon: "HeartPulse"
  },
  {
    id: "banking",
    title: "Banking, AML & KYC",
    badge: "FinTech Compliance",
    headline: "Unify fragmented customer profiles across legacy core banking silos",
    conflictText: "Decades of M&A leave tier-1 banks with customer data scattered across credit cards, mortgages, and wealth portals. Conflicting addresses block KYC re-verification.",
    solutionText: "Calculates Bayesian confidence scores, tests government identity databases, and automatically resolves 94% of duplicate records while logging verifiable lineage for regulators.",
    impact: "65% drop in manual remediation queues, audited by Big-4 compliance teams.",
    icon: "Landmark"
  },
  {
    id: "gov-id",
    title: "Government & Civic Registries",
    badge: "Public Trust",
    headline: "Harmonize citizen records across national IDs, civil registries, and tax authorities",
    conflictText: "Citizens change residential jurisdictions, renew passports, or have slight transliteration discrepancies across multilingual regional registries.",
    solutionText: "Deterministic and probabilistic thresholding cross-references primary biometrics, tax identifiers, and residential history without deleting ancestral audit logs.",
    impact: "Zero citizen disenfranchisement from accidental merge overwrites.",
    icon: "ShieldCheck"
  },
  {
    id: "ecommerce",
    title: "Omnichannel E-Commerce",
    badge: "Retail Operations",
    headline: "Establish one canonical product catalog across thousands of multi-channel feeds",
    conflictText: "Vendors upload overlapping inventory to Amazon, Shopify, Walmart, and TikTok Shop with divergent titles, mismatched GTINs, and out-of-sync stock quantities.",
    solutionText: "VeriMerge clusters identical SKUs, reconciles inventory against real warehouse ledgers, and generates a synchronized Golden Catalog record.",
    impact: "$2.4M saved in overselling penalties and pricing discrepancies.",
    icon: "ShoppingBag"
  }
];

export const PRELOADED_SAMPLE_DATASETS = {
  kyc: `[
  {"Source": "Salesforce_CRM", "Name": "Rahul S.", "Phone": "+91 9876543210", "City": "Chennai", "Status": "Active"},
  {"Source": "Aadhaar_Vault", "Name": "Rahul Sharma", "Phone": "+91 9876543210", "City": "Chennai", "Status": "Verified"},
  {"Source": "Core_Banking", "Name": "R. Sharma", "Phone": "+91 9876543210", "City": "Chennai", "Status": "Active"},
  {"Source": "Credit_Bureau", "Name": "Rahul Sharma", "Phone": "+91 9876543210", "City": "Madras (Chennai)", "Status": "Scored_810"},
  {"Source": "Marketing_List", "Name": "Priya Patel", "Phone": "+91 9123456789", "City": "Mumbai", "Status": "Lead"},
  {"Source": "KYC_Docs", "Name": "Priya M. Patel", "Phone": "+91 9123456789", "City": "Mumbai", "Status": "Verified"}
]`,
  healthcare: `[
  {"Source": "City_Memorial_EHR", "PatientName": "Elena Rodriguez-Chen", "DOB": "1988-04-14", "MRN": "MRN-884920", "Allergy": "Penicillin G"},
  {"Source": "Outpatient_Clinic", "PatientName": "Elena R. Chen", "DOB": "1988-04-14", "MRN": "CLI-9912", "Allergy": "Penicillin"},
  {"Source": "Diagnostic_Lab", "PatientName": "Rodriguez-Chen, Elena", "DOB": "1988-04-14", "MRN": "LAB-40410", "Allergy": "Severe: Penicillin"},
  {"Source": "Urgent_Care_EHR", "PatientName": "Marcus Vance", "DOB": "1975-11-30", "MRN": "MRN-55102", "Allergy": "None"},
  {"Source": "Pharmacy_Portal", "PatientName": "M. Vance", "DOB": "1975-11-30", "MRN": "PHARM-12", "Allergy": "Sulfa Drugs"}
]`,
  ecommerce: `[
  {"Source": "Amazon_US", "SKU": "SNY-1000XM5", "ProductTitle": "Sony WH-1000XM5 Wireless Noise Canceling Headphones - Black", "GTIN": "00027242924048", "Stock": 142, "Price": 399.99},
  {"Source": "Direct_Shopify", "SKU": "SONY-WH-M5-BLK", "ProductTitle": "Sony WH1000XM5 Over-Ear Headphones (Black)", "GTIN": "027242924048", "Stock": 138, "Price": 398.00},
  {"Source": "Central_Warehouse_SAP", "SKU": "SNY-1000XM5", "ProductTitle": "SONY HEADPHONE WH-1000XM5/B", "GTIN": "00027242924048", "Stock": 140, "Price": 399.99}
]`
};
