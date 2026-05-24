# RDTII Autopilot

**UN ESCAP Enterprise Dashboard for Digital Trade Regulation Tracking**

A high-fidelity, single-page React application prototype built for the UN Hackathon. RDTII Autopilot helps data analysts track digital trade regulations across ASEAN jurisdictions through an automated **Find → Extract → Cite → Compare** pipeline.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI framework with hooks-based state management |
| **Tailwind CSS 3** | Utility-first styling — "Enterprise Swiss" design language |
| **Lucide React** | Icon library (clean, consistent iconography) |
| **Vite 6** | Lightning-fast dev server & build tool |

---

## Features

### 🛡️ Anti-Hallucination Engine

Every extraction and citation is governed by strict system constraints, permanently visible in the header:

- **ALLOWED**: Extract clauses verbatim · Cite article/section/paragraph · State "not found" · Show original text
- **NOT ALLOWED**: State legal positions not in text · Generate citations without source · Paraphrase without source

### 📊 View 1: Regulatory Alerts Dashboard

Automated daily ingestion feed showing legal changes across ASEAN.

- Volume stats widget: Documents scanned (142) / Updates detected (1) / Unchanged (141)
- High-priority alert cards with severity, pillar tags, and authority badges
- Monospace citation bars tied to source documents
- Muted alerts for stable jurisdictions (visualizing noise filtering)

### 📝 View 2: Multilingual Extraction Audit

Side-by-side translation verification with OCR simulation.

- **Left pane**: Scanned PDF simulation with serif typography, drop shadow, and yellow OCR bounding-box overlay highlighting the extracted clause
- **Right pane**: Clean English extraction with numbered key requirements
- OCR confidence scoring (94.2%)
- Pinned citation footer bar

### ⚖️ View 3: Cross-Country Comparison Engine

Multi-country alignment matrix for clause-level comparison.

- Wide data table with MY / SG / VN column headers
- Requirement, citation, and authority tier rows
- **Conflict detection banner**: Highlights regulatory divergence (Malaysia whitelist removal vs. Singapore)
- **"Escalate for Human Review"** button — demonstrates human-in-the-loop AI design
- Anti-hallucination guarantee footer

### 🏷️ Authority Ranking System

Every citation carries a visual authority tier badge:

| Tier | Style | Source Type |
|---|---|---|
| Tier 1 | 🟢 Green | Official HTML |
| Tier 2 | 🔵 Blue | Official PDF |
| Tier 3 | 🟡 Amber | Unofficial Translation |
| Tier 4 | 🟣 Purple | Guideline |

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/Srinivaas-only/UN-HACKATHON.git
cd UN-HACKATHON

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
rdtii-autopilot/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
└── src/
    ├── main.jsx              # React entry point
    ├── index.css             # Tailwind directives
    ├── App.jsx               # Root layout + view state manager
    └── components/
        ├── Sidebar.jsx       # Left navigation (3 tabs + UN branding)
        ├── Header.jsx        # Top bar + Anti-Hallucination dropdown
        ├── AuthorityBadge.jsx # Reusable tier badge component
        ├── DashboardView.jsx  # Alert feed + volume stats
        ├── AuditView.jsx      # Dual-pane OCR extraction viewer
        └── CompareView.jsx    # Multi-country comparison matrix
```

---

## Design Language

**"UN Enterprise"** — built for scannability and trust:

- **Sidebar**: `bg-slate-900` with `text-slate-300` — active states in `bg-slate-800 text-white`
- **Background**: `bg-slate-50` — maximum whitespace
- **Accents**: UN Blue (`text-blue-700`, `bg-blue-50`), Alert Red (`border-red-500`, `bg-red-50`)
- **Typography**: `font-sans` for UI, `font-mono text-sm` for legal citations
- **Interactions**: Hover states on all interactive elements, crisp transitions

---

## Mock Data

The prototype uses realistic mock data based on actual ASEAN digital trade regulations:

- **Malaysia**: PDPA s.129 — Transfer Impact Assessment (whitelist removed April 2025)
- **Singapore**: PDPA s.26 — Standard contractual clauses + whitelist active
- **Vietnam**: Decree 13/2023/NĐ-CP, Article 25 — Consent + impact assessment

---

## License

UN Hackathon Project — Built for demonstration purposes.

---

> **RDTII Autopilot** · UN ESCAP · Digital Trade Regulation Intelligence