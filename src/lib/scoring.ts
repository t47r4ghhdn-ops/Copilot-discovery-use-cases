import type { Quadrant, ReadinessAnswer, UseCase, UseCaseScores, Workshop } from '../types';
import { READINESS_CHECKS } from '../data/readinessChecks';

export const SCORE_CRITERIA: { key: keyof UseCaseScores; label: string; hint: string; inverse?: boolean }[] = [
  { key: 'businessValue', label: 'Business value', hint: 'Impact on revenue, cost, time or experience' },
  { key: 'feasibility', label: 'Technical feasibility', hint: 'Can it be delivered with available Copilot capabilities?' },
  { key: 'dataReadiness', label: 'Data readiness', hint: 'Is the required data available, accessible and of good quality?' },
  { key: 'userAdoption', label: 'User adoption', hint: 'Willingness and readiness of users to adopt' },
  { key: 'effort', label: 'Implementation effort', hint: '1 = minimal, 5 = significant', inverse: true },
  { key: 'risk', label: 'Risk & compliance', hint: '1 = low, 5 = high', inverse: true },
];

export const DEFAULT_SCORES: UseCaseScores = {
  businessValue: 3,
  feasibility: 3,
  dataReadiness: 3,
  userAdoption: 3,
  effort: 3,
  risk: 3,
};

/** Value axis (1–5). */
export function valueScore(s: UseCaseScores): number {
  return s.businessValue * 0.7 + s.userAdoption * 0.3;
}

/** Feasibility axis (1–5); effort and risk are inverted. */
export function feasibilityScore(s: UseCaseScores): number {
  return (s.feasibility + s.dataReadiness + (6 - s.effort) + (6 - s.risk)) / 4;
}

/** Overall priority score, 0–100. */
export function priorityScore(s: UseCaseScores): number {
  const raw = valueScore(s) * 0.55 + feasibilityScore(s) * 0.45; // 1..5
  return Math.round(((raw - 1) / 4) * 100);
}

export function quadrant(s: UseCaseScores): Quadrant {
  const highValue = valueScore(s) >= 3;
  const highFeas = feasibilityScore(s) >= 3;
  if (highValue && highFeas) return 'Quick Win';
  if (highValue) return 'Strategic Bet';
  if (highFeas) return 'Incremental';
  return 'Deprioritise';
}

export const QUADRANT_STYLES: Record<Quadrant, { badge: string; dot: string; description: string }> = {
  'Quick Win': { badge: 'bg-emerald-500/10 text-emerald-300 ring-emerald-400/30', dot: 'bg-emerald-500', description: 'High value, high feasibility — prioritise for pilot' },
  'Strategic Bet': { badge: 'bg-sky-500/10 text-sky-300 ring-sky-400/30', dot: 'bg-sky-500', description: 'High value, needs enablement — plan for roadmap' },
  Incremental: { badge: 'bg-amber-500/10 text-amber-300 ring-amber-400/30', dot: 'bg-amber-500', description: 'Easy to deliver, moderate value — opportunistic' },
  Deprioritise: { badge: 'bg-charcoal-100 text-charcoal-600 ring-charcoal-500/20', dot: 'bg-charcoal-400', description: 'Low value, low feasibility — park for now' },
};

export function priorityLabel(score: number): 'High' | 'Medium' | 'Low' {
  if (score >= 65) return 'High';
  if (score >= 45) return 'Medium';
  return 'Low';
}

const ANSWER_WEIGHT: Record<ReadinessAnswer, number | null> = { yes: 1, partial: 0.5, no: 0, unknown: null };

/** Readiness percentage based on answered checks, or null if nothing answered. */
export function readinessScore(w: Workshop, category?: string): number | null {
  const checks = READINESS_CHECKS.filter((c) => !category || c.category === category);
  const weights = checks
    .map((c) => ANSWER_WEIGHT[w.readiness[c.id]?.answer ?? 'unknown'])
    .filter((v): v is number => v !== null);
  if (!weights.length) return null;
  return Math.round((weights.reduce((a, b) => a + b, 0) / weights.length) * 100);
}

export function selectedUseCases(w: Workshop): UseCase[] {
  return w.useCases.filter((u) => u.selected);
}

export function rankedUseCases(w: Workshop): UseCase[] {
  return [...selectedUseCases(w)].sort((a, b) => priorityScore(b.scores) - priorityScore(a.scores));
}

export function estimatedHoursSaved(w: Workshop): number {
  // Conservative assumption: Copilot saves ~20% of time spent on identified manual work.
  return Math.round(
    w.businessAreas.filter((a) => a.selected).reduce((sum, a) => sum + a.hoursPerWeek * a.usersAffected * 0.2, 0),
  );
}
