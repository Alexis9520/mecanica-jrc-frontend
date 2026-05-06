/**
 * Mock Repuestos (Parts) Data
 * 100 parts distributed across categories
 * Based on MEGA_PLAN.md Section 9 - Inventario
 */

import type { Repuesto, CategoriaRepuesto } from '@/types';

/**
 * Part ID constants for cross-referencing
 */
export const REPUESTO_IDS: Record<string, string> = {
  // Filtros (30)
  filtro_01: 'rep-001',
  filtro_02: 'rep-002',
  // ... more IDs used internally
  
  // Frenos (25)
  freno_01: 'rep-031',
  
  // Motor (20)
  motor_01: 'rep-056',
  
  // Electrico (15)
  electrico_01: 'rep-076',
  
  // Otros (10)
  otros_01: 'rep-091',
};

/**
 * Helper to generate part
 */
function createRepuesto(
  id: string,
  codigo: string,
  nombre: string,
  categoria: CategoriaRepuesto,
  precioCompra: number,
  precioVenta: number,
  stockActual: number,
  stockMinimo: number,
  marca?: string,
  modelo?: string,
  proveedorId?: string,
  ubicacion?: string,
  descripcion?: string
): Repuesto {
  return {
    id,
    codigo,
    nombre,
    descripcion,
    categoria,
    marca,
    modelo,
    proveedorId,
    precioCompra,
    precioVenta,
    stockActual,
    stockMinimo,
    ubicacion,
    activo: true,
    fechaCreacion: new Date('2024-01-15'),
    fechaActualizacion: new Date('2026-04-20'),
  };
}

