/**
 * Mock Proveedores (Suppliers) Data
 * 10 suppliers for Peruvian auto market
 * Based on MEGA_PLAN.md Section 9 - Inventario
 */

import type { Proveedor } from '@/types';

/**
 * Supplier ID constants
 */
export const PROVEEDOR_IDS = {
  autoParts: 'prov-001',
  importMotor: 'prov-002',
  peruParts: 'prov-003',
  euroParts: 'prov-004',
  asiaImport: 'prov-005',
  universalParts: 'prov-006',
  techSupply: 'prov-007',
  motorPeru: 'prov-008',
  electricoPlus: 'prov-009',
  frenosPremium: 'prov-010',
};

/**
 * Helper to create supplier
 */
function createProveedor(
  id: string,
  nombre: string,
  contacto: string,
  telefono: string,
  email: string,
  direccion: string,
  productos: string[]
): Proveedor {
  return {
    id,
    nombre,
    contacto,
    telefono,
    email,
    direccion,
    productos,
    activo: true,
  };
}

export const mockProveedores: Proveedor[] = [
  // ============================================
  // Suppliers with Toyota/Honda focus
  // ============================================
  
  createProveedor(
    'prov-001',
    'AutoParts Peru S.A.C.',
    'Carlos Mendoza',
    '+51 987 654 321',
    'ventas@autopartsperu.pe',
    'Av. Industrial 1234, Callao',
    [
      'FIL-AIR-001', 'FIL-AIR-002', 'FIL-AIR-007',
      'FIL-ACE-001', 'FIL-ACE-002',
      'FIL-COM-001', 'FIL-COM-002',
      'FRE-PAS-001', 'FRE-PAS-002', 'FRE-PAS-007',
      'FRE-DIS-001', 'FRE-DIS-002',
      'FRE-CAB-001', 'FRE-CAB-002',
      'MOT-BOM-001', 'MOT-BOM-002',
      'MOT-TEN-001', 'MOT-TEN-002',
      'MOT-RAD-001', 'MOT-RAD-002',
      'MOT-EMB-001', 'MOT-EMB-002',
      'ELE-ALT-001', 'ELE-ALT-002',
      'ELE-ARR-001', 'ELE-ARR-002',
    ]
  ),
  
  createProveedor(
    'prov-002',
    'ImportMotor Peru E.I.R.L.',
    'Ana Rodriguez',
    '+51 975 432 109',
    'contacto@importmotor.pe',
    'Jr. Amazonas 567, Surquillo',
    [
      'FIL-AIR-003', 'FIL-AIR-004', 'FIL-AIR-012',
      'FIL-ACE-003', 'FIL-ACE-004',
      'FIL-COM-003', 'FIL-COM-004',
      'FRE-PAS-003', 'FRE-PAS-004', 'FRE-PAS-012',
      'FRE-DIS-003', 'FRE-DIS-004',
      'MOT-BOM-003',
      'MOT-TEN-003',
      'MOT-RAD-003',
      'MOT-EMB-003',
      'ELE-ALT-003',
      'ELE-ARR-003',
    ]
  ),
  
  // ============================================
  // Suppliers with Kia/Chevrolet focus
  // ============================================
  
  createProveedor(
    'prov-003',
    'PeruParts Distribuidor S.A.',
    'Roberto Sanchez',
    '+51 964 321 098',
    'ventas@peruparts.pe',
    'Av. Benavides 890, Miraflores',
    [
      'FIL-AIR-005', 'FIL-AIR-006',
      'FIL-ACE-005', 'FIL-ACE-006',
      'FIL-COM-005', 'FIL-COM-006',
      'FRE-PAS-005', 'FRE-PAS-006',
      'FRE-DIS-005', 'FRE-DIS-006',
      'MOT-BAN-001', 'MOT-BAN-002', 'MOT-BAN-003',
    ]
  ),
  
  // ============================================
  // Suppliers with European focus
  // ============================================
  
  createProveedor(
    'prov-004',
    'EuroParts Andina S.A.C.',
    'Maria Elena Torres',
    '+51 953 210 987',
    'info@europartsandina.pe',
    'Av. Javier Prado 567, San Isidro',
    [
      'FIL-AIR-008', 'FIL-AIR-009',
      'FIL-ACE-007', 'FIL-ACE-008',
      'FIL-COM-007',
      'FRE-PAS-008', 'FRE-PAS-009',
      'FRE-DIS-007', 'FRE-DIS-008',
    ]
  ),
  
  // ============================================
  // Suppliers with Japanese focus
  // ============================================
  
  createProveedor(
    'prov-005',
    'AsiaImport S.A.C.',
    'Luis Fernando Quispe',
    '+51 942 109 876',
    'ventas@asiaimport.pe',
    'Calle Los Pinos 234, La Molina',
    [
      'FIL-AIR-010', 'FIL-AIR-011',
      'FIL-ACE-009', 'FIL-ACE-010',
      'FRE-PAS-010', 'FRE-PAS-011',
    ]
  ),
  
  // ============================================
  // Universal/General parts supplier
  // ============================================
  
  createProveedor(
    'prov-006',
    'UniversalParts Peru S.A.',
    'Gladys Mamani',
    '+51 931 098 765',
    'contacto@universalparts.pe',
    'Av. Industrial Norte Km 10, Callao',
    [
      'FIL-COM-008',
      'FIL-ACE-009', 'FIL-ACE-010',
      'FRE-LIQ-001', 'FRE-LIQ-002',
      'FRE-ZAP-001',
      'MOT-ACE-001', 'MOT-ACE-002', 'MOT-ACE-003',
      'MOT-JUN-001', 'MOT-BUL-001',
      'ELE-BAT-001', 'ELE-BAT-002', 'ELE-BAT-003',
      'ELE-FAR-001', 'ELE-FAR-002',
      'ELE-SEN-001', 'ELE-SEN-002',
      'ELE-CAB-001', 'ELE-REL-001',
      'OTR-LIM-001', 'OTR-LIM-002',
      'OTR-ESC-001',
      'OTR-ANT-001',
      'OTR-TAP-001', 'OTR-TAP-002',
      'OTR-ESP-001', 'OTR-MAN-001',
      'OTR-GUA-001', 'OTR-ROL-001',
    ]
  ),
  
  // ============================================
  // Specialized suppliers
  // ============================================
  
  createProveedor(
    'prov-007',
    'TechSupply Peru E.I.R.L.',
    'Pedro Alberto Diaz',
    '+51 920 987 654',
    'tech@techsupply.pe',
    'Jr. Huancavelica 789, Surco',
    [
      'MOT-RAD-001', 'MOT-RAD-002', 'MOT-RAD-003',
      'ELE-SEN-001', 'ELE-SEN-002',
    ]
  ),
  
  createProveedor(
    'prov-008',
    'MotorPeru Distribuidora S.A.C.',
    'Isabel Cristina Lopez',
    '+51 919 876 543',
    'ventas@motorperu.pe',
    'Av. Brasil 678, Magdalena',
    [
      'MOT-BOM-001', 'MOT-BOM-002', 'MOT-BOM-003',
      'MOT-TEN-001', 'MOT-TEN-002', 'MOT-TEN-003',
      'MOT-EMB-001', 'MOT-EMB-002', 'MOT-EMB-003',
    ]
  ),
  
  createProveedor(
    'prov-009',
    'ElectricoPlus S.A.',
    'Diego Martin Quispe',
    '+51 918 765 432',
    'info@electricoplus.pe',
    'Av. Salaverry 234, San Miguel',
    [
      'ELE-BAT-001', 'ELE-BAT-002', 'ELE-BAT-003',
      'ELE-ALT-001', 'ELE-ALT-002', 'ELE-ALT-003',
      'ELE-ARR-001', 'ELE-ARR-002', 'ELE-ARR-003',
      'ELE-FAR-001', 'ELE-FAR-002',
      'ELE-CAB-001', 'ELE-REL-001',
    ]
  ),
  
  createProveedor(
    'prov-010',
    'FrenosPremium Peru S.A.C.',
    'Sofia Alejandra Rivera',
    '+51 917 654 321',
    'ventas@frenospremium.pe',
    'Av. Guardia Civil 890, Surquillo',
    [
      'FRE-PAS-001', 'FRE-PAS-002', 'FRE-PAS-003',
      'FRE-PAS-004', 'FRE-PAS-005', 'FRE-PAS-006',
      'FRE-DIS-001', 'FRE-DIS-002', 'FRE-DIS-003',
      'FRE-DIS-004', 'FRE-DIS-005', 'FRE-DIS-006',
      'FRE-LIQ-001', 'FRE-LIQ-002',
    ]
  ),
];

/**
 * Get supplier by ID
 */
export function getProveedorById(id: string): Proveedor | undefined {
  return mockProveedores.find(p => p.id === id);
}

/**
 * Search suppliers by name or contact
 */
export function searchProveedores(query: string): Proveedor[] {
  const q = query.toLowerCase();
  return mockProveedores.filter(p =>
    p.nombre.toLowerCase().includes(q) ||
    p.contacto.toLowerCase().includes(q)
  );
}

/**
 * Get suppliers that supply a specific part
 */
export function getProveedoresByProducto(codigo: string): Proveedor[] {
  return mockProveedores.filter(p => p.productos.includes(codigo));
}

/**
 * Supplier counts for stats
 */
export const proveedorCounts = {
  total: mockProveedores.length,
  active: mockProveedores.filter(p => p.activo).length,
  totalProductos: mockProveedores.reduce((sum, p) => sum + p.productos.length, 0),
};