/**
 * Role Selector Component
 * Reusable role selector for login and user menu role switching
 */

'use client';

import { Button } from '@/components/ui/button';
import type { RolUsuario } from '@/types';
import { ROL_LABELS } from '@/types/enums';

interface RoleSelectorProps {
  currentRole?: RolUsuario;
  onSelect: (role: RolUsuario) => void;
  disabled?: boolean;
}

const ROLES: RolUsuario[] = ['admin', 'gerente', 'tecnico', 'recepcionista'];

export function RoleSelector({ currentRole, onSelect, disabled }: RoleSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {ROLES.map((role) => (
        <Button
          key={role}
          variant={currentRole === role ? 'default' : 'outline'}
          size="sm"
          onClick={() => onSelect(role)}
          disabled={disabled}
        >
          {ROL_LABELS[role]}
        </Button>
      ))}
    </div>
  );
}