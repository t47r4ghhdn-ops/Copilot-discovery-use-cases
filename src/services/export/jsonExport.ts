import type { Workshop } from '../../types';
import { downloadBlob, safeFileName } from '../../lib/utils';
import { uid } from '../../lib/factory';

export function exportWorkshopToJson(w: Workshop): void {
  downloadBlob(
    new Blob([JSON.stringify(w, null, 2)], { type: 'application/json' }),
    `UniSystems_Copilot_Discovery_${safeFileName(w.customer.companyName)}.json`,
  );
}

/** Parses a previously exported workshop file. Assigns a new id to avoid overwriting. */
export async function importWorkshopFromJson(file: File): Promise<Workshop> {
  const parsed = JSON.parse(await file.text()) as Partial<Workshop>;
  if (!parsed.customer || !Array.isArray(parsed.useCases) || !Array.isArray(parsed.businessAreas)) {
    throw new Error('The selected file is not a valid Copilot discovery workshop.');
  }
  const now = new Date().toISOString();
  return { ...(parsed as Workshop), id: uid('ws'), createdAt: parsed.createdAt ?? now, updatedAt: now };
}