export const mockRepuestos: Repuesto[] = [
  // ============================================
  // FILTROS (30 parts)
  // ============================================
  
  // Filtros de aire (12)
  createRepuesto('rep-001', 'FIL-AIR-001', 'Filtro de Aire Toyota Corolla', 'filtros', 35, 55, 15, 5, 'Toyota', 'Corolla 2014-2020', 'prov-001', 'A1-01', 'Filtro de aire para Toyota Corolla modelos 2014-2020'),
  createRepuesto('rep-002', 'FIL-AIR-002', 'Filtro de Aire Honda Civic', 'filtros', 38, 58, 12, 5, 'Honda', 'Civic 2016-2021', 'prov-001', 'A1-02'),
  createRepuesto('rep-003', 'FIL-AIR-003', 'Filtro de Aire Nissan Sentra', 'filtros', 32, 50, 18, 6, 'Nissan', 'Sentra 2015-2020', 'prov-002', 'A1-03'),
  createRepuesto('rep-004', 'FIL-AIR-004', 'Filtro de Aire Ford Focus', 'filtros', 40, 62, 8, 5, 'Ford', 'Focus 2012-2018', 'prov-002', 'A1-04'),
  createRepuesto('rep-005', 'FIL-AIR-005', 'Filtro de Aire Chevrolet Cruze', 'filtros', 36, 54, 20, 8, 'Chevrolet', 'Cruze 2010-2016', 'prov-003', 'A1-05'),
  createRepuesto('rep-006', 'FIL-AIR-006', 'Filtro de Aire Kia Rio', 'filtros', 28, 45, 25, 10, 'Kia', 'Rio 2015-2020', 'prov-003', 'A1-06'),
  createRepuesto('rep-007', 'FIL-AIR-007', 'Filtro de Aire Hyundai Accent', 'filtros', 30, 48, 14, 5, 'Hyundai', 'Accent 2014-2019', 'prov-001', 'A1-07'),
  createRepuesto('rep-008', 'FIL-AIR-008', 'Filtro de Aire Volkswagen Golf', 'filtros', 42, 65, 10, 4, 'Volkswagen', 'Golf 2015-2020', 'prov-004', 'A1-08'),
  createRepuesto('rep-009', 'FIL-AIR-009', 'Filtro de Aire Mazda 3', 'filtros', 34, 52, 16, 6, 'Mazda', '3 2014-2020', 'prov-004', 'A1-09'),
  createRepuesto('rep-010', 'FIL-AIR-010', 'Filtro de Aire Suzuki Swift', 'filtros', 26, 42, 22, 8, 'Suzuki', 'Swift 2015-2020', 'prov-005', 'A1-10'),
  createRepuesto('rep-011', 'FIL-AIR-011', 'Filtro de Aire Mitsubishi Mirage', 'filtros', 24, 40, 3, 8, 'Mitsubishi', 'Mirage 2016-2020', 'prov-005', 'A1-11', 'Stock bajo - reorder needed'),
  createRepuesto('rep-012', 'FIL-AIR-012', 'Filtro de Aire Renault Logan', 'filtros', 28, 44, 28, 10, 'Renault', 'Logan 2015-2020', 'prov-002', 'A1-12'),
  
  // Filtros de aceite (10)
  createRepuesto('rep-013', 'FIL-ACE-001', 'Filtro de Aceite Toyota', 'filtros', 18, 28, 30, 10, 'Toyota', 'Universal', 'prov-001', 'A2-01'),
  createRepuesto('rep-014', 'FIL-ACE-002', 'Filtro de Aceite Honda', 'filtros', 20, 32, 25, 8, 'Honda', 'Universal', 'prov-001', 'A2-02'),
  createRepuesto('rep-015', 'FIL-ACE-003', 'Filtro de Aceite Nissan', 'filtros', 16, 26, 35, 12, 'Nissan', 'Universal', 'prov-002', 'A2-03'),
  createRepuesto('rep-016', 'FIL-ACE-004', 'Filtro de Aceite Ford', 'filtros', 22, 35, 20, 8, 'Ford', 'Universal', 'prov-002', 'A2-04'),
  createRepuesto('rep-017', 'FIL-ACE-005', 'Filtro de Aceite Chevrolet', 'filtros', 18, 30, 40, 15, 'Chevrolet', 'Universal', 'prov-003', 'A2-05'),
  createRepuesto('rep-018', 'FIL-ACE-006', 'Filtro de Aceite Kia/Hyundai', 'filtros', 15, 25, 45, 15, 'Kia', 'Universal', 'prov-003', 'A2-06'),
  createRepuesto('rep-019', 'FIL-ACE-007', 'Filtro de Aceite Volkswagen', 'filtros', 24, 38, 18, 6, 'Volkswagen', 'Universal', 'prov-004', 'A2-07'),
  createRepuesto('rep-020', 'FIL-ACE-008', 'Filtro de Aceite Mazda', 'filtros', 17, 28, 32, 10, 'Mazda', 'Universal', 'prov-004', 'A2-08'),
  createRepuesto('rep-021', 'FIL-ACE-009', 'Filtro de Aceite Suzuki', 'filtros', 14, 24, 50, 20, 'Suzuki', 'Universal', 'prov-005', 'A2-09'),
  createRepuesto('rep-022', 'FIL-ACE-010', 'Filtro de Aceite Mitsubishi', 'filtros', 15, 25, 2, 10, 'Mitsubishi', 'Universal', 'prov-005', 'A2-10', 'Stock crítico'),
  
  // Filtros de combustible (8)
  createRepuesto('rep-023', 'FIL-COM-001', 'Filtro de Combustible Toyota', 'filtros', 45, 70, 12, 5, 'Toyota', 'Corolla/Camry', 'prov-001', 'A3-01'),
  createRepuesto('rep-024', 'FIL-COM-002', 'Filtro de Combustible Honda', 'filtros', 48, 75, 10, 4, 'Honda', 'Civic/CR-V', 'prov-001', 'A3-02'),
  createRepuesto('rep-025', 'FIL-COM-003', 'Filtro de Combustible Nissan', 'filtros', 42, 68, 14, 5, 'Nissan', 'Sentra/Tiida', 'prov-002', 'A3-03'),
  createRepuesto('rep-026', 'FIL-COM-004', 'Filtro de Combustible Ford', 'filtros', 50, 80, 8, 4, 'Ford', 'Focus/Fiesta', 'prov-002', 'A3-04'),
  createRepuesto('rep-027', 'FIL-COM-005', 'Filtro de Combustible Chevrolet', 'filtros', 46, 72, 16, 6, 'Chevrolet', 'Cruze/Aveo', 'prov-003', 'A3-05'),
  createRepuesto('rep-028', 'FIL-COM-006', 'Filtro de Combustible Kia', 'filtros', 40, 65, 5, 8, 'Kia', 'Rio/Sportage', 'prov-003', 'A3-06', 'Stock bajo'),
  createRepuesto('rep-029', 'FIL-COM-007', 'Filtro de Combustible Volkswagen', 'filtros', 52, 85, 12, 4, 'Volkswagen', 'Golf/Polo', 'prov-004', 'A3-07'),
  createRepuesto('rep-030', 'FIL-COM-008', 'Filtro de Combustible Universal', 'filtros', 35, 55, 20, 8, 'Universal', 'Universal', 'prov-006', 'A3-08'),
  
  // ============================================
  // FRENOS (25 parts)
  // ============================================
  
  // Pastillas de freno (12)
  createRepuesto('rep-031', 'FRE-PAS-001', 'Pastillas de Freno Toyota Corolla', 'frenos', 85, 130, 20, 8, 'Bosch', 'Toyota Corolla', 'prov-001', 'F1-01', 'Pastillas de freno cerámicas Bosch'),
  createRepuesto('rep-032', 'FRE-PAS-002', 'Pastillas de Freno Honda Civic', 'frenos', 90, 140, 18, 6, 'Bosch', 'Honda Civic', 'prov-001', 'F1-02'),
  createRepuesto('rep-033', 'FRE-PAS-003', 'Pastillas de Freno Nissan Sentra', 'frenos', 80, 125, 22, 8, 'Bosch', 'Nissan Sentra', 'prov-002', 'F1-03'),
  createRepuesto('rep-034', 'FRE-PAS-004', 'Pastillas de Freno Ford Focus', 'frenos', 95, 150, 15, 5, 'Bosch', 'Ford Focus', 'prov-002', 'F1-04'),
  createRepuesto('rep-035', 'FRE-PAS-005', 'Pastillas de Freno Chevrolet Cruze', 'frenos', 82, 128, 25, 10, 'Bosch', 'Chevrolet Cruze', 'prov-003', 'F1-05'),
  createRepuesto('rep-036', 'FRE-PAS-006', 'Pastillas de Freno Kia Rio', 'frenos', 75, 120, 28, 12, 'Bosch', 'Kia Rio', 'prov-003', 'F1-06'),
  createRepuesto('rep-037', 'FRE-PAS-007', 'Pastillas de Freno Hyundai Accent', 'frenos', 78, 125, 20, 8, 'Bosch', 'Hyundai Accent', 'prov-001', 'F1-07'),
  createRepuesto('rep-038', 'FRE-PAS-008', 'Pastillas de Freno Volkswagen Golf', 'frenos', 100, 160, 12, 4, 'Bosch', 'Volkswagen Golf', 'prov-004', 'F1-08'),
  createRepuesto('rep-039', 'FRE-PAS-009', 'Pastillas de Freno Mazda 3', 'frenos', 85, 135, 18, 6, 'Bosch', 'Mazda 3', 'prov-004', 'F1-09'),
  createRepuesto('rep-040', 'FRE-PAS-010', 'Pastillas de Freno Suzuki Swift', 'frenos', 70, 110, 30, 12, 'Bosch', 'Suzuki Swift', 'prov-005', 'F1-10'),
  createRepuesto('rep-041', 'FRE-PAS-011', 'Pastillas de Freno Mitsubishi', 'frenos', 72, 115, 1, 8, 'Bosch', 'Mitsubishi', 'prov-005', 'F1-11', 'STOCK OUT'),
  createRepuesto('rep-042', 'FRE-PAS-012', 'Pastillas de Freno Renault', 'frenos', 75, 118, 24, 10, 'Bosch', 'Renault', 'prov-002', 'F1-12'),
  
  // Discos de freno (8)
  createRepuesto('rep-043', 'FRE-DIS-001', 'Disco de Freno Toyota Corolla', 'frenos', 120, 180, 10, 4, 'Brembo', 'Toyota Corolla', 'prov-001', 'F2-01', 'Disco de freno Brembo premium'),
  createRepuesto('rep-044', 'FRE-DIS-002', 'Disco de Freno Honda Civic', 'frenos', 130, 195, 8, 3, 'Brembo', 'Honda Civic', 'prov-001', 'F2-02'),
  createRepuesto('rep-045', 'FRE-DIS-003', 'Disco de Freno Nissan Sentra', 'frenos', 115, 175, 12, 5, 'Brembo', 'Nissan Sentra', 'prov-002', 'F2-03'),
  createRepuesto('rep-046', 'FRE-DIS-004', 'Disco de Freno Ford Focus', 'frenos', 140, 210, 6, 3, 'Brembo', 'Ford Focus', 'prov-002', 'F2-04'),
  createRepuesto('rep-047', 'FRE-DIS-005', 'Disco de Freno Chevrolet Cruze', 'frenos', 125, 190, 15, 6, 'Brembo', 'Chevrolet Cruze', 'prov-003', 'F2-05'),
  createRepuesto('rep-048', 'FRE-DIS-006', 'Disco de Freno Kia Rio', 'frenos', 110, 165, 18, 8, 'Brembo', 'Kia Rio', 'prov-003', 'F2-06'),
  createRepuesto('rep-049', 'FRE-DIS-007', 'Disco de Freno Volkswagen Golf', 'frenos', 150, 225, 10, 4, 'Brembo', 'Volkswagen Golf', 'prov-004', 'F2-07'),
  createRepuesto('rep-050', 'FRE-DIS-008', 'Disco de Freno Mazda 3', 'frenos', 125, 188, 14, 5, 'Brembo', 'Mazda 3', 'prov-004', 'F2-08'),
  
  // Liquido de frenos y cables (5)
  createRepuesto('rep-051', 'FRE-LIQ-001', 'Liquido de Frenos DOT 4', 'frenos', 25, 40, 50, 20, 'Bosch', 'Universal', 'prov-006', 'F3-01', 'Liquido de frenos DOT 4 Bosch 500ml'),
  createRepuesto('rep-052', 'FRE-LIQ-002', 'Liquido de Frenos DOT 3', 'frenos', 20, 35, 60, 25, 'Bosch', 'Universal', 'prov-006', 'F3-02'),
  createRepuesto('rep-053', 'FRE-CAB-001', 'Cable de Freno Toyota', 'frenos', 45, 70, 8, 3, 'Toyota', 'Universal', 'prov-001', 'F3-03'),
  createRepuesto('rep-054', 'FRE-CAB-002', 'Cable de Freno Honda', 'frenos', 48, 75, 6, 3, 'Honda', 'Universal', 'prov-001', 'F3-04'),
  createRepuesto('rep-055', 'FRE-ZAP-001', 'Zapata de Freno Universal', 'frenos', 55, 85, 40, 15, 'Universal', 'Universal', 'prov-006', 'F3-05'),
  
  // ============================================
  // MOTOR (20 parts)
  // ============================================
  
  createRepuesto('rep-056', 'MOT-BOM-001', 'Bomba de Agua Toyota', 'motor', 180, 280, 8, 3, 'Toyota', 'Corolla/Camry', 'prov-001', 'M1-01', 'Bomba de agua original Toyota'),
  createRepuesto('rep-057', 'MOT-BOM-002', 'Bomba de Agua Honda', 'motor', 190, 300, 6, 2, 'Honda', 'Civic/CR-V', 'prov-001', 'M1-02'),
  createRepuesto('rep-058', 'MOT-BOM-003', 'Bomba de Agua Nissan', 'motor', 175, 270, 10, 4, 'Nissan', 'Sentra/Tiida', 'prov-002', 'M1-03'),
  createRepuesto('rep-059', 'MOT-TEN-001', 'Tensor de Banda Toyota', 'motor', 65, 100, 12, 5, 'Toyota', 'Universal', 'prov-001', 'M2-01'),
  createRepuesto('rep-060', 'MOT-TEN-002', 'Tensor de Banda Honda', 'motor', 70, 110, 10, 4, 'Honda', 'Universal', 'prov-001', 'M2-02'),
  createRepuesto('rep-061', 'MOT-TEN-003', 'Tensor de Banda Nissan', 'motor', 60, 95, 15, 6, 'Nissan', 'Universal', 'prov-002', 'M2-03'),
  createRepuesto('rep-062', 'MOT-BAN-001', 'Banda de Distribución Toyota', 'motor', 85, 135, 18, 6, 'Gates', 'Toyota', 'prov-003', 'M3-01'),
  createRepuesto('rep-063', 'MOT-BAN-002', 'Banda de Distribución Honda', 'motor', 90, 145, 16, 5, 'Gates', 'Honda', 'prov-003', 'M3-02'),
  createRepuesto('rep-064', 'MOT-BAN-003', 'Banda de Distribución Nissan', 'motor', 80, 130, 20, 8, 'Gates', 'Nissan', 'prov-003', 'M3-03'),
  createRepuesto('rep-065', 'MOT-RAD-001', 'Radiador Toyota Corolla', 'motor', 250, 380, 4, 2, 'Toyota', 'Corolla', 'prov-001', 'M4-01'),
  createRepuesto('rep-066', 'MOT-RAD-002', 'Radiador Honda Civic', 'motor', 280, 420, 3, 2, 'Honda', 'Civic', 'prov-001', 'M4-02', 'Stock bajo'),
  createRepuesto('rep-067', 'MOT-RAD-003', 'Radiador Nissan Sentra', 'motor', 240, 370, 5, 2, 'Nissan', 'Sentra', 'prov-002', 'M4-03'),
  createRepuesto('rep-068', 'MOT-EMB-001', 'Embrague Toyota', 'motor', 320, 480, 6, 2, 'Toyota', 'Universal', 'prov-001', 'M5-01'),
  createRepuesto('rep-069', 'MOT-EMB-002', 'Embrague Honda', 'motor', 350, 520, 4, 2, 'Honda', 'Universal', 'prov-001', 'M5-02'),
  createRepuesto('rep-070', 'MOT-EMB-003', 'Embrague Nissan', 'motor', 300, 460, 8, 3, 'Nissan', 'Universal', 'prov-002', 'M5-03'),
  createRepuesto('rep-071', 'MOT-ACE-001', 'Aceite Motor 5W30', 'motor', 45, 70, 100, 30, 'Mobil', 'Universal', 'prov-006', 'M6-01', 'Aceite Mobil 5W30 4L'),
  createRepuesto('rep-072', 'MOT-ACE-002', 'Aceite Motor 10W40', 'motor', 38, 60, 120, 40, 'Castrol', 'Universal', 'prov-006', 'M6-02'),
  createRepuesto('rep-073', 'MOT-ACE-003', 'Aceite Motor 5W40', 'motor', 50, 75, 80, 25, 'Shell', 'Universal', 'prov-006', 'M6-03'),
  createRepuesto('rep-074', 'MOT-JUN-001', 'Juntas Motor Universales', 'motor', 25, 40, 60, 20, 'Universal', 'Universal', 'prov-006', 'M7-01'),
  createRepuesto('rep-075', 'MOT-BUL-001', 'Bulbo de Temperatura', 'motor', 30, 50, 40, 15, 'Universal', 'Universal', 'prov-006', 'M7-02'),
  
  // ============================================
  // ELECTRICO (15 parts)
  // ============================================
  
  createRepuesto('rep-076', 'ELE-BAT-001', 'Bateria 12V 45Ah', 'electrico', 180, 280, 15, 5, 'Bosch', 'Universal', 'prov-006', 'E1-01', 'Bateria Bosch S4 45Ah'),
  createRepuesto('rep-077', 'ELE-BAT-002', 'Bateria 12V 60Ah', 'electrico', 220, 340, 12, 4, 'Bosch', 'Universal', 'prov-006', 'E1-02'),
  createRepuesto('rep-078', 'ELE-BAT-003', 'Bateria 12V 75Ah', 'electrico', 280, 420, 8, 3, 'Bosch', 'Universal', 'prov-006', 'E1-03'),
  createRepuesto('rep-079', 'ELE-ALT-001', 'Alternador Toyota', 'electrico', 350, 520, 4, 2, 'Toyota', 'Universal', 'prov-001', 'E2-01'),
  createRepuesto('rep-080', 'ELE-ALT-002', 'Alternador Honda', 'electrico', 380, 560, 3, 2, 'Honda', 'Universal', 'prov-001', 'E2-02', 'Stock bajo'),
  createRepuesto('rep-081', 'ELE-ALT-003', 'Alternador Nissan', 'electrico', 330, 500, 5, 2, 'Nissan', 'Universal', 'prov-002', 'E2-03'),
  createRepuesto('rep-082', 'ELE-ARR-001', 'Motor de Arranque Toyota', 'electrico', 280, 420, 6, 2, 'Toyota', 'Universal', 'prov-001', 'E3-01'),
  createRepuesto('rep-083', 'ELE-ARR-002', 'Motor de Arranque Honda', 'electrico', 300, 450, 5, 2, 'Honda', 'Universal', 'prov-001', 'E3-02'),
  createRepuesto('rep-084', 'ELE-ARR-003', 'Motor de Arranque Nissan', 'electrico', 260, 400, 7, 3, 'Nissan', 'Universal', 'prov-002', 'E3-03'),
  createRepuesto('rep-085', 'ELE-FAR-001', 'Faros LED Universal', 'electrico', 120, 180, 20, 8, 'Philips', 'Universal', 'prov-006', 'E4-01'),
  createRepuesto('rep-086', 'ELE-FAR-002', 'Faros Halogenos H4', 'electrico', 35, 55, 50, 20, 'Philips', 'Universal', 'prov-006', 'E4-02'),
  createRepuesto('rep-087', 'ELE-SEN-001', 'Sensor de Oxigeno Universal', 'electrico', 150, 230, 10, 4, 'Bosch', 'Universal', 'prov-006', 'E5-01'),
  createRepuesto('rep-088', 'ELE-SEN-002', 'Sensor MAF Universal', 'electrico', 180, 270, 8, 3, 'Bosch', 'Universal', 'prov-006', 'E5-02'),
  createRepuesto('rep-089', 'ELE-CAB-001', 'Cable de Bateria', 'electrico', 25, 40, 30, 10, 'Universal', 'Universal', 'prov-006', 'E6-01'),
  createRepuesto('rep-090', 'ELE-REL-001', 'Relay Universal 12V', 'electrico', 15, 25, 100, 30, 'Universal', 'Universal', 'prov-006', 'E6-02'),
  
  // ============================================
  // OTROS (10 parts)
  // ============================================
  
  createRepuesto('rep-091', 'OTR-LIM-001', 'Limpiaparabrisas Universal', 'otros', 28, 45, 40, 15, 'Bosch', 'Universal', 'prov-006', 'O1-01', 'Limpiaparabrisas Bosch Aerotwin'),
  createRepuesto('rep-092', 'OTR-LIM-002', 'Limpiaparabrisas Trasero', 'otros', 20, 32, 35, 12, 'Bosch', 'Universal', 'prov-006', 'O1-02'),
  createRepuesto('rep-093', 'OTR-ESC-001', 'Escobillas Universal', 'otros', 15, 25, 80, 25, 'Universal', 'Universal', 'prov-006', 'O2-01'),
  createRepuesto('rep-094', 'OTR-ANT-001', 'Antena de Radio', 'otros', 35, 55, 25, 10, 'Universal', 'Universal', 'prov-006', 'O2-02'),
  createRepuesto('rep-095', 'OTR-TAP-001', 'Tapa de Radiador', 'otros', 18, 30, 50, 15, 'Universal', 'Universal', 'prov-006', 'O3-01'),
  createRepuesto('rep-096', 'OTR-TAP-002', 'Tapa de Gasolina', 'otros', 22, 35, 40, 12, 'Universal', 'Universal', 'prov-006', 'O3-02'),
  createRepuesto('rep-097', 'OTR-ESP-001', 'Espejo Retrovisor', 'otros', 45, 70, 30, 10, 'Universal', 'Universal', 'prov-006', 'O4-01'),
  createRepuesto('rep-098', 'OTR-MAN-001', 'Manija de Puerta', 'otros', 38, 60, 25, 8, 'Universal', 'Universal', 'prov-006', 'O4-02'),
  createRepuesto('rep-099', 'OTR-GUA-001', 'Guardapolvo Universal', 'otros', 20, 32, 60, 20, 'Universal', 'Universal', 'prov-006', 'O5-01'),
  createRepuesto('rep-100', 'OTR-ROL-001', 'Rodamiento Universal', 'otros', 55, 85, 45, 15, 'SKF', 'Universal', 'prov-006', 'O5-02'),
];

