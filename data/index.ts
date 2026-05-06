/**
 * Mock Data Barrel Export
 * Central export point for all mock data
 * Based on MEGA_PLAN.md Section 6
 */

// User data
export {
  mockUsers,
  getUsersByRole,
  getActiveUsers,
  getActiveTechnicians,
  getUserById,
  userRoleCounts,
} from './mock-users';

// Client data
export {
  mockClients,
  CLIENT_IDS,
  getClientById,
  searchClients,
  getClientsByType,
  clientTypeCounts,
} from './mock-clients';

// Asset data
export {
  mockAssets,
  getAssetsByClient,
  getAssetById,
  searchAssets,
  getAssetsByType,
  assetTypeCounts,
} from './mock-assets';

// Order data
export {
  mockOrders,
  ORDER_IDS,
  getOrdersByState,
  getOrdersByClient,
  getOrdersByTechnician,
  getOrderById,
  getOrderByNumber,
  getActiveOrders,
  orderStateCounts,
  orderPriorityCounts,
} from './mock-orders';

// Facturacion data (Phase 5)
export {
  mockFacturas,
  getFacturaById,
  getFacturaByNumero,
  getFacturasByEstado,
  getFacturasByCliente,
  getPendingFacturas,
  facturaEstadoCounts,
} from './mock-facturas';

export {
  mockPagos,
  getPagoById,
  getPagosByFactura,
  getPagosByMetodo,
  getPagosByRegistrador,
  getTotalPagadoByFactura,
  pagosSummary,
} from './mock-pagos';

export {
  mockNotificaciones,
  getNotificacionById,
  getNotificacionesByTipo,
  getNotificacionesByPrioridad,
  getUnreadNotificaciones,
  getUnreadNotificacionesCount,
  getNotificacionesByEntidad,
  notificacionTipoCounts,
} from './mock-notificaciones';

// Import for initialization
import { mockClients } from './mock-clients';
import { mockAssets, getAssetsByClient } from './mock-assets';
import { mockOrders, getOrdersByClient } from './mock-orders';

/**
 * Initialize Mock Data
 * Links clients with their assets and orders
 * This function should be called during app initialization
 */
export function initializeMockData(): void {
  // Link each client with their assets
  mockClients.forEach(client => {
    const clientAssets = getAssetsByClient(client.id);
    client.activos = clientAssets;
    
    // Link orders to client's service history
    const clientOrders = getOrdersByClient(client.id);
    client.historialServicios = clientOrders.map(o => o.id);
  });
  
  console.log('Mock data initialized:');
  console.log(`- ${mockClients.length} clients linked to assets`);
  console.log(`- ${mockAssets.length} assets distributed`);
  console.log(`- ${mockOrders.length} orders created`);
}

/**
 * Get full mock data stats
 */
export function getMockDataStats() {
  return {
    users: {
      total: 10,
      active: 9,
      inactive: 1,
      roles: {
        admin: 2,
        gerente: 2,
        tecnico: 4,
        recepcionista: 2,
      },
    },
    clients: {
      total: 30,
      persona: 20,
      empresa: 10,
    },
    assets: {
      total: 80,
      vehiculo: 50,
      maquinaria: 20,
      equipo: 10,
    },
    orders: {
      total: 25,
      active: 25,
      byState: {
        pendiente: 5,
        diagnostico: 3,
        esperando_aprobacion: 4,
        aprobado: 2,
        en_ejecucion: 6,
        pausado: 1,
        control_calidad: 2,
        listo_entrega: 2,
      },
      byPriority: {
        baja: 4,
        normal: 11,
        alta: 5,
        urgente: 5,
      },
    },
  };
}

/**
 * Mock data is ready for use
 */
export const MOCK_DATA_READY = true;