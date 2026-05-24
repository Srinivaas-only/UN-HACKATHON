# RDTII Autopilot

**UN ESCAP Enterprise Dashboard for Digital Trade Regulation Tracking**

**[🌐 Live Demo → https://un-hackathon-seven.vercel.app/](https://un-hackathon-seven.vercel.app/)**

A production-grade, single-page React application built for the UN Hackathon. RDTII Autopilot helps data analysts track digital trade regulations across ASEAN jurisdictions through an automated **Find → Extract → Cite → Compare** pipeline.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI framework with hooks-based state management |
| **Tailwind CSS 3** | Utility-first styling — "Enterprise Swiss" design language |
| **Lucide React** | Icon library (clean, consistent iconography) |
| **Vite 6** | Lightning-fast dev server & build tool |
| **Vercel** | Deployment & hosting |

---

## Features

### 🛡️ Anti-Hallucination Engine

Every extraction and citation is governed by strict system constraints, permanently visible via an interactive dropdown in the header:

**ALLOWED:**
- Extract clauses explicitly found in source documents
- Cite exact article, section, and paragraph
- State "not found" when no baseline match exists
- Render original non-English source text alongside translation

**NOT ALLOWED:**
- State a legal position not written in an extracted clause
- Generate a system citation without a source document link
- Paraphrase legal constraints without showing original source
- Infer compliance status beyond explicit text limits

### 📊 View 1: Regulatory Alerts Dashboard

Automated daily ingestion feed showing legal changes across ASEAN.

- **Volume metric cards**: Documents Scanned Today (142, "Across 40+ country portals") · Updates Detected (1, "Requires review", amber) · System State ("Operational", "All crawlers active", emerald)
- **High-priority alert card** with critical severity indicator, Pillar P6 badge, and Tier 4 authority badge
- **Monospace citation bar** with source document link: `PDPA s.129 (amended) · CBPDT Guidelines, April 2025, Paragraph 7 · pdp.gov.my/cbpdt-guidelines-2025`
- **Performance badge**: "✓ Caught within 24 hours of official publication"
- **Muted alerts** for stable jurisdictions (Thailand, Singapore, Indonesia) visualizing noise filtering

### 📝 View 2: Multilingual Extraction Audit

Side-by-side translation verification with OCR simulation.

- **Left pane**: Enterprise scanned PDF simulation with serif typography, `shadow-md` drop shadow, and `bg-yellow-100/50 border border-yellow-300` OCR bounding-box overlay highlighting the extracted Vietnamese clause
- **Right pane**: Clean English AI translation extraction with numbered key requirements
- **OCR confidence scoring**: Tesseract OCR · 94.2%
- **Pinned citation footer**: `bg-blue-900 text-white` UN Blue banner — "CITATION REFERENCE: Vietnam Government Gazette · Decree 13/2023/NĐ-CP · Article 25, Paragraph 2 · vbpl.vn · Accessed 2026-05-24"

### ⚖️ View 3: Cross-Country Comparison Engine

Multi-country alignment matrix for clause-level comparison.

- Wide data table with MY (Malaysia) / SG (Singapore) / VN (Vietnam) column headers — styled circular country badges
- **Inline citations** per cell: PDPA s.129 + CBPDT 2025 ¶7 · PDPA s.26 Part VIB · Decree 13/2023 Article 25
- **Authority tier badges** per jurisdiction (Tier 1, Tier 2, Tier 4)
- **Conflict detection banner** (responsive `flex flex-col md:flex-row`): Highlights regulatory divergence — Malaysia whitelist removal vs. Singapore active whitelist — compliance gap on MY→SG corridor
- **"Escalate for Human Review"** button — interactive state transition demonstrating human-in-the-loop AI design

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
        ├── Sidebar.jsx       # Left navigation (3 tabs + user profile block)
        ├── Header.jsx        # Top bar + Anti-Hallucination dropdown (4 items per list)
        ├── AuthorityBadge.jsx # Reusable tier badge component (with icons)
        ├── DashboardView.jsx  # Alert feed + volume metrics + citation URL
        ├── AuditView.jsx      # Dual-pane OCR viewer + bg-blue-900 citation footer
        └── CompareView.jsx    # Comparison matrix + conflict banner + escalate CTA
```

---

## Design Language

**"UN Enterprise Swiss"** — built for scannability and trust:

- **Sidebar**: `bg-slate-900` with `text-slate-300` — active states in `bg-slate-800 text-white` — user profile block at bottom
- **Background**: `bg-slate-50` — maximum whitespace
- **Accents**: UN Blue (`bg-blue-900`, `text-blue-700`), Emerald for verification, Amber/Red for critical conflicts
- **Typography**: System `font-sans` for UI, strict `font-mono` for legal citations and metadata, `font-serif` for simulated PDF documents
- **Interactions**: Hover states on all interactive elements, crisp `duration-150` transitions, click-outside dismissal on dropdowns

---

## Mock Data

The prototype uses realistic mock data based on actual ASEAN digital trade regulations:

- **Malaysia**: PDPA s.129 — Transfer Impact Assessment required (whitelist completely removed April 2025). Source: CBPDT Guidelines 2025, ¶7
- **Singapore**: PDPA s.26, Part VIB — Standard contractual clauses + whitelist mechanism remains fully active
- **Vietnam**: Decree 13/2023/NĐ-CP, Article 25 — Explicit user consent + comprehensive Transfer Impact Assessment dossier required

---

## Deployment

Live on Vercel: **[https://un-hackathon-seven.vercel.app/](https://un-hackathon-seven.vercel.app/)**

---

## License

UN Hackathon Project — Built for demonstration purposes.

---

> **RDTII Autopilot** · UN ESCAP · Digital Trade Regulation Intelligence