'use client';

import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { useAuthStore, useUser } from '@/stores/auth-store';
import { useUIStore } from '@/stores/ui-store';
import { getInitials } from '@/lib/formatters';
import { ROL_LABELS } from '@/types/enums';
import {
  Bell,
  Menu,
  Moon,
  Sun,
  LogOut,
  ChevronRight,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { usePathname } from 'next/navigation';

// Breadcrumb path label mapping
const PATH_LABELS: Record<string, string> = {
  dashboard: 'Dashboard',
  kanban: 'Kanban',
  'check-in': 'Check-in',
  'check-out': 'Check-out',
  crm: 'CRM',
  clientes: 'Clientes',
  activos: 'Activos',
  historial: 'Historial',
  inventario: 'Inventario',
  repuestos: 'Repuestos',
  stock: 'Stock',
  proveedores: 'Proveedores',
  facturacion: 'Facturación',
  cotizaciones: 'Cotizaciones',
  facturas: 'Facturas',
  pagos: 'Pagos',
  configuracion: 'Configuración',
  reportes: 'Reportes',
  notificaciones: 'Notificaciones',
};

function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname
    .split('/')
    .filter(Boolean)
    .filter((s) => !s.startsWith('('));

  if (segments.length === 0) {
    return <span className="text-sm text-neutral-400">Dashboard</span>;
  }

  return (
    <div className="flex items-center gap-1.5 text-sm">
      {segments.map((segment, index) => {
        const label = PATH_LABELS[segment] || segment;
        const isLast = index === segments.length - 1;

        return (
          <span key={segment} className="flex items-center gap-1.5">
            {index > 0 && (
              <ChevronRight className="h-3 w-3 text-neutral-600" />
            )}
            <span
              className={
                isLast
                  ? 'text-white font-medium'
                  : 'text-neutral-500'
              }
            >
              {label}
            </span>
          </span>
        );
      })}
    </div>
  );
}

export function Header() {
  const user = useUser();
  const logout = useAuthStore((state) => state.logout);
  const switchRole = useAuthStore((state) => state.switchRole);
  const setSidebarMobileOpen = useUIStore((state) => state.setSidebarMobileOpen);
  const { theme, setTheme } = useTheme();

  // Mock notifications count
  const notificationCount = 3;

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <header className="sticky top-0 z-30 glass-header">
      <div className="flex h-14 items-center gap-4 px-4 sm:px-6">
        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden h-8 w-8 text-neutral-400 hover:text-white"
          onClick={() => setSidebarMobileOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* Breadcrumbs */}
        <div className="flex-1">
          <Breadcrumbs />
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-1.5">
          {/* Theme toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-neutral-400 hover:text-white hover:bg-white/[0.06]"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>

          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="relative h-8 w-8 text-neutral-400 hover:text-white hover:bg-white/[0.06]"
          >
            <Bell className="h-4 w-4" />
            {notificationCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 flex items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white animate-pulse-glow">
                {notificationCount}
              </span>
            )}
          </Button>

          {/* Divider */}
          <div className="h-6 w-px bg-white/[0.06] mx-1" />

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-white/[0.06] focus:bg-white/[0.06] focus:outline-none transition-colors">
              <Avatar className="h-7 w-7 ring-1 ring-red-500/30/30">
                <AvatarFallback className="bg-red-500/20 text-red-400 text-xs font-bold">
                  {user ? getInitials(user.nombre) : 'U'}
                </AvatarFallback>
              </Avatar>
              <div className="hidden md:flex flex-col items-start">
                <p className="text-xs font-medium text-white leading-tight">
                  {user?.nombre || 'Usuario'}
                </p>
                <p className="text-[10px] text-red-400/80 leading-tight">
                  {user?.rol ? ROL_LABELS[user.rol] : 'Sin rol'}
                </p>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuGroup>
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">{user?.nombre}</p>
                    <p className="text-xs text-muted-foreground">{user?.rol}</p>
                  </div>
                </DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />

              {/* Role switcher (for demo) */}
              <DropdownMenuGroup>
                <DropdownMenuLabel className="text-xs text-muted-foreground">
                  Cambiar rol (Demo)
                </DropdownMenuLabel>
                <DropdownMenuItem onClick={() => switchRole('admin')}>
                  Administrador
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => switchRole('gerente')}>
                  Gerente
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => switchRole('tecnico')}>
                  Técnico
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => switchRole('recepcionista')}>
                  Recepcionista
                </DropdownMenuItem>
              </DropdownMenuGroup>

              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="text-red-400 focus:text-red-400">
                <LogOut className="mr-2 h-4 w-4" />
                Cerrar sesión
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-red-500/20 to-transparent" />
    </header>
  );
}