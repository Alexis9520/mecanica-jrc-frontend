'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface MockShareLinkButtonProps {
  label?: string;
  mockUrl?: string;
  className?: string;
  size?: 'default' | 'sm' | 'lg' | 'xs';
}

export function MockShareLinkButton({
  label = 'Generar Link',
  mockUrl = 'https://mecanica.app/quote/ABC123',
  className,
  size = 'sm',
}: MockShareLinkButtonProps) {
  const handleClick = () => {
    toast.info('Link generado (Demo)', {
      description: `URL de ejemplo: ${mockUrl}`,
      duration: 5000,
      action: {
        label: 'Copiar',
        onClick: () => {
          navigator.clipboard.writeText(mockUrl);
          toast.success('URL copiada al portapapeles');
        },
      },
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
      <Link className="h-3.5 w-3.5" />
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