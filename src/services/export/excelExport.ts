import * as XLSX from 'xlsx';
import type { Workshop } from '../../types';
import { READINESS_CHECKS } from '../../data/readinessChecks';
import { departmentName } from '../../lib/factory';
import {
  estimatedHoursSaved,
  feasibilityScore,
  priorityLabel,
  priorityScore,
  quadrant,
  rankedUseCases,
  readinessScore,
  valueScore,
} from '../../lib/scoring';
import { downloadBlob, safeFileName } from '../../lib/utils';

type Row = Record<string, string | number>;

function sheet(rows: Row[] | (string | number)[][], widths: number[]): XLSX.WorkSheet {
  const ws = Array.isArray(rows[0]) ? XLSX.utils.aoa_to_sheet(rows as (string | number)[][]) : XLSX.utils.json_to_sheet(rows as Row[]);
  ws['!cols'] = widths.map((wch) => ({ wch }));
  return ws;
}

export function buildWorkbook(w: Workshop): XLSX.WorkBook {
  const c = w.customer;
  const ranked = rankedUseCases(w);
  const wb = XLSX.utils.book_new();
  wb.Props = { Title: `Copilot Use Case Discovery – ${c.companyName}`, Author: 'Uni Systems', Company: 'Uni Systems' };

  const readiness = readinessScore(w);
  const summary: (string | number)[][] = [
    ['Uni Systems | Copilot Use Case Discovery'],
    [],
    ['Customer', c.companyName],
    ['Industry', c.industry],
    ['Workshop date', c.workshopDate],
    ['Consultant', c.consultant],
    ['Status', w.status],
    [],
    ['Business areas in scope', w.businessAreas.filter((a) => a.selected).length],
    ['Use cases identified', ranked.length],
    ['Quick wins', ranked.filter((u) => quadrant(u.scores) === 'Quick Win').length],
    ['Overall readiness (%)', readiness ?? 'Not assessed'],
    ['Est. hours saved / week', estimatedHoursSaved(w)],
    [],
    ['Top use cases'],
    ['Rank', 'Use case', 'Department', 'Priority score', 'Quadrant'],
    ...ranked.slice(0, 5).map((u, i) => [i + 1, u.title, departmentName(u.department), priorityScore(u.scores), quadrant(u.scores)]),
    [],
    ['Next steps', w.nextSteps],
  ];
  XLSX.utils.book_append_sheet(wb, sheet(summary, [26, 50, 28, 16, 16]), 'Summary');

  XLSX.utils.book_append_sheet(
    wb,
    sheet(
      [
        ['Field', 'Value'],
        ['Company name', c.companyName],
        ['Industry', c.industry],
        ['Country', c.country],
        ['Employees', c.employees],
        ['Website', c.website],
        ['Primary contact', c.contactName],
        ['Contact role', c.contactRole],
        ['Contact email', c.contactEmail],
        ['Workshop date', c.workshopDate],
        ['Uni Systems consultant', c.consultant],
        ['Attendees', c.attendees],
        ['Microsoft 365 licensing', c.m365Licensing],
        ['Current AI usage', c.currentAiUsage],
        ['Business objectives', c.objectives],
      ],
      [28, 80],
    ),
    'Customer Profile',
  );

  XLSX.utils.book_append_sheet(
    wb,
    sheet(
      w.businessAreas
        .filter((a) => a.selected)
        .map((a) => ({
          'Business area': a.name,
          'Pain points': a.painPoints,
          'Key processes': a.keyProcesses,
          'Current tools': a.currentTools,
          'Hours / week / user on manual work': a.hoursPerWeek,
          'Users affected': a.usersAffected,
          Notes: a.notes,
        })),
      [28, 50, 40, 30, 18, 14, 40],
    ),
    'Business Areas',
  );

  XLSX.utils.book_append_sheet(
    wb,
    sheet(
      ranked.map((u, i) => ({
        Rank: i + 1,
        'Use case': u.title,
        Description: u.description,
        Department: departmentName(u.department),
        'Copilot product': u.product,
        Persona: u.persona,
        'Expected benefits': u.expectedBenefits,
        'Business value (1-5)': u.scores.businessValue,
        'Feasibility (1-5)': u.scores.feasibility,
        'Data readiness (1-5)': u.scores.dataReadiness,
        'User adoption (1-5)': u.scores.userAdoption,
        'Effort (1-5)': u.scores.effort,
        'Risk (1-5)': u.scores.risk,
        'Value index': Number(valueScore(u.scores).toFixed(2)),
        'Feasibility index': Number(feasibilityScore(u.scores).toFixed(2)),
        'Priority score (0-100)': priorityScore(u.scores),
        Priority: priorityLabel(priorityScore(u.scores)),
        Quadrant: quadrant(u.scores),
        Notes: u.notes,
      })),
      [6, 36, 50, 24, 24, 20, 32, 10, 10, 10, 10, 10, 10, 10, 10, 12, 10, 14, 40],
    ),
    'Use Cases',
  );

  XLSX.utils.book_append_sheet(
    wb,
    sheet(
      READINESS_CHECKS.map((r) => ({
        Category: r.category,
        Question: r.question,
        Answer: w.readiness[r.id]?.answer ?? 'unknown',
        Notes: w.readiness[r.id]?.notes ?? '',
      })),
      [24, 70, 12, 50],
    ),
    'Readiness',
  );

  return wb;
}

export function writeWorkshopExcel(w: Workshop): void {
  const wb = buildWorkbook(w);
  const data = XLSX.write(wb, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
  const date = new Date().toISOString().slice(0, 10);
  downloadBlob(
    new Blob([data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }),
    `UniSystems_Copilot_Discovery_${safeFileName(w.customer.companyName)}_${date}.xlsx`,
  );
}
