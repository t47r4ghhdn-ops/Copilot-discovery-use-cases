export type WorkshopStatus = 'draft' | 'in-progress' | 'completed';

export type ReadinessAnswer = 'yes' | 'partial' | 'no' | 'unknown';

export type CopilotProduct =
  | 'Microsoft 365 Copilot'
  | 'Microsoft 365 Copilot Chat'
  | 'Copilot Studio Agent'
  | 'Copilot for Sales'
  | 'Copilot for Service'
  | 'Copilot for Finance'
  | 'Dynamics 365 Copilot'
  | 'Power Platform Copilot'
  | 'GitHub Copilot'
  | 'Security Copilot';

export interface CustomerProfile {
  companyName: string;
  industry: string;
  country: string;
  employees: string;
  website: string;
  contactName: string;
  contactRole: string;
  contactEmail: string;
  workshopDate: string;
  consultant: string;
  attendees: string;
  m365Licensing: string;
  currentAiUsage: string;
  objectives: string;
}

export interface BusinessArea {
  id: string;
  name: string;
  selected: boolean;
  painPoints: string;
  keyProcesses: string;
  currentTools: string;
  hoursPerWeek: number;
  usersAffected: number;
  notes: string;
}

/** All scores are 1–5. For `effort` and `risk`, lower is better. */
export interface UseCaseScores {
  businessValue: number;
  feasibility: number;
  dataReadiness: number;
  userAdoption: number;
  effort: number;
  risk: number;
}

export interface UseCase {
  id: string;
  catalogId?: string;
  title: string;
  description: string;
  department: string;
  product: CopilotProduct;
  persona: string;
  expectedBenefits: string;
  selected: boolean;
  scores: UseCaseScores;
  notes: string;
}

export interface ReadinessEntry {
  answer: ReadinessAnswer;
  notes: string;
}

export interface Workshop {
  id: string;
  createdAt: string;
  updatedAt: string;
  status: WorkshopStatus;
  customer: CustomerProfile;
  businessAreas: BusinessArea[];
  useCases: UseCase[];
  readiness: Record<string, ReadinessEntry>;
  nextSteps: string;
}

export interface CatalogUseCase {
  id: string;
  title: string;
  description: string;
  department: string;
  product: CopilotProduct;
  persona: string;
  expectedBenefits: string;
}

export interface ReadinessCheck {
  id: string;
  category: string;
  question: string;
  guidance: string;
}

export type Quadrant = 'Quick Win' | 'Strategic Bet' | 'Incremental' | 'Deprioritise';