/**
 * Get repuesto by ID
 */
export function getRepuestoById(id: string): Repuesto | undefined {
  return mockRepuestos.find(r => r.id === id);
}

/**
 * Get repuesto by codigo
 */
export function getRepuestoByCodigo(codigo: string): Repuesto | undefined {
  return mockRepuestos.find(r => r.codigo === codigo);
}

/**
 * Get repuestos by category
 */
export function getRepuestosByCategoria(categoria: CategoriaRepuesto): Repuesto[] {
  return mockRepuestos.filter(r => r.categoria === categoria);
}

/**
 * Get low stock parts
 */
export function getLowStockRepuestos(): Repuesto[] {
  return mockRepuestos.filter(r => r.stockActual < r.stockMinimo);
}

/**
 * Get parts by supplier
 */
export function getRepuestosByProveedor(proveedorId: string): Repuesto[] {
  return mockRepuestos.filter(r => r.proveedorId === proveedorId);
}

/**
 * Category counts for stats
 */
export const repuestoCategoriaCounts: Record<CategoriaRepuesto, number> = {
  filtros: mockRepuestos.filter(r => r.categoria === 'filtros').length,
  frenos: mockRepuestos.filter(r => r.categoria === 'frenos').length,
  motor: mockRepuestos.filter(r => r.categoria === 'motor').length,
  electrico: mockRepuestos.filter(r => r.categoria === 'electrico').length,
  suspension: mockRepuestos.filter(r => r.categoria === 'suspension').length,
  accesorios: mockRepuestos.filter(r => r.categoria === 'accesorios').length,
  otros: mockRepuestos.filter(r => r.categoria === 'otros').length,
};

/**
 * Total inventory value
 */
export function getTotalInventoryValue(): number {
  return mockRepuestos.reduce((total, r) => total + (r.precioVenta * r.stockActual), 0);
}

/**
 * Low stock count
 */
export const lowStockCount = mockRepuestos.filter(r => r.stockActual < r.stockMinimo).length;