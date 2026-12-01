import { authEnabled } from '../../config';
import { LocalStorageWorkshopRepository } from './LocalStorageWorkshopRepository';
import type { WorkshopRepository } from './WorkshopRepository';

export type { WorkshopRepository };

// Keep the former hosted cache key so existing browser drafts remain available.
export const workshopRepository: WorkshopRepository = new LocalStorageWorkshopRepository(
  authEnabled ? 'unisystems.copilot-discovery.sp-cache.v1' : undefined,
);
