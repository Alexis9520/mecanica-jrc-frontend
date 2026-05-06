/**
 * Asset Detail Tabs
 * Tabbed interface for asset information, history, and photos
 * Based on Fase 2 - CRM y Clientes
 */

'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ClientHistoryCard } from './client-history-card';
import { AssetPhotoPlaceholder } from './asset-photo-placeholder';
import type { Activo, Cliente, OrdenServicio } from '@/types';
import { formatDate } from '@/lib/formatters';
import { Car, Wrench, Cog, Calendar, Hash, Palette, Gauge, Building2, FileText } from 'lucide-react';

const TIPO_INFO = {
  vehiculo: { icon: Car, label: 'Vehículo' },
  maquinaria: { icon: Wrench, label: 'Maquinaria' },
  equipo: { icon: Cog, label: 'Equipo' },
  otro: { icon: Cog, label: 'Otro' },
};

interface AssetDetailTabsProps {
  asset: Activo;
  client?: Cliente;
  orders: OrdenServicio[];
}

export function AssetDetailTabs({ asset, client, orders }: AssetDetailTabsProps) {
  const tipoInfo = TIPO_INFO[asset.tipo];
  const Icon = tipoInfo.icon;

  return (
    <Tabs defaultValue="info" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="info">Información</TabsTrigger>
        <TabsTrigger value="history">Historial ({orders.length})</TabsTrigger>
        <TabsTrigger value="photos">Fotos</TabsTrigger>
      </TabsList>

      <TabsContent value="info" className="space-y-4">
        <Card className="p-6 glass-card">
          <div className="flex items-center gap-2 mb-4">
            <Icon className="h-5 w-5 text-red-400" />
            <Badge>{tipoInfo.label}</Badge>
          </div>

          {/* Common fields */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground">Nombre</p>
              <p className="text-white">{asset.nombre}</p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground">Cliente</p>
              <p className="text-white">{client?.nombre || 'Desconocido'}</p>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-red-400" />
              <div>
                <p className="text-xs text-muted-foreground">Registrado</p>
                <p className="text-white">{formatDate(asset.fechaCreacion)}</p>
              </div>
            </div>

            <div>
              <Badge variant={asset.activo ? 'default' : 'secondary'}>
                {asset.activo ? 'Activo' : 'Inactivo'}
              </Badge>
            </div>
          </div>

          {/* Vehicle specific fields */}
          {asset.tipo === 'vehiculo' && (
            <div className="mt-4 pt-4 border-t border-white/[0.06]">
              <div className="grid grid-cols-2 gap-4">
                {asset.marca && (
                  <div>
                    <p className="text-xs text-muted-foreground">Marca</p>
                    <p className="text-white">{asset.marca}</p>
                  </div>
                )}

                {asset.modelo && (
                  <div>
                    <p className="text-xs text-muted-foreground">Modelo</p>
                    <p className="text-white">{asset.modelo}</p>
                  </div>
                )}

                {asset.anio && (
                  <div>
                    <p className="text-xs text-muted-foreground">Año</p>
                    <p className="text-white">{asset.anio}</p>
                  </div>
                )}

                {asset.placa && (
                  <div className="flex items-center gap-2">
                    <Hash className="h-4 w-4 text-red-400" />
                    <div>
                      <p className="text-xs text-muted-foreground">Placa</p>
                      <p className="text-white">{asset.placa}</p>
                    </div>
                  </div>
                )}

                {asset.color && (
                  <div className="flex items-center gap-2">
                    <Palette className="h-4 w-4 text-red-400" />
                    <div>
                      <p className="text-xs text-muted-foreground">Color</p>
                      <p className="text-white">{asset.color}</p>
                    </div>
                  </div>
                )}

                {asset.kilometraje && (
                  <div className="flex items-center gap-2">
                    <Gauge className="h-4 w-4 text-red-400" />
                    <div>
                      <p className="text-xs text-muted-foreground">Kilometraje</p>
                      <p className="text-white">{asset.kilometraje.toLocaleString('es-PE')} km</p>
                    </div>
                  </div>
                )}

                {asset.vin && (
                  <div className="col-span-2">
                    <p className="text-xs text-muted-foreground">VIN</p>
                    <p className="text-white text-xs">{asset.vin}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Machinery/Equipment fields */}
          {asset.tipo !== 'vehiculo' && (
            <div className="mt-4 pt-4 border-t border-white/[0.06]">
              <div className="grid grid-cols-2 gap-4">
                {asset.fabricante && (
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-red-400" />
                    <div>
                      <p className="text-xs text-muted-foreground">Fabricante</p>
                      <p className="text-white">{asset.fabricante}</p>
                    </div>
                  </div>
                )}

                {asset.numeroSerie && (
                  <div className="flex items-center gap-2">
                    <Hash className="h-4 w-4 text-red-400" />
                    <div>
                      <p className="text-xs text-muted-foreground">Número de Serie</p>
                      <p className="text-white">{asset.numeroSerie}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Description */}
          {asset.descripcion && (
            <div className="mt-4 pt-4 border-t border-white/[0.06]">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-red-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Descripción</p>
                  <p className="text-white">{asset.descripcion}</p>
                </div>
              </div>
            </div>
          )}
        </Card>
      </TabsContent>

      <TabsContent value="history" className="space-y-4">
        {orders.length === 0 ? (
          <Card className="p-8 glass-card text-center">
            <p className="text-muted-foreground">No tiene historial de servicios</p>
          </Card>
        ) : (
          <div className="grid gap-4">
            {orders.map((order) => (
              <ClientHistoryCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </TabsContent>

      <TabsContent value="photos">
        <AssetPhotoPlaceholder />
      </TabsContent>
    </Tabs>
  );
}