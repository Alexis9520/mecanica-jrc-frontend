/**
 * Filter Panel Component
 * Search and filter controls for Kanban board
 * Based on MEGA_PLAN.md Section 6 - Kanban Workflow
 */

'use client';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useKanbanStore, useKanbanFilters } from '@/stores/kanban-store';
import { getActiveTechnicians } from '@/data/mock-users';
import { PRIORIDADES_ORDEN } from '@/types/enums';
import { Search, X } from 'lucide-react';
import type { PrioridadOrden } from '@/types';

export function FilterPanel() {
  const filters = useKanbanFilters();
  const setFilters = useKanbanStore((state) => state.setFilters);
  const clearFilters = useKanbanStore((state) => state.clearFilters);
  const technicians = getActiveTechnicians();

  // Check if any filters are active
  const hasFilters = Boolean(
    filters.search ||
    filters.tecnicoId ||
    (filters.prioridad && filters.prioridad.length > 0)
  );

  return (
    <div className="flex flex-wrap items-center gap-3 p-4 glass-card bg-white/[0.02] rounded-lg border border-white/[0.06]">
      {/* Search input */}
      <div className="relative flex-1 min-w-[200px] max-w-[300px]">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar orden..."
          value={filters.search || ''}
          onChange={(e) => setFilters({ search: e.target.value })}
          className="pl-10 bg-card border-slate-600 focus:border-red-500"
        />
      </div>

      {/* Technician filter */}
      <Select
        value={filters.tecnicoId || ''}
        onValueChange={(value) => setFilters({ tecnicoId: value || undefined })}
      >
        <SelectTrigger className="w-[180px] bg-card border-slate-600">
          <SelectValue placeholder="Técnico" />
        </SelectTrigger>
        <SelectContent className="bg-card border-white/[0.06]">
          <SelectItem value="">Todos</SelectItem>
          {technicians.map((tech) => (
            <SelectItem key={tech.id} value={tech.id}>
              {tech.nombre} {tech.apellido}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Priority filter */}
      <Select
        value={filters.prioridad?.[0] || ''}
        onValueChange={(value) =>
          setFilters({
            prioridad: value ? [value as PrioridadOrden] : undefined,
          })
        }
      >
        <SelectTrigger className="w-[140px] bg-card border-slate-600">
          <SelectValue placeholder="Prioridad" />
        </SelectTrigger>
        <SelectContent className="bg-card border-white/[0.06]">
          <SelectItem value="">Todas</SelectItem>
          {(Object.entries(PRIORIDADES_ORDEN) as [PrioridadOrden, { label: string }][]).map(
            ([key, config]) => (
              <SelectItem key={key} value={key}>
                {config.label}
              </SelectItem>
            )
          )}
        </SelectContent>
      </Select>

      {/* Clear filters button */}
      {hasFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="text-muted-foreground hover:text-white"
        >
          <X className="h-4 w-4 mr-1" />
          Limpiar
        </Button>
      )}
    </div>
  );
}