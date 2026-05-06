'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useUserRole } from '@/stores/auth-store';
import { useUIStore } from '@/stores/ui-store';
import { NAVIGATION_ITEMS } from '@/lib/constants';
import type { NavigationItem } from '@/types';
import {
  LayoutDashboard,
  ClipboardList,
  Kanban,
  ClipboardCheck,
  Users,
  Car,
  Package,
  BarChart3,
  FileText,
  Receipt,
  Settings,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';

// Icon mapping
const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  ClipboardList,
  Kanban,
  ClipboardCheck,
  Users,
  Car,
  Package,
  BarChart3,
  FileText,
  Receipt,
  Settings,
};

// Navigation groups configuration
const NAV_GROUPS = [
  { key: 'main', label: '', items: ['Dashboard', 'Kanban'] },
  { key: 'operativo', label: 'Operativo', items: ['Check-in', 'Check-out'] },
  { key: 'crm', label: 'CRM', items: ['Clientes', 'Activos'] },
  {
    key: 'admin',
    label: 'Administración',
    items: ['Inventario', 'Reportes', 'Cotizaciones', 'Facturas', 'Configuración'],
  },
];

interface SidebarProps {
  collapsed?: boolean;
  mobileOpen?: boolean;
}

export function Sidebar({ collapsed = false, mobileOpen = false }: SidebarProps) {
  const pathname = usePathname();
  const userRole = useUserRole();
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);
  const closeSidebarMobile = useUIStore((state) => state.closeSidebarMobile);

  // Filter navigation items by user role
  const visibleItems = NAVIGATION_ITEMS.filter(
    (item) => userRole && item.roles.includes(userRole)
  );

  // Close mobile sidebar on route change
  useEffect(() => {
    closeSidebarMobile();
  }, [pathname, closeSidebarMobile]);

  const renderNavItem = (item: NavigationItem) => {
    const Icon = ICON_MAP[item.icon];
    const isActive =
      pathname === item.href || pathname.startsWith(item.href + '/');

    return (
      <Link
        key={item.href}
        href={item.href}
        className={cn(
          'group relative flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-200',
          'text-neutral-400 hover:text-white',
          isActive && 'text-white bg-white/[0.06]',
          collapsed && 'justify-center px-2'
        )}
      >
        {/* Active indicator bar */}
        {isActive && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-red-500 rounded-r-full" />
        )}

        {Icon && (
          <Icon
            className={cn(
              'h-[18px] w-[18px] shrink-0 transition-colors',
              isActive ? 'text-red-400' : 'group-hover:text-red-400/70',
              collapsed && 'h-5 w-5'
            )}
          />
        )}
        {!collapsed && (
          <span className="text-sm font-medium">{item.label}</span>
        )}
      </Link>
    );
  };

  const renderNavGroups = () => {
    return NAV_GROUPS.map((group) => {
      const groupItems = visibleItems.filter((item) =>
        group.items.includes(item.label)
      );
      if (groupItems.length === 0) return null;

      return (
        <div key={group.key} className="space-y-1">
          {group.label && !collapsed && (
            <p className="text-[11px] font-medium text-neutral-600 uppercase tracking-wider px-3 pt-4 pb-1">
              {group.label}
            </p>
          )}
          {group.label && collapsed && (
            <div className="mx-auto w-6 h-px bg-neutral-800 my-2" />
          )}
          {groupItems.map(renderNavItem)}
        </div>
      );
    });
  };

  // Sidebar content (shared between mobile and desktop)
  const sidebarContent = (
    <>
      {/* Logo area */}
      <div
        className={cn(
          'flex items-center border-b border-white/[0.06] shrink-0',
          collapsed ? 'justify-center p-3' : 'px-4 py-4'
        )}
      >
        {!collapsed ? (
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 shrink-0">
              <Image
                src="/images/logo-jrc.jpg"
                alt="JRC"
                fill
                className="object-contain rounded"
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-bold text-white truncate">
                JRC Taller
              </h1>
              <p className="text-[10px] text-neutral-500 truncate">
                Automotriz
              </p>
            </div>
          </div>
        ) : (
          <div className="relative w-8 h-8">
            <Image
              src="/images/logo-jrc.jpg"
              alt="JRC"
              fill
              className="object-contain rounded"
            />
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto overflow-x-hidden">
        {renderNavGroups()}
      </nav>

      {/* Footer */}
      <div className="shrink-0 border-t border-white/[0.06] p-3">
        {!collapsed && (
          <p className="text-[10px] text-neutral-600 text-center mb-2">
            v0.1.0 — JRC
          </p>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="w-full h-8 text-neutral-500 hover:text-white hover:bg-white/[0.06]"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>
    </>
  );

  // Mobile sidebar
  if (mobileOpen) {
    return (
      <div className="fixed inset-y-0 left-0 w-64 bg-[#0a0a0a] border-r border-white/[0.06] z-50 lg:hidden flex flex-col animate-slide-in-left">
        {/* Mobile close button */}
        <div className="absolute top-3 right-3 z-10">
          <Button
            variant="ghost"
            size="icon"
            onClick={closeSidebarMobile}
            className="h-8 w-8 text-neutral-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        {sidebarContent}
      </div>
    );
  }

  // Desktop sidebar
  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-40 hidden lg:flex flex-col',
        'bg-[#0a0a0a] border-r border-white/[0.06]',
        'transition-all duration-300 ease-in-out',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      {sidebarContent}
    </aside>
  );
}