'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface MockPDFButtonProps {
  label?: string;
  className?: string;
  size?: 'default' | 'sm' | 'lg' | 'xs';
}

export function MockPDFButton({
  label = 'Descargar PDF',
  className,
  size = 'sm',
}: MockPDFButtonProps) {
  const handleClick = () => {
    toast.info('Función de generación de PDF disponible próximamente', {
      description: 'Esta funcionalidad estará disponible en futuras versiones.',
      duration: 4000,
    });
  };

  return (
    <Button
      variant="outline"
      size={size}
      className={cn(
        'relative border-dashed opacity-70',
        className
      )}
      onClick={handleClick}
    >
      <Download className="h-3.5 w-3.5" />
      {label}
      <Badge
        variant="outline"
        className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0 border-purple-600"
      >
        Demo
      </Badge>
    </Button>
  );
}