import type { Workshop } from '../../types';

/** Lazy-loads SheetJS so it is only downloaded when the user exports. */
export async function exportWorkshopToExcel(w: Workshop): Promise<void> {
  const { writeWorkshopExcel } = await import('./excelExport');
  writeWorkshopExcel(w);
}
