'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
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

interface SidebarItemProps {
  item: NavigationItem;
  collapsed?: boolean;
  active?: boolean;
}

export function SidebarItem({ item, collapsed, active }: SidebarItemProps) {
  const Icon = ICON_MAP[item.icon];
  
  return (
    <Link
      href={item.href}
      className={cn(
        'flex items-center gap-3 rounded-lg px-3 py-2 transition-all',
        'hover:bg-red-500/10 hover:text-red-400',
        active ? 'bg-red-500/10 text-red-400 font-medium' : 'text-neutral-300',
        collapsed && 'justify-center px-2'
      )}
      title={collapsed ? item.label : undefined}
    >
      {Icon && <Icon className={cn('h-5 w-5', collapsed && 'h-6 w-6')} />}
      {!collapsed && <span>{item.label}</span>}
    </Link>
  );
}