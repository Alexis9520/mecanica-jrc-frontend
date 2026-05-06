/**
 * Check-In Wizard Store
 * Manages the multi-step check-in process state
 * Based on MEGA_PLAN.md Section 6 - Check-in Workflow
 */

import { create } from 'zustand';
import type { Cliente, Activo, PrioridadOrden, ChecklistItem, OrdenServicio } from '@/types';
import { generateId, generateNextOrderNumber } from '@/lib/generators';

interface CheckInState {
  currentStep: number;
  
  // Step data
  selectedClient: Cliente | null;
  selectedAsset: Activo | null;
  motivoIngreso: string;
  descripcionProblema: string;
  prioridad: PrioridadOrden;
  imagenes: string[];
  checklistInicial: ChecklistItem[];
  
  // Validation
  stepValid: boolean;
  
  // Actions
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setSelectedClient: (client: Cliente | null) => void;
  setSelectedAsset: (asset: Activo | null) => void;
  setMotivoIngreso: (motivo: string) => void;
  setDescripcionProblema: (descripcion: string) => void;
  setPrioridad: (prioridad: PrioridadOrden) => void;
  setImagenes: (imagenes: string[]) => void;
  addImagen: (imagen: string) => void;
  removeImagen: (index: number) => void;
  setChecklistInicial: (checklist: ChecklistItem[]) => void;
  toggleChecklistItem: (itemId: string) => void;
  setStepValid: (valid: boolean) => void;
  reset: () => void;
  createOrder: (recepcionistaId: string) => Partial<OrdenServicio>; // Returns order data
}

const INITIAL_STATE = {
  currentStep: 1,
  selectedClient: null,
  selectedAsset: null,
  motivoIngreso: '',
  descripcionProblema: '',
  prioridad: 'normal' as PrioridadOrden,
  imagenes: [],
  checklistInicial: [],
  stepValid: false,
};

export const useCheckInStore = create<CheckInState>((set, get) => ({
  ...INITIAL_STATE,
  
  setStep: (step) => set({ currentStep: step }),
  
  nextStep: () => set((state) => ({ 
    currentStep: Math.min(state.currentStep + 1, 5) 
  })),
  
  prevStep: () => set((state) => ({ 
    currentStep: Math.max(state.currentStep - 1, 1) 
  })),
  
  setSelectedClient: (client) => set({ selectedClient: client }),
  
  setSelectedAsset: (asset) => set({ selectedAsset: asset }),
  
  setMotivoIngreso: (motivo) => set({ motivoIngreso: motivo }),
  
  setDescripcionProblema: (descripcion) => set({ descripcionProblema: descripcion }),
  
  setPrioridad: (prioridad) => set({ prioridad: prioridad }),
  
  setImagenes: (imagenes) => set({ imagenes: imagenes }),
  
  addImagen: (imagen) => set((state) => ({ 
    imagenes: [...state.imagenes, imagen] 
  })),
  
  removeImagen: (index) => set((state) => ({ 
    imagenes: state.imagenes.filter((_, i) => i !== index) 
  })),
  
  setChecklistInicial: (checklist) => set({ checklistInicial: checklist }),
  
  toggleChecklistItem: (itemId) => set((state) => ({
    checklistInicial: state.checklistInicial.map((item) =>
      item.id === itemId
        ? { ...item, checked: !item.checked }
        : item
    ),
  })),
  
  setStepValid: (valid) => set({ stepValid: valid }),
  
  reset: () => set(INITIAL_STATE),
  
  createOrder: (recepcionistaId) => {
    const state = get();
    const orderId = generateId('order');
    const orderNumber = generateNextOrderNumber();
    const now = new Date();
    
    // Return the complete order data for kanban-store
    const orderData = {
      id: orderId,
      numero: orderNumber,
      clienteId: state.selectedClient?.id || '',
      activoId: state.selectedAsset?.id || '',
      motivoIngreso: state.motivoIngreso,
      descripcionProblema: state.descripcionProblema,
      prioridad: state.prioridad,
      recepcionistaId,
      estado: 'pendiente' as const,
      imagenesDiagnostico: state.imagenes,
      checklistDiagnostico: state.checklistInicial,
      historialEstados: [{
        id: generateId('his'),
        estado: 'pendiente' as const,
        fecha: now,
        usuarioId: recepcionistaId,
        notas: 'Orden creada',
      }],
      fechaRecepcion: now,
      fechaActualizacion: now,
      fechaCreacion: now,
    };
    
    // Reset after creating
    set(INITIAL_STATE);
    
    return orderData;
  },
}));

// ============================================
// Convenience Hooks
// ============================================

/**
 * Get current step
 */
export function useCheckInStep() {
  return useCheckInStore((state) => state.currentStep);
}

/**
 * Get all check-in data
 */
export function useCheckInData() {
  return useCheckInStore((state) => ({
    client: state.selectedClient,
    asset: state.selectedAsset,
    motivo: state.motivoIngreso,
    descripcion: state.descripcionProblema,
    prioridad: state.prioridad,
    imagenes: state.imagenes,
    checklist: state.checklistInicial,
  }));
}

/**
 * Get selected client
 */
export function useSelectedClient() {
  return useCheckInStore((state) => state.selectedClient);
}

/**
 * Get selected asset
 */
export function useSelectedAsset() {
  return useCheckInStore((state) => state.selectedAsset);
}

/**
 * Get step validation status
 */
export function useCheckInStepValid() {
  return useCheckInStore((state) => state.stepValid);
}

/**
 * Get prioridad
 */
export function useCheckInPrioridad() {
  return useCheckInStore((state) => state.prioridad);
}

/**
 * Get imagenes
 */
export function useCheckInImagenes() {
  return useCheckInStore((state) => state.imagenes);
}

// ============================================
// Step Validation Helpers
// ============================================

/**
 * Step 1: Client selection
 * Required: selectedClient
 */
export function isStep1Valid(state: CheckInState): boolean {
  return state.selectedClient !== null;
}

/**
 * Step 2: Asset selection
 * Required: selectedAsset
 */
export function isStep2Valid(state: CheckInState): boolean {
  return state.selectedAsset !== null;
}

/**
 * Step 3: Problem description
 * Required: motivoIngreso (min 5 chars), descripcionProblema (min 20 char)
 */
export function isStep3Valid(state: CheckInState): boolean {
  return state.motivoIngreso.length >= 5 && state.descripcionProblema.length >= 20;
}

/**
 * Step 4: Priority and attachments
 * Required: prioridad (has default)
 * Optional: imagenes, checklist
 */
export function isStep4Valid(state: CheckInState): boolean {
  return state.prioridad !== undefined;
}

/**
 * Step 5: Review and confirm
 * Always valid if previous steps are valid
 */
export function isStep5Valid(state: CheckInState): boolean {
  return isStep1Valid(state) && isStep2Valid(state) && isStep3Valid(state) && isStep4Valid(state);
}

/**
 * Get validation status for current step
 */
export function useCurrentStepValid() {
  const state = useCheckInStore();
  const step = state.currentStep;
  
  switch (step) {
    case 1: return isStep1Valid(state);
    case 2: return isStep2Valid(state);
    case 3: return isStep3Valid(state);
    case 4: return isStep4Valid(state);
    case 5: return isStep5Valid(state);
    default: return false;
  }
}

/**
 * Get validation status for all steps
 */
export function useAllStepsValid() {
  const state = useCheckInStore();
  return isStep5Valid(state);
}