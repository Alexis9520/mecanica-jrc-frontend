'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuthStore, useUser } from '@/stores/auth-store';
import { getInitials } from '@/lib/formatters';
import { ROL_LABELS } from '@/types/enums';
import { LogOut } from 'lucide-react';

export function UserMenu() {
  const user = useUser();
  const logout = useAuthStore((state) => state.logout);
  const switchRole = useAuthStore((state) => state.switchRole);

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-accent focus:bg-accent focus:outline-none">
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-red-500 text-white">
            {user ? getInitials(user.nombre) : 'U'}
          </AvatarFallback>
        </Avatar>
        <div className="hidden md:flex flex-col items-start">
          <p className="text-sm font-medium">{user?.nombre}</p>
          <p className="text-xs text-muted-foreground">
            {user?.rol ? ROL_LABELS[user.rol] : ''}
          </p>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>{user?.nombre}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => switchRole('admin')}>
          Admin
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
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          Cerrar sesión
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}