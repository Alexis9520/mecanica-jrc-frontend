'use client';

import { Button } from '@/components/ui/button';
import { useUIStore } from '@/stores/ui-store';
import { Menu } from 'lucide-react';

export function MobileNav() {
  const setSidebarMobileOpen = useUIStore((state) => state.setSidebarMobileOpen);

  return (
    <Button
      variant="ghost"
      size="icon"
      className="lg:hidden"
      onClick={() => setSidebarMobileOpen(true)}
    >
      <Menu className="h-5 w-5" />
      <span className="sr-only">Abrir menú</span>
    </Button>
  );
}