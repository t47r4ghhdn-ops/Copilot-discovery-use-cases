import type { CatalogUseCase } from '../types';

/**
 * Curated library of Microsoft Copilot use cases used to accelerate discovery.
 * `department` must match an id in DEPARTMENTS (src/data/reference.ts).
 */
export const USE_CASE_CATALOG: CatalogUseCase[] = [
  // Executive
  { id: 'exe-1', department: 'executive', product: 'Microsoft 365 Copilot', persona: 'Executives', title: 'Executive briefing & catch-up', description: 'Summarise emails, Teams chats and meetings missed, highlighting decisions and actions requiring attention.', expectedBenefits: 'Hours saved weekly; faster decision-making' },
  { id: 'exe-2', department: 'executive', product: 'Microsoft 365 Copilot', persona: 'Strategy office', title: 'Board pack drafting', description: 'Draft board and leadership presentations in PowerPoint from Word reports and Excel KPIs.', expectedBenefits: 'Reduced preparation cycle; consistent narrative' },
  { id: 'exe-3', department: 'executive', product: 'Copilot Studio Agent', persona: 'Leadership team', title: 'Strategy & KPI Q&A agent', description: 'Agent grounded on strategy documents and KPI datasets answering leadership questions in natural language.', expectedBenefits: 'Self-service insights; fewer ad-hoc analyst requests' },

  // Sales
  { id: 'sal-1', department: 'sales', product: 'Copilot for Sales', persona: 'Account managers', title: 'Meeting preparation & CRM updates', description: 'Prepare customer meeting briefs from CRM and emails, then auto-summarise meetings and update opportunities.', expectedBenefits: 'More selling time; better CRM data quality' },
  { id: 'sal-2', department: 'sales', product: 'Microsoft 365 Copilot', persona: 'Presales / bid teams', title: 'RFP & proposal response drafting', description: 'Draft proposal sections from previous bids, case studies and product documentation stored in SharePoint.', expectedBenefits: 'Faster bid turnaround; higher win rate' },
  { id: 'sal-3', department: 'sales', product: 'Microsoft 365 Copilot', persona: 'Sales reps', title: 'Personalised follow-up emails', description: 'Generate tailored follow-up emails in Outlook based on meeting recap and customer context.', expectedBenefits: 'Faster response times; improved engagement' },

  // Marketing
  { id: 'mkt-1', department: 'marketing', product: 'Microsoft 365 Copilot', persona: 'Content managers', title: 'Content creation & repurposing', description: 'Create blog posts, social copy and newsletters, and repurpose long-form content into multiple formats.', expectedBenefits: 'Higher content throughput; brand consistency' },
  { id: 'mkt-2', department: 'marketing', product: 'Microsoft 365 Copilot', persona: 'Marketing analysts', title: 'Campaign performance analysis', description: 'Analyse campaign data in Excel, identify trends and draft insight summaries.', expectedBenefits: 'Faster insight; data-driven optimisation' },
  { id: 'mkt-3', department: 'marketing', product: 'Microsoft 365 Copilot', persona: 'Communications', title: 'Translation & localisation', description: 'Translate and adapt communications for local markets while keeping tone of voice.', expectedBenefits: 'Lower agency spend; faster time to market' },

  // Service
  { id: 'svc-1', department: 'service', product: 'Copilot for Service', persona: 'Service agents', title: 'Agent assist & case summarisation', description: 'Summarise case history and suggest responses grounded on knowledge base articles.', expectedBenefits: 'Reduced handling time; consistent answers' },
  { id: 'svc-2', department: 'service', product: 'Copilot Studio Agent', persona: 'Customers', title: 'Customer self-service agent', description: 'Public-facing agent answering FAQs, checking order status and escalating to human agents.', expectedBenefits: 'Ticket deflection; 24/7 availability' },
  { id: 'svc-3', department: 'service', product: 'Microsoft 365 Copilot', persona: 'Knowledge managers', title: 'Knowledge article generation', description: 'Turn resolved cases and email threads into structured knowledge base articles.', expectedBenefits: 'Richer knowledge base; faster onboarding' },

  // Finance
  { id: 'fin-1', department: 'finance', product: 'Copilot for Finance', persona: 'Financial controllers', title: 'Variance analysis', description: 'Identify and explain variances between actuals and budget/forecast directly in Excel.', expectedBenefits: 'Shorter close cycle; deeper insight' },
  { id: 'fin-2', department: 'finance', product: 'Copilot for Finance', persona: 'AP/AR teams', title: 'Reconciliation & collections', description: 'Reconcile data sets and draft personalised collection emails based on ERP data.', expectedBenefits: 'Reduced manual effort; improved cash flow' },
  { id: 'fin-3', department: 'finance', product: 'Microsoft 365 Copilot', persona: 'FP&A analysts', title: 'Financial report commentary', description: 'Draft management commentary for monthly and quarterly financial reports.', expectedBenefits: 'Consistent reporting; time savings' },

  // HR
  { id: 'hr-1', department: 'hr', product: 'Copilot Studio Agent', persona: 'All employees', title: 'HR policy assistant', description: 'Agent answering employee questions on leave, benefits and policies, grounded on the HR SharePoint site.', expectedBenefits: 'Fewer HR tickets; better employee experience' },
  { id: 'hr-2', department: 'hr', product: 'Microsoft 365 Copilot', persona: 'Recruiters', title: 'Job descriptions & interview guides', description: 'Draft inclusive job descriptions and structured interview questions from role requirements.', expectedBenefits: 'Faster hiring cycle; consistency' },
  { id: 'hr-3', department: 'hr', product: 'Copilot Studio Agent', persona: 'New joiners', title: 'Onboarding companion', description: 'Guide new employees through onboarding tasks, documents and FAQs in Teams.', expectedBenefits: 'Faster productivity of new hires' },

  // Legal
  { id: 'leg-1', department: 'legal', product: 'Microsoft 365 Copilot', persona: 'Legal counsel', title: 'Contract review & comparison', description: 'Summarise contracts, compare against standard templates and highlight deviating clauses.', expectedBenefits: 'Reduced review time; lower risk' },
  { id: 'leg-2', department: 'legal', product: 'Copilot Studio Agent', persona: 'Compliance officers', title: 'Regulatory Q&A agent', description: 'Agent grounded on internal policies and regulations answering compliance questions with citations.', expectedBenefits: 'Faster compliance answers; audit trail' },

  // IT
  { id: 'it-1', department: 'it', product: 'GitHub Copilot', persona: 'Developers', title: 'AI pair programming', description: 'Code completion, test generation, refactoring and documentation in the IDE.', expectedBenefits: 'Developer productivity; code quality' },
  { id: 'it-2', department: 'it', product: 'Copilot Studio Agent', persona: 'Employees / Service desk', title: 'IT helpdesk agent', description: 'Agent resolving common IT requests (password, access, how-to) and creating tickets in ITSM tools.', expectedBenefits: 'Ticket deflection; faster resolution' },
  { id: 'it-3', department: 'it', product: 'Security Copilot', persona: 'SOC analysts', title: 'Incident investigation', description: 'Summarise security incidents, analyse scripts and guide remediation across Defender and Sentinel.', expectedBenefits: 'Faster MTTR; upskilled analysts' },

  // Operations
  { id: 'ops-1', department: 'operations', product: 'Microsoft 365 Copilot', persona: 'Operations managers', title: 'Operational reporting', description: 'Analyse operational data in Excel and produce narrative reports and visualisations.', expectedBenefits: 'Time savings; better visibility' },
  { id: 'ops-2', department: 'operations', product: 'Copilot Studio Agent', persona: 'Field / frontline workers', title: 'SOP & procedures assistant', description: 'Agent providing step-by-step guidance from SOPs and manuals, available in Teams or mobile.', expectedBenefits: 'Fewer errors; faster task completion' },
  { id: 'ops-3', department: 'operations', product: 'Power Platform Copilot', persona: 'Process owners', title: 'Workflow automation with AI', description: 'Build Power Automate flows and Power Apps using natural language to digitise manual processes.', expectedBenefits: 'Process efficiency; citizen development' },

  // PMO
  { id: 'pmo-1', department: 'pmo', product: 'Microsoft 365 Copilot', persona: 'Project managers', title: 'Meeting recap & action tracking', description: 'Generate Teams meeting recaps with owners and due dates, and publish to Planner/Loop.', expectedBenefits: 'Accountability; reduced admin' },
  { id: 'pmo-2', department: 'pmo', product: 'Microsoft 365 Copilot', persona: 'PMO', title: 'Status report generation', description: 'Draft weekly status reports from project emails, chats and documents.', expectedBenefits: 'Consistent reporting; hours saved' },
];
