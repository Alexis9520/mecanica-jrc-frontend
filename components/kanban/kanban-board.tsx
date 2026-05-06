/**
 * Kanban Board Component
 * Desktop board with drag-and-drop using @dnd-kit
 * Based on MEGA_PLAN.md Section 6 - Kanban Workflow
 */

'use client';

import { useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { KanbanColumn } from './kanban-column';
import { KanbanCard } from './kanban-card';
import { FilterPanel } from './filter-panel';
import { useKanbanStore, useOrders } from '@/stores/kanban-store';
import { useUser } from '@/stores/auth-store';
import { ACTIVE_KANBAN_STATES, ESTADOS_KANBAN } from '@/types/enums';
import type { EstadoOrden, OrdenServicio } from '@/types';

export function KanbanBoard() {
  const user = useUser();
  const orders = useOrders();
  const moveOrder = useKanbanStore((state) => state.moveOrder);
  const [activeCard, setActiveCard] = useState<OrdenServicio | null>(null);

  // Configure sensors for better drag detection
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Requires 8px movement before activating
      },
    }),
    useSensor(KeyboardSensor)
  );

  const handleDragStart = (event: DragStartEvent) => {
    const orderId = event.active.id as string;
    const order = orders.find((o) => o.id === orderId);
    if (order) {
      setActiveCard(order);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const newEstado = over.id as EstadoOrden;
      // Verify the target state is an active kanban state
      if (user && ACTIVE_KANBAN_STATES.includes(newEstado)) {
        moveOrder(active.id as string, newEstado, user.id);
      }
    }

    setActiveCard(null);
  };

  // Group orders by state for columns
  const ordersByState = ACTIVE_KANBAN_STATES.map((estado) => ({
    estado,
    config: ESTADOS_KANBAN[estado],
    orders: orders.filter((o) => o.estado === estado),
  }));

  return (
    <div className="space-y-4">
      <FilterPanel />

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 overflow-x-auto pb-4 min-h-[calc(100vh-280px)]">
          {ordersByState.map(({ estado, config, orders }) => (
            <KanbanColumn
              key={estado}
              estado={estado}
              label={config.label}
              color={config.color}
              orders={orders}
            />
          ))}
        </div>

        <DragOverlay>
          {activeCard && <KanbanCard order={activeCard} isDragging />}
        </DragOverlay>
      </DndContext>
    </div>
  );
}