/**
 * Check-Out Wizard Store
 * Manages the multi-step check-out (delivery) process state
 * Based on MEGA_PLAN.md Section 6 - Check-out Workflow
 */

import { create } from 'zustand';
import type { OrdenServicio, MetodoPago, ChecklistItem } from '@/types';

interface CheckOutState {
  currentStep: number;
  order: OrdenServicio | null;
  
  // Step data
  checklistCalidad: ChecklistItem[];
  aprobadoCalidad: boolean;
  observacionesCalidad: string;
  metodoPago: MetodoPago;
  montoRecibido: number;
  entregadoA: string;
  
  // Satisfaction survey
  satisfaccionRating: number;
  satisfaccionComentario: string;
  
  // Actions
  setOrder: (order: OrdenServicio) => void;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  setChecklistCalidad: (checklist: ChecklistItem[]) => void;
  toggleChecklistItem: (itemId: string) => void;
  setAprobadoCalidad: (aprobado: boolean) => void;
  setObservacionesCalidad: (obs: string) => void;
  setMetodoPago: (metodo: MetodoPago) => void;
  setMontoRecibido: (monto: number) => void;
  setEntregadoA: (nombre: string) => void;
  setSatisfaccionRating: (rating: number) => void;
  setSatisfaccionComentario: (comentario: string) => void;
  completeDelivery: () => string | null; // Returns completed order ID
  reset: () => void;
}

const INITIAL_STATE = {
  currentStep: 1,
  order: null,
  checklistCalidad: [],
  aprobadoCalidad: false,
  observacionesCalidad: '',
  metodoPago: 'efectivo' as MetodoPago,
  montoRecibido: 0,
  entregadoA: '',
  satisfaccionRating: 0,
  satisfaccionComentario: '',
};

export const useCheckOutStore = create<CheckOutState>((set, get) => ({
  ...INITIAL_STATE,
  
  setOrder: (order) => set({ order }),
  
  setStep: (step) => set({ currentStep: step }),
  
  nextStep: () => set((state) => ({ 
    currentStep: Math.min(state.currentStep + 1, 5) 
  })),
  
  prevStep: () => set((state) => ({ 
    currentStep: Math.max(state.currentStep - 1, 1) 
  })),
  
  setChecklistCalidad: (checklist) => set({ checklistCalidad: checklist }),
  
  toggleChecklistItem: (itemId) => set((state) => ({
    checklistCalidad: state.checklistCalidad.map((item) =>
      item.id === itemId
        ? { ...item, checked: !item.checked }
        : item
    ),
  })),
  
  setAprobadoCalidad: (aprobado) => set({ aprobadoCalidad: aprobado }),
  
  setObservacionesCalidad: (obs) => set({ observacionesCalidad: obs }),
  
  setMetodoPago: (metodo) => set({ metodoPago: metodo }),
  
  setMontoRecibido: (monto) => set({ montoRecibido: monto }),
  
  setEntregadoA: (nombre) => set({ entregadoA: nombre }),
  
  setSatisfaccionRating: (rating) => set({ satisfaccionRating: rating }),
  
  setSatisfaccionComentario: (comentario) => set({ satisfaccionComentario: comentario }),
  
  completeDelivery: () => {
    const state = get();
    const orderId = state.order?.id || null;
    
    if (!orderId) return null;
    
    // This would normally update kanban-store to set estado: 'entregado'
    // For now, return the order ID for external handling
    const deliveryData = {
      orderId,
      checklistCalidad: state.checklistCalidad,
      aprobadoCalidad: state.aprobadoCalidad,
      observacionesCalidad: state.observacionesCalidad,
      metodoPago: state.metodoPago,
      montoRecibido: state.montoRecibido,
      entregadoA: state.entregadoA,
      satisfaccionRating: state.satisfaccionRating,
      satisfaccionComentario: state.satisfaccionComentario,
    };
    
    // Reset after completing
    set(INITIAL_STATE);
    
    return orderId;
  },
  
  reset: () => set(INITIAL_STATE),
}));

// ============================================
// Convenience Hooks
// ============================================

