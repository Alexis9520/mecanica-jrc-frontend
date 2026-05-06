/**
 * Kanban Board Page
 * Main page for order management via drag-and-drop
 * Based on MEGA_PLAN.md Section 6 - Kanban Workflow
 */

'use client';

import { useEffect } from 'react';
import { KanbanBoard } from '@/components/kanban/kanban-board';
import { KanbanMobileList } from '@/components/kanban/kanban-mobile-list';
import { useKanbanStore } from '@/stores/kanban-store';
import { useIsMobile } from '@/hooks/use-media-query';

export default function KanbanPage() {
  const initialize = useKanbanStore((state) => state.initialize);
  const initialized = useKanbanStore((state) => state.initialized);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!initialized) {
      initialize();
    }
  }, [initialize, initialized]);

  return (
    <div className="h-full">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Kanban</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Gestión de órdenes de servicio
        </p>
      </div>
      
      {isMobile ? <KanbanMobileList /> : <KanbanBoard />}
    </div>
  );
}