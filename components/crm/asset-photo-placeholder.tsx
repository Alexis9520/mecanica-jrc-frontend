/**
 * Asset Photo Placeholder
 * Photo gallery placeholder for MVP
 * Based on Fase 2 - CRM y Clientes
 */

'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ImagePlus } from 'lucide-react';

export function AssetPhotoPlaceholder() {
  return (
    <Card className="p-8 glass-card text-center">
      <ImagePlus className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
      <p className="text-muted-foreground mb-2">Galería de fotos</p>
      <p className="text-sm text-neutral-500 mb-4">
        Funcionalidad de fotos disponible en la próxima versión
      </p>
      <Button disabled variant="outline">
        Subir foto
      </Button>
    </Card>
  );
}