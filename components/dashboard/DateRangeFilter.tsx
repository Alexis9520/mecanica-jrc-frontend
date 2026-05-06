/**
 * Date Range Filter Component
 * Segmented control style preset buttons for dashboard filtering
 * Based on Fase 4 - Dashboard Gerencial
 */

'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { formatDate } from '@/lib/formatters';
import type { DateRangePreset, DateRange } from '@/types/dashboard';
import { Calendar } from 'lucide-react';

interface DateRangeFilterProps {
  currentPreset: DateRangePreset | null;
  currentRange: DateRange;
  onPresetChange: (preset: DateRangePreset) => void;
  className?: string;
}

const PRESETS: { label: string; value: DateRangePreset }[] = [
  { label: 'Hoy', value: 'today' },
  { label: 'Semana', value: 'week' },
  { label: 'Mes', value: 'month' },
  { label: 'Trimestre', value: 'quarter' },
];

export function DateRangeFilter({
  currentPreset,
  currentRange,
  onPresetChange,
  className,
}: DateRangeFilterProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      {/* Segmented control */}
      <div className="flex items-center bg-white/[0.04] rounded-lg p-0.5 border border-white/[0.06]">
        {PRESETS.map((preset) => (
          <button
            key={preset.value}
            onClick={() => onPresetChange(preset.value)}
            className={cn(
              'px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200',
              currentPreset === preset.value
                ? 'bg-red-500 text-white shadow-sm shadow-red-500/25'
                : 'text-neutral-400 hover:text-white'
            )}
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Current range display */}
      <div className="hidden sm:flex items-center gap-1.5 text-xs text-neutral-500">
        <Calendar className="h-3 w-3" />
        <span className="font-mono">
          {formatDate(currentRange.start)} — {formatDate(currentRange.end)}
        </span>
      </div>
    </div>
  );
}