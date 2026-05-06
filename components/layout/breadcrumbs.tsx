'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';

export function Breadcrumbs() {
  const pathname = usePathname();
  
  // Generate breadcrumb segments
  const segments = pathname.split('/').filter(Boolean);
  
  // Map segment to label
  const segmentLabels: Record<string, string> = {
    'check-in': 'Check-in',
    'kanban': 'Kanban',
    'check-out': 'Check-out',
    'crm': 'CRM',
    'clientes': 'Clientes',
    'activos': 'Activos',
    'inventario': 'Inventario',
    'facturacion': 'Facturación',
    'cotizaciones': 'Cotizaciones',
    'facturas': 'Facturas',
    'configuracion': 'Configuración',
    'dashboard': 'Dashboard',
    'reportes': 'Reportes',
  };

  if (segments.length === 0) {
    return null;
  }

  return (
    <nav className="flex items-center gap-2 text-sm">
      <Link
        href="/"
        className="flex items-center gap-1 text-muted-foreground hover:text-foreground"
      >
        <Home className="h-4 w-4" />
        <span className="hidden sm:inline">Inicio</span>
      </Link>
      {segments.map((segment, index) => {
        const href = '/' + segments.slice(0, index + 1).join('/');
        const isLast = index === segments.length - 1;
        const label = segmentLabels[segment] || segment;

        return (
          <div key={href} className="flex items-center gap-2">
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            {isLast ? (
              <span className="font-medium">{label}</span>
            ) : (
              <Link
                href={href}
                className="text-muted-foreground hover:text-foreground"
              >
                {label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}