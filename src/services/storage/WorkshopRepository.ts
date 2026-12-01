import type { Workshop } from '../../types';

/**
 * Persistence abstraction. The initial implementation uses LocalStorage;
 * future implementations (e.g. SharePoint List / OneDrive via Microsoft Graph,
 * or Dataverse) can implement this interface without changing the UI.
 */
export interface WorkshopRepository {
  list(): Promise<Workshop[]>;
  get(id: string): Promise<Workshop | undefined>;
  save(workshop: Workshop): Promise<Workshop>;
  remove(id: string): Promise<void>;
}
