# Uni Systems | Copilot Use Case Discovery

Interactive discovery tool for Solution Architects and Presales Consultants. Capture customer requirements live during workshops, identify Microsoft Copilot opportunities, score and prioritise use cases, and export a customer-ready report — replacing manual Excel questionnaires.

## Features

- **Dashboard** – all workshops with KPIs, search, duplicate, delete and JSON import.
- **Guided 6-step workshop**
  1. **Customer** – organisation, contacts, M365 licensing, current AI usage, objectives.
  2. **Business needs** – select business areas, capture pain points, manual tasks and systems with prompting questions.
  3. **Use cases** – curated library of 28 Copilot use cases filtered to in-scope areas, plus custom use cases.
  4. **Evaluate** – 1–5 scoring (value, feasibility, data readiness, adoption, effort, risk) with automatic priority score (0–100) and quadrant (Quick Win, Strategic Bet, Incremental, Deprioritise).
  5. **Readiness** – 14 foundation checks across licensing, data, security/governance and adoption.
  6. **Summary** – executive report, prioritisation matrix, readiness gaps, next steps.
- **Export** – Excel (Summary, Customer Profile, Business Areas, Use Cases, Readiness), JSON, Print/PDF.
- **Autosave** – drafts are saved to browser LocalStorage automatically.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

Requires Node.js 20+.

## Sharing with colleagues

```bash
npm run build:share
```

This creates **`share/UniSystems-Copilot-Discovery.html`** — a single self-contained file (no install, no server). Send it via Teams/email or put it on SharePoint/OneDrive; colleagues download it and double-click to open in Edge or Chrome.

Each person's workshops are stored in their own browser. To hand over a workshop, use **Export JSON** on the Summary step and have your colleague use **Import workshop** on the dashboard.

For the hosted URL, use the Azure deployment below. Hosted builds require Entra configuration; only `build:share` deliberately skips sign-in.

## Architecture

```
src/
  components/ui/        Reusable UI primitives (Button, Card, fields, badges, score input)
  components/layout/    Header, footer, logo
  data/                 Reference data, use case catalogue, readiness checks
  features/dashboard/   Workshop list
  features/workshop/    Workshop editor and the six steps
  hooks/                Workshop list and draft/autosave hooks
  lib/                  Scoring, factories, utilities
  services/storage/     WorkshopRepository interface + LocalStorage implementation
  services/export/      Excel (SheetJS, lazy-loaded) and JSON export
  types/                Domain model
```

Stack: React 19, TypeScript, Vite, Tailwind CSS, Lucide icons, SheetJS (installed from the official SheetJS CDN, which carries security fixes not published to npm).

## Branding

- **Logo** – `src/components/layout/Logo.tsx` renders a placeholder wordmark. Put the official logo in `public/` and set `LOGO_SRC` (e.g. `'/unisystems-logo.svg'`).
- **Colours** – dark purple-charcoal theme with a gold accent, defined as CSS variables in `src/index.css` (`:root` for screen, `@media print` for a light, printer-friendly report) and mapped to the `charcoal`, `brand`, `page`, `surface` and `field` tokens in `tailwind.config.js`. Change the `--brand-*` variables to adjust the accent.

## Customising content

- Use cases: `src/data/useCaseCatalog.ts`
- Departments and prompting questions: `src/data/reference.ts`
- Readiness checks: `src/data/readinessChecks.ts`
- Scoring weights and quadrant thresholds: `src/lib/scoring.ts`

## Azure hosting, Entra ID sign-in & Excel export

The hosted app requires Microsoft sign-in (MSAL, single-tenant SPA flow) using `VITE_ENTRA_CLIENT_ID` and `VITE_ENTRA_TENANT_ID` in an ignored `.env.production.local` file or environment variables. Builds fail if these identifiers are missing or invalid. Sign-in requests only OpenID Connect identity scopes, not SharePoint permissions. Workshops autosave in browser LocalStorage; **Export to Excel** on the Summary step downloads a five-sheet `.xlsx` report. There is no SharePoint integration or shared database. The single-file share build (`npm run build:share`) stays offline and needs no sign-in.

| Resource | Value |
| --- | --- |
| Web app | `<app-name>`, resource group `<resource-group>` |
| URL | `<hosted-url>` |
| Entra tenant | `<tenant-id>` |
| SPA client ID | `<client-id>` |
| Subscription | `<subscription-id>` |

Setup:

1. **Existing registration:** use the existing SPA client ID; do not create another registration for redeployments. For a new installation only, `infra/register-entra-app.ps1` creates a single-tenant SPA with supplied redirect URIs, without Graph data permissions.
2. Set `VITE_ENTRA_CLIENT_ID` and `VITE_ENTRA_TENANT_ID` in `.env.production.local` or the environment. These are public SPA identifiers, not secrets: the built client and authentication requests expose them to visitors. For local sign-in testing, use `npm run dev -- --port 5179`.
3. **Deploy:** after Azure CLI sign-in, run `.\infra\deploy.ps1 -ResourceGroup <resource-group> -AppName <app-name> -Subscription <subscription-id>`. It builds, creates a Linux-compatible ZIP (portable entry paths), configures PM2 SPA serving, and deploys `dist` to the specified subscription. Build/configuration/deployment failures stop the script; temporary ZIPs are cleaned up.

The public HTML and JavaScript are static assets; the app's sign-in gate controls its UI, not a server-side data API. Live interactive Entra sign-in requires a tenant user and may be subject to consent or Conditional Access policies.

## Data & privacy

- **Both versions:** drafts stay in the current browser profile and origin only, not in Azure or a shared database. They do not follow the signed-in account across devices and are not separated by account within a browser profile. Signing out does not delete drafts; avoid shared browser profiles for confidential customer data.
- Existing hosted browser-cache drafts remain available. Data previously stored only remotely is not fetched or migrated.
- Clearing browser data removes workshops. Use **Export JSON** for a restorable backup or colleague handover (**Import workshop** on the dashboard); Excel is a report, not a round-trip draft backup.
