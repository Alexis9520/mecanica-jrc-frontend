/**
 * Stores Index - Barrel Export
 * Central export point for all Zustand stores
 * Based on MEGA_PLAN.md Section 6 - State Management
 */

// Authentication store
export {
  useAuthStore,
  useUser,
  useIsAuthenticated,
  useUserRole,
  useCanAccess,
  useUserFullName,
  useUserInitials,
  useIsAdmin,
  useIsGerente,
  useIsTecnico,
  useIsRecepcionista,
  useCanManageOrders,
  useCanCreateOrders,
  useCanCompleteOrders,
} from './auth-store';

// Kanban board store
export {
  useKanbanStore,
  useOrders,
  useFilteredOrders,
  useSelectedOrder,
  useKanbanFilters,
  useOrdersByEstado,
  useOrdersCountByState,
  useKanbanInitialized,
  useOrderById,
  useActiveOrdersCount,
  useOrdersCountByPriority,
  useUrgentOrders,
  usePendingOrders,
} from './kanban-store';

// UI state store
export {
  useUIStore,
  useSidebarCollapsed,
  useSidebarMobileOpen,
  useToggleSidebar,
  useSidebarState,
  useSidebarVisible,
  useSidebarWidth,
} from './ui-store';

// Check-in wizard store
export {
  useCheckInStore,
  useCheckInStep,
  useCheckInData,
  useSelectedClient,
  useSelectedAsset,
  useCheckInStepValid,
  useCheckInPrioridad,
  useCheckInImagenes,
  useCurrentStepValid,
  useAllStepsValid,
  isStep1Valid,
  isStep2Valid,
  isStep3Valid,
  isStep4Valid,
  isStep5Valid,
} from './checkin-store';

// Check-out wizard store
export {
  useCheckOutStore,
  useCheckOutStep,
  useCheckOutOrder,
  useCheckOutData,
  useAprobadoCalidad,
  useMetodoPago,
  useSatisfaccionRating,
  useChecklistCalidad,
  useCurrentCheckOutStepValid,
  useAllCheckOutStepsValid,
  isStep1Valid as isCheckOutStep1Valid,
  isStep2Valid as isCheckOutStep2Valid,
  isStep3Valid as isCheckOutStep3Valid,
  isStep4Valid as isCheckOutStep4Valid,
  isStep5Valid as isCheckOutStep5Valid,
  generateDefaultQualityChecklist,
} from './checkout-store';

// CRM store
export {
  useCRMStore,
  useClients,
  useAssets,
  useClientById,
  useAssetById,
  useClientAssets,
  useCRMInitialized,
} from './crm-store';

// Usuarios store (admin CRUD)
export {
  useUsuariosStore,
  useUsuarios,
  useUsuarioById,
  useUsuariosByRol,
  useActiveUsuarios,
  useUsuariosInitialized,
} from './usuarios-store';