/**
 * Get current step
 */
export function useCheckOutStep() {
  return useCheckOutStore((state) => state.currentStep);
}

/**
 * Get order being processed
 */
export function useCheckOutOrder() {
  return useCheckOutStore((state) => state.order);
}

/**
 * Get all check-out data
 */
export function useCheckOutData() {
  return useCheckOutStore((state) => ({
    order: state.order,
    checklistCalidad: state.checklistCalidad,
    aprobadoCalidad: state.aprobadoCalidad,
    observacionesCalidad: state.observacionesCalidad,
    metodoPago: state.metodoPago,
    montoRecibido: state.montoRecibido,
    entregadoA: state.entregadoA,
    satisfaccionRating: state.satisfaccionRating,
    satisfaccionComentario: state.satisfaccionComentario,
  }));
}

/**
 * Get quality approval status
 */
export function useAprobadoCalidad() {
  return useCheckOutStore((state) => state.aprobadoCalidad);
}

/**
 * Get payment method
 */
export function useMetodoPago() {
  return useCheckOutStore((state) => state.metodoPago);
}

/**
 * Get satisfaction rating
 */
export function useSatisfaccionRating() {
  return useCheckOutStore((state) => state.satisfaccionRating);
}

/**
 * Get quality checklist
 */
export function useChecklistCalidad() {
  return useCheckOutStore((state) => state.checklistCalidad);
}

// ============================================
// Step Validation Helpers
// ============================================

/**
 * Step 1: Order loaded and quality checklist
 * Required: order loaded, all required checklist items checked
 */
export function isStep1Valid(state: CheckOutState): boolean {
  if (!state.order) return false;
  
  // All required checklist items must be checked
  const requiredItems = state.checklistCalidad.filter(item => item.requerido);
  return requiredItems.every(item => item.checked);
}

/**
 * Step 2: Quality approval
 * Required: aprobadoCalidad === true OR observacionesCalidad provided
 */
export function isStep2Valid(state: CheckOutState): boolean {
  return state.aprobadoCalidad === true || state.observacionesCalidad.length >= 10;
}

/**
 * Step 3: Payment info
 * Required: metodoPago, entregadoA (min 3 char)
 */
export function isStep3Valid(state: CheckOutState): boolean {
  return state.metodoPago !== undefined && state.entregadoA.length >= 3;
}

/**
 * Step 4: Satisfaction survey
 * Required: satisfaccionRating (1-5)
 */
export function isStep4Valid(state: CheckOutState): boolean {
  return state.satisfaccionRating >= 1 && state.satisfaccionRating <= 5;
}

/**
 * Step 5: Final review
 * Always valid if previous steps are valid
 */
export function isStep5Valid(state: CheckOutState): boolean {
  return isStep1Valid(state) && isStep2Valid(state) && isStep3Valid(state) && isStep4Valid(state);
}

/**
 * Get validation status for current step
 */
export function useCurrentCheckOutStepValid() {
  const state = useCheckOutStore();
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
export function useAllCheckOutStepsValid() {
  const state = useCheckOutStore();
  return isStep5Valid(state);
}

// ============================================
// Default Quality Checklist Generator
// ============================================

/**
 * Generate default quality checklist for check-out
 */
export function generateDefaultQualityChecklist(): ChecklistItem[] {
  return [
    {
      id: 'qc-001',
      item: 'Trabajo realizado según cotización',
      checked: false,
      requerido: true,
    },
    {
      id: 'qc-002',
      item: 'Repuestos instalados correctamente',
      checked: false,
      requerido: true,
    },
    {
      id: 'qc-003',
      item: 'No hay fugas de líquidos',
      checked: false,
      requerido: true,
    },
    {
      id: 'qc-004',
      item: 'Limpieza del activo completada',
      checked: false,
      requerido: false,
    },
    {
      id: 'qc-005',
      item: 'Documentación entregada al cliente',
      checked: false,
      requerido: true,
    },
    {
      id: 'qc-006',
      item: 'Garantía explicada al cliente',
      checked: false,
      requerido: false,
    },
  ];
}