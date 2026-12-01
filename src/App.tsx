import { useState } from 'react';
import type { Workshop } from './types';
import { Footer, Header } from './components/layout/Header';
import { Dashboard } from './features/dashboard/Dashboard';
import { WorkshopEditor } from './features/workshop/WorkshopEditor';
import { useWorkshopList } from './hooks/useWorkshops';
import { createWorkshop } from './lib/factory';

export default function App() {
  const { workshops, loading, refresh, save, remove } = useWorkshopList();
  const [active, setActive] = useState<Workshop | null>(null);

  const create = async () => {
    const w = createWorkshop();
    await save(w);
    setActive(w);
  };

  const exit = async () => {
    setActive(null);
    await refresh();
  };

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1">
        {active ? (
          <WorkshopEditor key={active.id} initial={active} onExit={() => void exit()} />
        ) : (
          <>
            <Header onHome={() => void refresh()} />
            {!loading && <Dashboard workshops={workshops} onCreate={() => void create()} onOpen={setActive} onSave={save} onDelete={remove} />}
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}
