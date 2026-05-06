/**
 * Dashboard Page
 * Main dashboard with KPIs and charts — JRC Branded
 * Based on Fase 4 - Dashboard Gerencial
 */

'use client';

import { useEffect } from 'react';
import { KPICard } from '@/components/dashboard/KPICard';
import { OrdersPieChart } from '@/components/dashboard/OrdersPieChart';
import { RevenueBarChart } from '@/components/dashboard/RevenueBarChart';
import { ProductivityBarChart } from '@/components/dashboard/ProductivityBarChart';
import { TimeLineChart } from '@/components/dashboard/TimeLineChart';
import { DateRangeFilter } from '@/components/dashboard/DateRangeFilter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  useDashboardStore,
  useDashboardInitialized,
  useDashboardDateRange,
  useDashboardPreset,
  useActiveOrdersCount,
  useAverageRepairTime,
  useMonthlyRevenue,
  useAverageTicket,
  useApprovalRate,
  useTechnicianProductivity,
  useOrdersByEstadoDistribution,
  useRevenueByMonth,
  useTimeByAssetType,
} from '@/stores/dashboard-store';
import type { KPIData } from '@/types/dashboard';

export default function DashboardPage() {
  const initialized = useDashboardInitialized();
  const dateRange = useDashboardDateRange();
  const preset = useDashboardPreset();
  
  // Initialize store on mount
  useEffect(() => {
    useDashboardStore.getState().initialize();
  }, []);
  
  // Get KPI values
  const activeOrdersCount = useActiveOrdersCount();
  const averageRepairTime = useAverageRepairTime();
  const monthlyRevenue = useMonthlyRevenue();
  const averageTicket = useAverageTicket();
  const approvalRate = useApprovalRate();
  
  // Get chart data
  const technicianProductivity = useTechnicianProductivity();
  const ordersDistribution = useOrdersByEstadoDistribution();
  const revenueByMonth = useRevenueByMonth();
  const timeByAssetType = useTimeByAssetType();
  
  // KPI data objects
  const kpis: KPIData[] = [
    {
      title: 'Órdenes Activas',
      value: activeOrdersCount,
      format: 'integer',
    },
    {
      title: 'Tiempo Promedio',
      value: averageRepairTime,
      format: 'time',
    },
    {
      title: 'Ingresos del Mes',
      value: monthlyRevenue,
      format: 'currency',
    },
    {
      title: 'Ticket Promedio',
      value: averageTicket,
      format: 'currency',
    },
    {
      title: 'Tasa de Aprobación',
      value: approvalRate,
      format: 'percentage',
    },
    {
      title: 'Técnicos Activos',
      value: technicianProductivity.length,
      format: 'integer',
    },
  ];
  
  // Handle preset change
  const handlePresetChange = (newPreset: 'today' | 'week' | 'month' | 'quarter') => {
    useDashboardStore.getState().applyPreset(newPreset);
  };
  
  if (!initialized) {
    return (
      <div className="space-y-6">
        {/* Skeleton header */}
        <div className="flex items-center justify-between">
          <div className="h-8 w-48 rounded-lg animate-shimmer" />
          <div className="h-9 w-64 rounded-lg animate-shimmer" />
        </div>
        {/* Skeleton KPI grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-28 rounded-xl animate-shimmer" />
          ))}
        </div>
        {/* Skeleton charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-80 rounded-xl animate-shimmer" />
          ))}
        </div>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      {/* Header with date filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Resumen operativo del taller
          </p>
        </div>
        <DateRangeFilter
          currentPreset={preset}
          currentRange={dateRange}
          onPresetChange={handlePresetChange}
        />
      </div>
      
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 stagger-children">
        {kpis.map((kpi, index) => (
          <KPICard key={index} data={kpi} index={index} />
        ))}
      </div>
      
      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Orders Distribution Pie Chart */}
        <Card className="border-white/[0.06]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Distribución de Órdenes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <OrdersPieChart data={ordersDistribution} height={300} />
          </CardContent>
        </Card>
        
        {/* Revenue Bar Chart */}
        <Card className="border-white/[0.06]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Ingresos Mensuales
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RevenueBarChart data={revenueByMonth} height={300} />
          </CardContent>
        </Card>
        
        {/* Technician Productivity */}
        <Card className="border-white/[0.06]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Productividad de Técnicos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ProductivityBarChart data={technicianProductivity} height={300} />
          </CardContent>
        </Card>
        
        {/* Time by Asset Type */}
        <Card className="border-white/[0.06]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tiempo por Tipo de Activo
            </CardTitle>
          </CardHeader>
          <CardContent>
            <TimeLineChart data={timeByAssetType} height={300} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}