import type { CopilotProduct } from '../types';

export const INDUSTRIES = [
  'Banking & Financial Services',
  'Insurance',
  'Public Sector & Government',
  'Healthcare & Life Sciences',
  'Manufacturing',
  'Retail & Consumer Goods',
  'Energy & Utilities',
  'Telecommunications',
  'Transport & Logistics',
  'Professional Services',
  'Education',
  'Other',
];

export const COMPANY_SIZES = ['1–250', '251–1,000', '1,001–5,000', '5,001–20,000', '20,000+'];

export const M365_LICENSING = [
  'Microsoft 365 E5',
  'Microsoft 365 E3',
  'Office 365 E3 / E1',
  'Microsoft 365 Business Premium',
  'Microsoft 365 Business Standard',
  'Mixed / Other',
  'Unknown',
];

export const CURRENT_AI_USAGE = [
  'No AI usage',
  'Ad-hoc / public AI tools',
  'Copilot Chat (web) in use',
  'Microsoft 365 Copilot pilot',
  'Microsoft 365 Copilot in production',
  'Custom AI / Azure OpenAI solutions',
];

export const COPILOT_PRODUCTS: CopilotProduct[] = [
  'Microsoft 365 Copilot',
  'Microsoft 365 Copilot Chat',
  'Copilot Studio Agent',
  'Copilot for Sales',
  'Copilot for Service',
  'Copilot for Finance',
  'Dynamics 365 Copilot',
  'Power Platform Copilot',
  'GitHub Copilot',
  'Security Copilot',
];

export const DEPARTMENTS: { id: string; name: string; prompts: string[] }[] = [
  {
    id: 'executive',
    name: 'Executive & Strategy',
    prompts: ['How are board/leadership packs prepared?', 'How much time is spent catching up on information?'],
  },
  {
    id: 'sales',
    name: 'Sales & Business Development',
    prompts: ['How are proposals and RFP responses produced?', 'How is meeting preparation and CRM updating done?'],
  },
  {
    id: 'marketing',
    name: 'Marketing & Communications',
    prompts: ['How is content created and localised?', 'How are campaign results analysed?'],
  },
  {
    id: 'service',
    name: 'Customer Service',
    prompts: ['How are customer inquiries triaged and answered?', 'Where does knowledge for agents live?'],
  },
  {
    id: 'finance',
    name: 'Finance',
    prompts: ['How are month-end close and variance analysis performed?', 'How are invoices and reconciliations handled?'],
  },
  {
    id: 'hr',
    name: 'Human Resources',
    prompts: ['How are employee policy questions answered?', 'How are job descriptions and onboarding handled?'],
  },
  {
    id: 'legal',
    name: 'Legal & Compliance',
    prompts: ['How are contracts reviewed and compared?', 'How is regulatory change tracked?'],
  },
  {
    id: 'it',
    name: 'IT & Engineering',
    prompts: ['How are IT tickets and incidents resolved?', 'How is code written, reviewed and documented?'],
  },
  {
    id: 'operations',
    name: 'Operations & Supply Chain',
    prompts: ['Which reports are produced manually?', 'How are SOPs documented and accessed?'],
  },
  {
    id: 'pmo',
    name: 'Project Management (PMO)',
    prompts: ['How are status reports and RAID logs maintained?', 'How are meeting actions tracked?'],
  },
];
