/**
 * CRM Store
 * Zustand store for clients and assets CRUD operations
 * Based on Fase 2 - CRM y Clientes
 */

'use client';

import { create } from 'zustand';
import { mockClients } from '@/data/mock-clients';
import { mockAssets } from '@/data/mock-assets';
import { useKanbanStore } from '@/stores/kanban-store';
import type { Cliente, Activo } from '@/types';
import { generateId } from '@/lib/generators';
import { canDeleteClient, canDeleteAsset } from '@/lib/crm-helpers';

/**
 * CRM State Interface
 */
interface CRMState {
  clients: Cliente[];
  assets: Activo[];
  initialized: boolean;

  // Client CRUD
  addClient: (client: Omit<Cliente, 'id' | 'fechaCreacion' | 'activos' | 'historialServicios'>) => Cliente;
  updateClient: (id: string, updates: Partial<Cliente>) => void;
  deleteClient: (id: string) => { success: boolean; message: string };
  getClientById: (id: string) => Cliente | undefined;
  searchClients: (query: string) => Cliente[];

  // Asset CRUD
  addAsset: (asset: Omit<Activo, 'id' | 'fechaCreacion'>) => Activo;
  updateAsset: (id: string, updates: Partial<Activo>) => void;
  deleteAsset: (id: string) => { success: boolean; message: string };
  getAssetById: (id: string) => Activo | undefined;
  getAssetsByClient: (clientId: string) => Activo[];

  // Utility
  initialize: () => void;
}

/**
 * CRM Zustand Store
 */
export const useCRMStore = create<CRMState>((set, get) => ({
  clients: [],
  assets: [],
  initialized: false,

  initialize: () => {
    if (!get().initialized) {
      set({
        clients: mockClients,
        assets: mockAssets,
        initialized: true,
      });
    }
  },

  addClient: (clientData) => {
    const newClient: Cliente = {
      ...clientData,
      id: generateId('client'),
      activos: [],
      historialServicios: [],
      fechaCreacion: new Date(),
    };
    set((state) => ({ clients: [...state.clients, newClient] }));
    return newClient;
  },

  updateClient: (id, updates) => {
    set((state) => ({
      clients: state.clients.map((c) =>
        c.id === id ? { ...c, ...updates } : c
      ),
    }));
  },

  deleteClient: (id) => {
    const result = canDeleteClient(id, useKanbanStore.getState().orders);
    if (!result.canDelete) {
      return { success: false, message: result.message };
    }
    set((state) => ({
      clients: state.clients.filter((c) => c.id !== id),
    }));
    return { success: true, message: 'Cliente eliminado' };
  },

  getClientById: (id) => get().clients.find((c) => c.id === id),

  searchClients: (query) => {
    const q = query.toLowerCase();
    return get().clients.filter((c) =>
      c.nombre.toLowerCase().includes(q) ||
      c.documento.includes(q) ||
      c.telefono.includes(q) ||
      c.email.toLowerCase().includes(q)
    );
  },

  addAsset: (assetData) => {
    const newAsset: Activo = {
      ...assetData,
      id: generateId('asset'),
      fechaCreacion: new Date(),
    };
    set((state) => ({ assets: [...state.assets, newAsset] }));
    return newAsset;
  },

  updateAsset: (id, updates) => {
    set((state) => ({
      assets: state.assets.map((a) =>
        a.id === id ? { ...a, ...updates } : a
      ),
    }));
  },

  deleteAsset: (id) => {
    const result = canDeleteAsset(id, useKanbanStore.getState().orders);
    if (!result.canDelete) {
      return { success: false, message: result.message };
    }
    set((state) => ({
      assets: state.assets.filter((a) => a.id !== id),
    }));
    return { success: true, message: 'Activo eliminado' };
  },

  getAssetById: (id) => get().assets.find((a) => a.id === id),

  getAssetsByClient: (clientId) => get().assets.filter((a) => a.clienteId === clientId),
}));

// ============================================
// Convenience Hooks
// ============================================

/**
 * Get all clients
 */
export function useClients() {
  return useCRMStore((state) => state.clients);
}

/**
 * Get all assets
 */
export function useAssets() {
  return useCRMStore((state) => state.assets);
}

/**
 * Get client by ID
 */
export function useClientById(id: string) {
  return useCRMStore((state) => state.getClientById(id));
}

/**
 * Get asset by ID
 */
export function useAssetById(id: string) {
  return useCRMStore((state) => state.getAssetById(id));
}

/**
 * Get assets for a specific client
 */
export function useClientAssets(clientId: string) {
  return useCRMStore((state) => state.getAssetsByClient(clientId));
}

/**
 * Check if CRM store is initialized
 */
export function useCRMInitialized() {
  return useCRMStore((state) => state.initialized);
}