/**
 * Dashboard Store
 * Zustand store for dashboard metrics aggregation
 * Based on Fase 4 - Dashboard Gerencial
 */

'use client';

import { create } from 'zustand';
import { useKanbanStore } from '@/stores/kanban-store';
import { useCRMStore } from '@/stores/crm-store';
import { useInventarioStore } from '@/stores/inventario-store';
import type { DateRange, DateRangePreset } from '@/types/dashboard';
import type { OrdenServicio } from '@/types';
import {
  getDateRangeForPreset,
  filterOrdersByDateRange,
  getActiveOrdersCount,
  calculateAverageRepairTime,
  sumCotizacionTotals,
  calculateAverageTicket,
  calculateApprovalRate,
  getTechnicianProductivity,
  getOrdersByEstadoDistribution,
  getRevenueByMonth,
  getTimeByAssetType,
} from '@/lib/dashboard-utils';
import { mockUsers } from '@/data/mock-users';

// ============================================
// Computed Data Types
// ============================================

type TechnicianProductivityItem = { id: string; nombre: string; ordersCompleted: number };
type EstadoDistributionItem = { estado: string; estadoLabel: string; count: number; color: string };
type RevenueMonthItem = { month: string; monthShort: string; revenue: number; ordersCount: number };
type TimeAssetTypeItem = { tipo: string; tipoLabel: string; avgTimeMinutes: number; ordersCount: number };

// ============================================
// Store State Interface
// ============================================

interface DashboardState {
  dateRange: DateRange;
  preset: DateRangePreset | null;
  initialized: boolean;

  // Memoized computed values (stored in state to prevent infinite loops)
  activeOrdersCount: number;
  averageRepairTime: number;
  monthlyRevenue: number;
  averageTicket: number;
  approvalRate: number;
  technicianProductivity: TechnicianProductivityItem[];
  ordersByEstadoDistribution: EstadoDistributionItem[];
  revenueByMonth: RevenueMonthItem[];
  timeByAssetType: TimeAssetTypeItem[];

  // Actions
  initialize: () => void;
  setDateRange: (range: DateRange) => void;
  applyPreset: (preset: DateRangePreset) => void;
  recomputeMetrics: () => void;
}

// ============================================
// Helper Functions
// ============================================

/**
 * Get orders from kanban store
 */
function getOrders(): OrdenServicio[] {
  return useKanbanStore.getState().orders;
}

/**
 * Get assets from CRM store
 */
function getAssets() {
  return useCRMStore.getState().assets;
}

/**
 * Get active technicians from mock users
 */
function getActiveTechnicians() {
  return mockUsers.filter(u => u.rol === 'tecnico' && u.activo);
}

// ============================================
// Zustand Store Implementation
// ============================================

export const useDashboardStore = create<DashboardState>((set, get) => ({
  dateRange: getDateRangeForPreset('month'),
  preset: 'month',
  initialized: false,

  // Initial computed values (empty/zero)
  activeOrdersCount: 0,
  averageRepairTime: 0,
  monthlyRevenue: 0,
  averageTicket: 0,
  approvalRate: 0,
  technicianProductivity: [],
  ordersByEstadoDistribution: [],
  revenueByMonth: [],
  timeByAssetType: [],

  // ============================================
  // Initialize
  // ============================================

  initialize: () => {
    // Initialize dependent stores first
    useKanbanStore.getState().initialize();
    useCRMStore.getState().initialize();
    useInventarioStore.getState().initialize();

    if (!get().initialized) {
      set({
        dateRange: getDateRangeForPreset('month'),
        preset: 'month',
        initialized: true,
      });
      // Compute metrics after initialization
      get().recomputeMetrics();
    }
  },

  // ============================================
  // Actions
  // ============================================

  setDateRange: (range) => {
    set({
      dateRange: range,
      preset: null, // Clear preset when custom range is set
    });
    // Recompute metrics when date range changes
    get().recomputeMetrics();
  },

  applyPreset: (preset) => {
    const range = getDateRangeForPreset(preset);
    set({
      dateRange: range,
      preset,
    });
    // Recompute metrics when preset changes
    get().recomputeMetrics();
  },

  // ============================================
  // Recompute All Metrics
  // ============================================

  recomputeMetrics: () => {
    const orders = getOrders();
    const assets = getAssets();
    const technicians = getActiveTechnicians();
    const range = get().dateRange;

    // Compute all metrics
    const activeOrdersCount = getActiveOrdersCount(orders);

    const ordersByEndDate = filterOrdersByDateRange(orders, range, 'fechaFinTrabajo');
    const averageRepairTime = calculateAverageRepairTime(ordersByEndDate);
    const technicianProductivity = getTechnicianProductivity(ordersByEndDate, technicians);

    const ordersByApprovalDate = filterOrdersByDateRange(orders, range, 'fechaAprobacion');
    const monthlyRevenue = sumCotizacionTotals(ordersByApprovalDate);
    const approvalRate = calculateApprovalRate(ordersByApprovalDate);

    const ordersByDeliveryDate = filterOrdersByDateRange(orders, range, 'fechaEntrega');
    const averageTicket = calculateAverageTicket(ordersByDeliveryDate);

    const ordersByEstadoDistribution = getOrdersByEstadoDistribution(orders);
    const revenueByMonth = getRevenueByMonth(orders, 6);
    const timeByAssetType = getTimeByAssetType(orders, assets);

    // Update all computed values in state
    set({
      activeOrdersCount,
      averageRepairTime,
      monthlyRevenue,
      averageTicket,
      approvalRate,
      technicianProductivity,
      ordersByEstadoDistribution,
      revenueByMonth,
      timeByAssetType,
    });
  },
}));

// ============================================
// Convenience Hooks (direct state selection)
// ============================================

/**
 * Get current date range
 */
export function useDashboardDateRange() {
  return useDashboardStore((state) => state.dateRange);
}

/**
 * Get current preset
 */
export function useDashboardPreset() {
  return useDashboardStore((state) => state.preset);
}

/**
 * Get active orders count
 */
export function useActiveOrdersCount() {
  return useDashboardStore((state) => state.activeOrdersCount);
}

/**
 * Get average repair time
 */
export function useAverageRepairTime() {
  return useDashboardStore((state) => state.averageRepairTime);
}

/**
 * Get monthly revenue
 */
export function useMonthlyRevenue() {
  return useDashboardStore((state) => state.monthlyRevenue);
}

/**
 * Get average ticket
 */
export function useAverageTicket() {
  return useDashboardStore((state) => state.averageTicket);
}

/**
 * Get approval rate
 */
export function useApprovalRate() {
  return useDashboardStore((state) => state.approvalRate);
}

/**
 * Get technician productivity (memoized array)
 */
export function useTechnicianProductivity() {
  return useDashboardStore((state) => state.technicianProductivity);
}

/**
 * Get orders by estado distribution (memoized array)
 */
export function useOrdersByEstadoDistribution() {
  return useDashboardStore((state) => state.ordersByEstadoDistribution);
}

/**
 * Get revenue by month (memoized array)
 */
export function useRevenueByMonth() {
  return useDashboardStore((state) => state.revenueByMonth);
}

/**
 * Get time by asset type (memoized array)
 */
export function useTimeByAssetType() {
  return useDashboardStore((state) => state.timeByAssetType);
}

/**
 * Check if dashboard store is initialized
 */
export function useDashboardInitialized() {
  return useDashboardStore((state) => state.initialized);
}

/**
 * Get recomputeMetrics action
 */
export function useRecomputeMetrics() {
  return useDashboardStore((state) => state.recomputeMetrics);
}