import type { BusinessArea, CatalogUseCase, UseCase, Workshop } from '../types';
import { DEPARTMENTS } from '../data/reference';
import { DEFAULT_SCORES } from './scoring';

export function uid(prefix = 'id'): string {
  const rand = typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2);
  return `${prefix}_${rand}`;
}

export function createWorkshop(): Workshop {
  const now = new Date().toISOString();
  return {
    id: uid('ws'),
    createdAt: now,
    updatedAt: now,
    status: 'draft',
    customer: {
      companyName: '',
      industry: '',
      country: '',
      employees: '',
      website: '',
      contactName: '',
      contactRole: '',
      contactEmail: '',
      workshopDate: now.slice(0, 10),
      consultant: '',
      attendees: '',
      m365Licensing: '',
      currentAiUsage: '',
      objectives: '',
    },
    businessAreas: DEPARTMENTS.map(
      (d): BusinessArea => ({
        id: d.id,
        name: d.name,
        selected: false,
        painPoints: '',
        keyProcesses: '',
        currentTools: '',
        hoursPerWeek: 0,
        usersAffected: 0,
        notes: '',
      }),
    ),
    useCases: [],
    readiness: {},
    nextSteps: '',
  };
}

export function catalogToUseCase(c: CatalogUseCase): UseCase {
  return {
    id: uid('uc'),
    catalogId: c.id,
    title: c.title,
    description: c.description,
    department: c.department,
    product: c.product,
    persona: c.persona,
    expectedBenefits: c.expectedBenefits,
    selected: true,
    scores: { ...DEFAULT_SCORES },
    notes: '',
  };
}

export function createCustomUseCase(department: string): UseCase {
  return {
    id: uid('uc'),
    title: '',
    description: '',
    department,
    product: 'Microsoft 365 Copilot',
    persona: '',
    expectedBenefits: '',
    selected: true,
    scores: { ...DEFAULT_SCORES },
    notes: '',
  };
}

export function departmentName(id: string): string {
  return DEPARTMENTS.find((d) => d.id === id)?.name ?? id;
}
