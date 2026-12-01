import type { Workshop } from '../../types';
import type { WorkshopRepository } from './WorkshopRepository';

const DEFAULT_KEY = 'unisystems.copilot-discovery.workshops.v1';

export class LocalStorageWorkshopRepository implements WorkshopRepository {
  private key: string;

  constructor(key = DEFAULT_KEY) {
    this.key = key;
  }

  private readAll(): Workshop[] {
    try {
      const raw = localStorage.getItem(this.key);
      return raw ? (JSON.parse(raw) as Workshop[]) : [];
    } catch {
      return [];
    }
  }

  replaceAll(items: Workshop[]): void {
    localStorage.setItem(this.key, JSON.stringify(items));
  }

  async list(): Promise<Workshop[]> {
    return this.readAll().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  async get(id: string): Promise<Workshop | undefined> {
    return this.readAll().find((w) => w.id === id);
  }

  async save(workshop: Workshop): Promise<Workshop> {
    const items = this.readAll();
    const idx = items.findIndex((w) => w.id === workshop.id);
    if (idx >= 0) items[idx] = workshop;
    else items.push(workshop);
    this.replaceAll(items);
    return workshop;
  }

  async remove(id: string): Promise<void> {
    this.replaceAll(this.readAll().filter((w) => w.id !== id));
  }
}
