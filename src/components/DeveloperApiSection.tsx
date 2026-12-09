import { useState } from 'react';
import { 
  Layers, 
  Database, 
  Activity, 
  RefreshCw, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Server,
  Cloud,
  Cpu,
  Share2
} from 'lucide-react';

export default function DeveloperApiSection() {
  const [activeCategory, setActiveCategory] = useState<'warehouses' | 'business' | 'streaming' | 'healthcare'>('warehouses');

  const connectorCategories = {
    warehouses: [
      {
        name: 'Snowflake Data Cloud',
        type: 'Zero-Copy Clone & Direct Table Ingestion',
        status: 'Sub-second Sync',
        latency: '8ms',
        badge: 'Enterprise Certified',
        description: 'Direct SQL query ingestion and zero-copy write-back into curated Golden Master schemas.'
      },
      {
        name: 'Databricks Delta Lake',
        type: 'Delta Table Lakehouse Connector',
        status: 'Real-time Streaming',
        latency: '12ms',
        badge: 'Unity Catalog Ready',
        description: 'Auto-detects duplicates in Apache Spark and Delta Lake tables with unified governance.'
      },
      {
        name: 'Google BigQuery',
        type: 'Cloud Data Warehouse Pipeline',
        status: 'Batch & Stream',
        latency: '14ms',
        badge: 'High Throughput',
        description: 'Bi-directional ingestion supporting partitioned datasets scaling past 100M rows.'
      },
      {
        name: 'PostgreSQL & Enterprise Relational',
        type: 'CDC & WAL Replication Feed',
        status: 'Continuous Sync',
        latency: '5ms',
        badge: 'Native Driver',
        description: 'Real-time change data capture (CDC) streaming record alterations directly to the matching engine.'
      }
    ],
    business: [
      {
        name: 'Salesforce CRM Global',
        type: 'Customer 360 Entity Federation',
        status: 'Bi-directional',
        latency: '18ms',
        badge: 'AppExchange Verified',
        description: 'De-duplicates leads, contacts, and account hierarchies without destructive overwrites.'
      },
      {
        name: 'SAP S/4HANA & NetWeaver',
        type: 'ERP Master Data Synchronization',
        status: 'Audited Sync',
        latency: '24ms',
        badge: 'SAP Gold Partner',
        description: 'Reconciles vendor IDs, procurement records, and business partner masters across international entities.'
      },
      {
        name: 'HubSpot Enterprise CRM',
        type: 'Contact & Company Deduping',
        status: 'Instant Webhook',
        latency: '15ms',
        badge: 'Direct Sync',
        description: 'Automates multi-touchpoint attribution and customer contact unification in real-time.'
      },
      {
        name: 'Workday & Human Capital',
        type: 'Personnel & Employee Registry',
        status: 'Secure Feed',
        latency: '20ms',
        badge: 'Encrypted at Rest',
        description: 'Aligns payroll, employee onboarding records, and contractor entries into a canonical master profile.'
      }
    ],
    streaming: [
      {
        name: 'Apache Kafka Event Streams',
        type: 'High-Velocity Distributed Messaging',
        status: 'Sub-millisecond',
        latency: '3ms',
        badge: '120k msg/sec',
        description: 'Consumes raw streaming transaction topics, clusters matching identities, and produces resolved events.'
      },
      {
        name: 'AWS Kinesis Data Streams',
        type: 'Real-Time Event Processing',
        status: 'Active Pipeline',
        latency: '7ms',
        badge: 'Auto-Scaling',
        description: 'Serverless streaming ingestion pipeline for rapid multi-source event unification.'
      },
      {
        name: 'Enterprise Webhook Gateway',
        type: 'Push Event Ingestion & Dispatch',
        status: 'Instant Callback',
        latency: '9ms',
        badge: 'HMAC Authenticated',
        description: 'Dispatches signed verification webhooks whenever new Golden Records or conflict alerts trigger.'
      },
      {
        name: 'RabbitMQ Enterprise Queue',
        type: 'Message Broker Ingestion',
        status: 'Reliable Delivery',
        latency: '6ms',
        badge: 'Clustered Broker',
        description: 'Handles priority message routing for regulatory compliance checks and fraud prevention alerts.'
      }
    ],
    healthcare: [
      {
        name: 'Epic Systems EHR Integration',
        type: 'FHIR v4 / HL7 Clinical Ingestion',
        status: 'HIPAA Sealed',
        latency: '16ms',
        badge: 'Epic App Orchard',
        description: 'Federates duplicate patient medical record numbers (MRNs) without losing emergency clinical notes.'
      },
      {
        name: 'Cerner / Oracle Health',
        type: 'Clinical Data Exchange',
        status: 'Continuous Sync',
        latency: '22ms',
        badge: 'HL7 Compliant',
        description: 'Aligns diagnostic lab reports, pharmacy records, and patient visits across healthcare networks.'
      },
      {
        name: 'National Provider Identifier (NPI)',
        type: 'Statutory Registry Validation',
        status: 'Authoritative Authority',
        latency: '19ms',
        badge: 'CMS Approved',
        description: 'Cross-checks doctor and clinic credentials against authoritative government health databases.'
      },
      {
        name: 'Athenahealth EHR Hub',
        type: 'Outpatient Practice Federation',
        status: 'Direct API Link',
        latency: '14ms',
        badge: 'Encrypted PHI',
        description: 'Standardizes disparate patient demographics and insurance coverage records with zero data erasure.'
      }
    ]
  };

  return (
    <section id="technology" className="py-24 bg-[#FAF9F5] dark:bg-[#0A0C0E] text-[#121417] dark:text-white border-b border-[#EAE7DF] dark:border-[#222730] relative overflow-hidden transition-colors">
      <div className="absolute inset-0 bg-grid-pattern dark:bg-grid-pattern-dark opacity-40 dark:opacity-30 pointer-events-none" />
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#F4512A]/10 dark:bg-[#F4512A]/15 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF3EF] dark:bg-[#242932] border border-[#F4512A]/25 dark:border-[#343B47] text-[#F4512A] text-xs font-bold uppercase tracking-wider mb-3">
            <Share2 className="w-3.5 h-3.5" />
            <span>Universal Enterprise Connectivity</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#121417] dark:text-white tracking-tight mb-4">
            Connect every data source without custom code
          </h2>
          <p className="text-base sm:text-lg text-[#555A64] dark:text-[#9EA4B0]">
            VeriMerge natively hooks into enterprise data warehouses, streaming event buses, CRMs, and statutory registries. Ingest raw streams and write back certified Golden Records instantly.
          </p>
        </div>

        {/* Interactive Category Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveCategory('warehouses')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeCategory === 'warehouses'
                ? 'bg-[#F4512A] text-white shadow-md shadow-[#F4512A]/25'
                : 'bg-white dark:bg-[#1E2229] text-[#555A64] dark:text-[#9EA4B0] border border-[#E2DFD5] dark:border-transparent hover:bg-[#F2EFE9] dark:hover:bg-[#2A303A] hover:text-[#121417] dark:hover:text-white'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Data Warehouses & Lakes</span>
          </button>
          <button
            onClick={() => setActiveCategory('business')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeCategory === 'business'
                ? 'bg-[#F4512A] text-white shadow-md shadow-[#F4512A]/25'
                : 'bg-white dark:bg-[#1E2229] text-[#555A64] dark:text-[#9EA4B0] border border-[#E2DFD5] dark:border-transparent hover:bg-[#F2EFE9] dark:hover:bg-[#2A303A] hover:text-[#121417] dark:hover:text-white'
            }`}
          >
            <Server className="w-4 h-4" />
            <span>Enterprise CRMs & ERP</span>
          </button>
          <button
            onClick={() => setActiveCategory('streaming')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeCategory === 'streaming'
                ? 'bg-[#F4512A] text-white shadow-md shadow-[#F4512A]/25'
                : 'bg-white dark:bg-[#1E2229] text-[#555A64] dark:text-[#9EA4B0] border border-[#E2DFD5] dark:border-transparent hover:bg-[#F2EFE9] dark:hover:bg-[#2A303A] hover:text-[#121417] dark:hover:text-white'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>Streaming & Event Queues</span>
          </button>
          <button
            onClick={() => setActiveCategory('healthcare')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeCategory === 'healthcare'
                ? 'bg-[#F4512A] text-white shadow-md shadow-[#F4512A]/25'
                : 'bg-white dark:bg-[#1E2229] text-[#555A64] dark:text-[#9EA4B0] border border-[#E2DFD5] dark:border-transparent hover:bg-[#F2EFE9] dark:hover:bg-[#2A303A] hover:text-[#121417] dark:hover:text-white'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Clinical & EHR Feeds</span>
          </button>
        </div>

        {/* Connector Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          {connectorCategories[activeCategory].map((conn, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white dark:bg-[#1A1D22] border border-[#E2DFD5] dark:border-[#2B303A] hover:bg-[#FCFBF8] dark:hover:bg-[#20252E] hover:border-[#F4512A]/60 vm-hover-card text-left shadow-sm dark:shadow-lg relative group"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#EFECE3] dark:border-[#292F3A]">
                <div>
                  <h4 className="text-base font-bold text-[#121417] dark:text-white group-hover:text-[#F4512A] transition-colors">
                    {conn.name}
                  </h4>
                  <div className="text-xs text-[#737882] dark:text-[#8A919E] mt-0.5 font-medium">
                    {conn.type}
                  </div>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FFF3EF] dark:bg-[#242A34] text-[#F4512A] border border-[#F4512A]/25 dark:border-[#3A4150]">
                  {conn.badge}
                </span>
              </div>

              <p className="text-xs text-[#555A64] dark:text-[#AEB4C2] leading-relaxed mb-4">
                {conn.description}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-[#EFECE3] dark:border-[#252A34] text-xs">
                <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                  {conn.status}
                </span>
                <span className="text-[#737882] dark:text-[#8A919E] font-mono">
                  Latency: <strong className="text-[#121417] dark:text-white">{conn.latency}</strong>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Enterprise SLAs & Platform Guarantees Banner */}
        <div className="max-w-5xl mx-auto p-6 rounded-2xl bg-white dark:bg-[#16191E] border border-[#E2DFD5] dark:border-[#2B313D] shadow-xs dark:shadow-none flex flex-wrap items-center justify-between gap-6 text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#F4512A] text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#121417] dark:text-white">
                Enterprise High-Availability & Cryptographic Sealing
              </div>
              <div className="text-xs text-[#555A64] dark:text-[#8F96A4] mt-0.5">
                Every transaction receives an immutable SHA-256 evidence certificate before export.
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#333842] dark:text-[#D0D5E0]">
            <div>
              <span className="text-[#737882] dark:text-[#818794] block uppercase font-bold text-[10px]">Peak Throughput</span>
              <strong className="text-[#121417] dark:text-white text-sm font-mono">120,000 rec/sec</strong>
            </div>
            <div>
              <span className="text-[#737882] dark:text-[#818794] block uppercase font-bold text-[10px]">Uptime SLA</span>
              <strong className="text-emerald-700 dark:text-emerald-400 text-sm font-mono">99.99%</strong>
            </div>
            <div>
              <span className="text-[#737882] dark:text-[#818794] block uppercase font-bold text-[10px]">Governance</span>
              <strong className="text-[#121417] dark:text-white text-sm">SOC 2 Type II</strong>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
