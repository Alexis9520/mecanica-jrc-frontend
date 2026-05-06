/**
 * Client Detail Tabs
 * Tabbed interface for client information, assets, and history
 * Based on Fase 2 - CRM y Clientes
 */

'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ClientHistoryCard } from './client-history-card';
import type { Cliente, Activo, OrdenServicio } from '@/types';
import { formatPhone, formatDate } from '@/lib/formatters';
import { User, Mail, Phone, MapPin, Calendar, Clock, Car } from 'lucide-react';

interface ClientDetailTabsProps {
  client: Cliente;
  assets: Activo[];
  orders: OrdenServicio[];
}

export function ClientDetailTabs({ client, assets, orders }: ClientDetailTabsProps) {
  return (
    <Tabs defaultValue="info" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="info">Información</TabsTrigger>
        <TabsTrigger value="assets">Activos ({assets.length})</TabsTrigger>
        <TabsTrigger value="history">Historial ({orders.length})</TabsTrigger>
      </TabsList>

      <TabsContent value="info" className="space-y-4">
        <Card className="p-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-red-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Nombre</p>
                  <p className="text-white">{client.nombre}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="secondary">
                  {client.documentoTipo}: {client.documento}
                </Badge>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-red-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-white">{client.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-red-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Teléfono</p>
                  <p className="text-white">{formatPhone(client.telefono)}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-red-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Dirección</p>
                  <p className="text-white">{client.direccion}</p>
                  <p className="text-muted-foreground">{client.ciudad}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-red-400" />
                <div>
                  <p className="text-xs text-muted-foreground">Registrado</p>
                  <p className="text-white">{formatDate(client.fechaCreacion)}</p>
                </div>
              </div>

              {client.ultimaVisita && (
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-red-400" />
                  <div>
                    <p className="text-xs text-muted-foreground">Última visita</p>
                    <p className="text-white">{formatDate(client.ultimaVisita)}</p>
                  </div>
                </div>
              )}

              <Badge variant={client.tipo === 'empresa' ? 'default' : 'secondary'}>
                {client.tipo === 'persona' ? 'Persona' : 'Empresa'}
              </Badge>
            </div>
          </div>

          {client.notas && (
            <div className="mt-4 pt-4 border-t border-white/[0.06]">
              <p className="text-xs text-muted-foreground mb-1">Notas</p>
              <p className="text-white">{client.notas}</p>
            </div>
          )}
        </Card>
      </TabsContent>

      <TabsContent value="assets" className="space-y-4">
        {assets.length === 0 ? (
          <Card className="p-8 text-center">
            <Car className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No tiene activos registrados</p>
          </Card>
        ) : (
          <div className="grid gap-4">
            {assets.map((asset) => (
              <Card key={asset.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">{asset.nombre}</p>
                    <Badge variant="secondary" className="mt-2">{asset.tipo}</Badge>
                  </div>
                  {asset.placa && (
                    <Badge>{asset.placa}</Badge>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </TabsContent>

      <TabsContent value="history" className="space-y-4">
        {orders.length === 0 ? (
          <Card className="p-8 text-center">
            <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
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
    </Tabs>
  );
}