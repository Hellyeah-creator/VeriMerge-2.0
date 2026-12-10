# VeriMerge — Enterprise Data Reconciliation & Golden Record Platform

**Live Website:** [https://verimerge2.vercel.app/](https://verimerge2.vercel.app/)

VeriMerge is an enterprise data reconciliation and entity resolution web platform. It ingests conflicting or duplicate records from disparate data silos (CRMs, ERPs, KYC registries, clinical EHRs, and e-commerce feeds), evaluates field-level similarity and source authority, and synthesizes a single **Golden Record** backed by an auditable, cryptographically sealed provenance trail.

---

## Why VeriMerge?

Organizations frequently store fragmented versions of the same customer, patient, citizen, or product across disconnected systems. Blindly overwriting records destroys auditability and risks costly errors. VeriMerge solves this by:

- **Resolving duplicates without data loss:** Every field decision retains its source origin, timestamp, reliability weight, and mathematical rationale.
- **Deterministic & probabilistic confidence scoring:** Computes calibrated match confidence across attributes and routes records via configurable threshold policies.
- **Auditable provenance:** Generates SHA-256 lineage seals and cryptographic audit certificates for compliance (SOC 2 Type II, HIPAA, GDPR Article 22).

---

## How the Reconciliation Pipeline Works

VeriMerge processes records through a transparent **5-stage pipeline**:

1. **01 — Raw Sources:** Ingests structured and unstructured records from CRMs, ERPs, APIs, CSV/JSON files, and event streams into typed envelopes with immutable timestamps.
2. **02 — Field-Level Matching:** Compares attributes using phonetic, fuzzy token, and semantic matching (e.g., Levenshtein, Double Metaphone, Token Jaccard).
3. **03 — Confidence Score:** Applies multi-attribute Bayesian weighting to produce a calibrated match probability.
4. **04 — Threshold Decision:** Enforces deterministic governance rules (Auto Merge vs. Staged Review vs. Keep Distinct).
5. **05 — Golden Record:** Synthesizes the canonical master entity with bidirectional lineage pointers and a SHA-256 evidence seal.

---

## Key Features

- **Interactive Reconciliation Engine:** Upload CSV/JSON datasets or load sample records to run client-side reconciliation, inspect cluster confidence scores, and export Golden JSON (`src/components/InteractiveReconciler.tsx`).
- **Golden Record & Data Flow Visualizer:** Real-time visualization of multi-source feeds converging into a verified Golden Record (`src/components/DataFlowGoldenRecordVisual.tsx`, `src/components/GoldenRecordVisualizer.tsx`).
- **Evidence & Provenance Inspector:** Interactive tabs for **Visual Provenance Lineage**, **Decision Rule Matrix**, and **Cryptographic Audit Certificate** (`src/components/EvidenceTrustSection.tsx`).
- **Protected Operations Console:** Authenticated dashboard displaying ingestion metrics, reconciliation activity, and cluster SLA status (`src/components/DashboardPreview.tsx`).
- **Firebase Authentication & Account Linking:** Supports **Google OAuth**, **GitHub OAuth**, **Email/Password** (registration, email verification, password reset), and **Anonymous Guest** sessions with one-click linking to permanent Google/GitHub accounts (`src/context/AuthContext.tsx`, `src/lib/firebase.ts`).
- **Backend Token Verification:** Express API gateway verifies Firebase ID tokens via Google's public JWKS (`jose`) on protected routes (`/api/auth/session`, `/api/dashboard/summary`) in `server.ts`.
- **Light & Dark Mode:** Dynamic theme switching across every page, dashboard, and modal (`src/context/ThemeContext.tsx`).

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Motion (`motion/react`), Lucide Icons
- **Auth & Database:** Firebase Authentication & Cloud Firestore (`firebase`)
- **Backend & API:** Express (`server.ts`), `jose` (Firebase ID token verification), `tsx`, `esbuild`

---

## Project Structure

```text
├── src/
│   ├── App.tsx                                  # App shell, view routing & dashboard protection
│   ├── index.css                                # Tailwind v4 config, theme tokens & hover system
│   ├── lib/
│   │   └── firebase.ts                          # Firebase App, Auth, Firestore & OAuth providers
│   ├── context/
│   │   ├── AuthContext.tsx                      # Firebase Auth state, Firestore profile sync & linking
│   │   └── ThemeContext.tsx                     # Light / Dark theme state
│   ├── components/
│   │   ├── Navbar.tsx                           # Sticky navigation & theme toggle
│   │   ├── Hero.tsx                             # Landing hero & 5-stage animated flow preview
│   │   ├── HowItWorks.tsx                       # Interactive 5-stage pipeline & step inspector
│   │   ├── GoldenRecordVisualizer.tsx           # Field-level comparison & rationale explorer
│   │   ├── DataFlowGoldenRecordVisual.tsx       # Source-to-Golden-Record animated conduit
│   │   ├── EvidenceTrustSection.tsx             # Lineage, rule matrix & audit certificate
│   │   ├── DashboardPreview.tsx                 # Operations Console UI
│   │   ├── InteractiveReconciler.tsx            # Live CSV/JSON reconciler & Golden JSON export
│   │   ├── UseCasesSection.tsx                  # Healthcare, Banking/KYC, Gov & E-Commerce cases
│   │   ├── DifferentiatorSection.tsx            # Value proposition comparison
│   │   ├── DeveloperApiSection.tsx              # Enterprise connectors & SLA overview
│   │   ├── LoginPage.tsx                        # Branded login & registration experience
│   │   ├── AuthModal.tsx                        # Quick sign-in / sign-up / password reset modal
│   │   └── Footer.tsx                           # Site footer & links
│   ├── utils/
│   │   └── reconciliationEngine.ts              # Client-side matching & clustering engine
│   └── data/
│       └── mockData.ts                          # Sample datasets, metrics & use-case content
├── server.ts                                    # Express server & Firebase ID token verification
├── firestore.rules                              # Firestore security rules (user-scoped access)
├── .env.example                                 # Environment variable template
└── package.json
```

---

## Local Setup & Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your Firebase Web App configuration:
   ```env
   VITE_FIREBASE_API_KEY="your-api-key"
   VITE_FIREBASE_AUTH_DOMAIN="your-project.firebaseapp.com"
   VITE_FIREBASE_PROJECT_ID="your-project-id"
   VITE_FIREBASE_STORAGE_BUCKET="your-project.firebasestorage.app"
   VITE_FIREBASE_MESSAGING_SENDER_ID="your-sender-id"
   VITE_FIREBASE_APP_ID="your-app-id"
   VITE_FIREBASE_MEASUREMENT_ID="your-measurement-id"
   FIREBASE_PROJECT_ID="your-project-id"
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Typecheck & build for production:**
   ```bash
   npm run lint
   npm run build
   npm start
   ```
