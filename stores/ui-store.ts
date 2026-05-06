/**
 * UI Store
 * Manages global UI state: sidebar, theme preferences, mobile state
 * Based on MEGA_PLAN.md Section 6 - UI State
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIState {
  sidebarCollapsed: boolean;
  sidebarMobileOpen: boolean;
  
  // Actions
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setSidebarMobileOpen: (open: boolean) => void;
  closeSidebarMobile: () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      sidebarMobileOpen: false,
      
      toggleSidebar: () => {
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
      },
      
      setSidebarCollapsed: (collapsed) => {
        set({ sidebarCollapsed: collapsed });
      },
      
      setSidebarMobileOpen: (open) => {
        set({ sidebarMobileOpen: open });
      },
      
      closeSidebarMobile: () => {
        set({ sidebarMobileOpen: false });
      },
    }),
    {
      name: 'mecanica-ui',
      partialize: (state) => ({ sidebarCollapsed: state.sidebarCollapsed }),
    }
  )
);

// ============================================
// Convenience Hooks
// ============================================

/**
 * Get sidebar collapsed state
 */
export function useSidebarCollapsed() {
  return useUIStore((state) => state.sidebarCollapsed);
}

/**
 * Get sidebar mobile open state
 */
export function useSidebarMobileOpen() {
  return useUIStore((state) => state.sidebarMobileOpen);
}

/**
 * Get toggle sidebar action
 */
export function useToggleSidebar() {
  return useUIStore((state) => state.toggleSidebar);
}

/**
 * Get all sidebar state and actions
 */
export function useSidebarState() {
  const collapsed = useUIStore((state) => state.sidebarCollapsed);
  const mobileOpen = useUIStore((state) => state.sidebarMobileOpen);
  const toggle = useUIStore((state) => state.toggleSidebar);
  const setCollapsed = useUIStore((state) => state.setSidebarCollapsed);
  const setMobileOpen = useUIStore((state) => state.setSidebarMobileOpen);
  const closeMobile = useUIStore((state) => state.closeSidebarMobile);
  
  return {
    collapsed,
    mobileOpen,
    toggle,
    setCollapsed,
    setMobileOpen,
    closeMobile,
  };
}

// ============================================
// Responsive Utilities
// ============================================

/**
 * Hook to check if sidebar should be visible
 * On mobile: controlled by sidebarMobileOpen
 * On desktop: always visible (controlled by collapsed)
 */
export function useSidebarVisible(isMobile: boolean) {
  const collapsed = useSidebarCollapsed();
  const mobileOpen = useSidebarMobileOpen();
  
  if (isMobile) {
    return mobileOpen;
  }
  return !collapsed;
}

/**
 * Hook to get sidebar width based on state
 */
export function useSidebarWidth(isMobile: boolean) {
  const collapsed = useSidebarCollapsed();
  const mobileOpen = useSidebarMobileOpen();
  
  // Mobile: full width when open, 0 when closed
  if (isMobile) {
    return mobileOpen ? 280 : 0;
  }
  
  // Desktop: expanded width when not collapsed, collapsed width when collapsed
  return collapsed ? 64 : 280;
}