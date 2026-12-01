import type { ReadinessCheck } from '../types';

export const READINESS_CHECKS: ReadinessCheck[] = [
  { id: 'lic-1', category: 'Licensing & Platform', question: 'Eligible Microsoft 365 base licences are in place for target users', guidance: 'Microsoft 365 E3/E5, Business Standard/Premium or equivalent prerequisites.' },
  { id: 'lic-2', category: 'Licensing & Platform', question: 'Users are on Microsoft Entra ID with modern authentication', guidance: 'Hybrid/cloud identities, MFA and Conditional Access configured.' },
  { id: 'lic-3', category: 'Licensing & Platform', question: 'Microsoft 365 Apps, Teams and OneDrive are broadly adopted', guidance: 'Current channel apps; content stored in SharePoint/OneDrive rather than file shares.' },
  { id: 'data-1', category: 'Data & Content', question: 'Business content is stored in Microsoft 365 (SharePoint, OneDrive, Teams)', guidance: 'Copilot grounds on content the user can access in Microsoft Graph.' },
  { id: 'data-2', category: 'Data & Content', question: 'Content is reasonably current, de-duplicated and well-structured', guidance: 'Stale or duplicated content reduces answer quality.' },
  { id: 'data-3', category: 'Data & Content', question: 'Line-of-business data sources for agents are identified and accessible', guidance: 'APIs/connectors available for CRM, ERP, ITSM, etc.' },
  { id: 'sec-1', category: 'Security & Governance', question: 'Oversharing risks have been assessed (permissions, sharing links)', guidance: 'SharePoint Advanced Management / access reviews recommended.' },
  { id: 'sec-2', category: 'Security & Governance', question: 'Sensitivity labels and DLP policies are implemented (Microsoft Purview)', guidance: 'Protects sensitive information in Copilot responses.' },
  { id: 'sec-3', category: 'Security & Governance', question: 'An AI acceptable-use policy exists and is communicated', guidance: 'Defines responsible use, data handling and human review.' },
  { id: 'sec-4', category: 'Security & Governance', question: 'Power Platform / Copilot Studio environment governance is defined', guidance: 'Environment strategy, DLP for connectors, maker policies.' },
  { id: 'org-1', category: 'People & Adoption', question: 'An executive sponsor for the Copilot initiative is identified', guidance: 'Sponsorship is a key success factor for adoption.' },
  { id: 'org-2', category: 'People & Adoption', question: 'Champions network and change management plan are in place', guidance: 'Training, prompt libraries, community of practice.' },
  { id: 'org-3', category: 'People & Adoption', question: 'Success metrics / KPIs for Copilot value are defined', guidance: 'Time saved, satisfaction, process KPIs; Copilot Analytics.' },
  { id: 'org-4', category: 'People & Adoption', question: 'Works council / legal / DPO engagement completed where required', guidance: 'Particularly relevant in EU organisations (GDPR).' },
];
