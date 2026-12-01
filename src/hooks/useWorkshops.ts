import { useCallback, useEffect, useRef, useState } from 'react';
import type { Workshop } from '../types';
import { workshopRepository } from '../services/storage';

export function useWorkshopList() {
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setWorkshops(await workshopRepository.list());
    setLoading(false);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const save = useCallback(
    async (w: Workshop) => {
      await workshopRepository.save(w);
      await refresh();
    },
    [refresh],
  );

  const remove = useCallback(
    async (id: string) => {
      await workshopRepository.remove(id);
      await refresh();
    },
    [refresh],
  );

  return { workshops, loading, refresh, save, remove };
}

export type SaveState = 'saved' | 'saving' | 'error';

/** Holds a workshop in memory and autosaves it (debounced) to the repository. */
export function useWorkshopDraft(initial: Workshop, delayMs = 600) {
  const [workshop, setWorkshop] = useState<Workshop>(initial);
  const [saveState, setSaveState] = useState<SaveState>('saved');
  const [lastSaved, setLastSaved] = useState<string>(initial.updatedAt);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setSaveState('saving');
    const t = setTimeout(() => {
      workshopRepository
        .save(workshop)
        .then(() => {
          setSaveState('saved');
          setLastSaved(workshop.updatedAt);
        })
        .catch(() => setSaveState('error'));
    }, delayMs);
    return () => clearTimeout(t);
  }, [workshop, delayMs]);

  const update = useCallback((fn: (w: Workshop) => Workshop) => {
    setWorkshop((prev) => ({ ...fn(prev), updatedAt: new Date().toISOString() }));
  }, []);

  return { workshop, update, saveState, lastSaved };
}
