/**
 * CRM Helpers
 * Utility functions for CRM operations
 * Based on Fase 2 - CRM y Clientes
 */

import type { OrdenServicio } from '@/types';

/**
 * Delete check result
 */
interface DeleteCheckResult {
  canDelete: boolean;
  message: string;
}

/**
 * Check if a client can be deleted
 * Clients with active orders cannot be deleted
 */
export function canDeleteClient(clientId: string, orders: OrdenServicio[]): DeleteCheckResult {
  const activeOrders = orders.filter((o) =>
    o.clienteId === clientId &&
    !['entregado', 'cancelado'].includes(o.estado)
  );

  if (activeOrders.length > 0) {
    return {
      canDelete: false,
      message: `Cliente tiene ${activeOrders.length} órdenes activas`,
    };
  }

  return { canDelete: true, message: '' };
}

/**
 * Check if an asset can be deleted
 * Assets with active orders cannot be deleted
 */
export function canDeleteAsset(assetId: string, orders: OrdenServicio[]): DeleteCheckResult {
  const activeOrders = orders.filter((o) =>
    o.activoId === assetId &&
    !['entregado', 'cancelado'].includes(o.estado)
  );

  if (activeOrders.length > 0) {
    return {
      canDelete: false,
      message: `Activo tiene ${activeOrders.length} órdenes activas`,
    };
  }

  return { canDelete: true, message: '' };
}

/**
 * Get display name for client
 */
export function getClientDisplayName(client: { nombre: string }): string {
  return client.nombre;
}

/**
 * Get display name for asset
 */
export function getAssetDisplayName(asset: { nombre: string; tipo: string }): string {
  return `${asset.nombre} (${asset.tipo})`;
}