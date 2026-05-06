/**
 * ID and Number Generators
 * Utilities for generating unique IDs and sequential numbers
 */

import { formatOrderNumber } from './formatters';

// ============================================
// ID Generation
// ============================================

/**
 * Generate a unique ID
 * Uses timestamp + random string for uniqueness
 */
export function generateId(prefix?: string): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 9);
  const id = `${timestamp}-${random}`;
  return prefix ? `${prefix}-${id}` : id;
}

/**
 * Generate user ID
 */
export function generateUserId(): string {
  return generateId('usr');
}

/**
 * Generate client ID
 */
export function generateClientId(): string {
  return generateId('cli');
}

/**
 * Generate asset ID
 */
export function generateAssetId(): string {
  return generateId('act');
}

/**
 * Generate order ID
 */
export function generateOrderId(): string {
  return generateId('ord');
}

/**
 * Generate quotation ID
 */
export function generateCotizacionId(): string {
  return generateId('cot');
}

/**
 * Generate invoice ID
 */
export function generateFacturaId(): string {
  return generateId('fac');
}

/**
 * Generate repuesto (part) ID
 */
export function generateRepuestoId(): string {
  return generateId('rep');
}

/**
 * Generate checklist item ID
 */
export function generateChecklistItemId(): string {
  return generateId('chk');
}

/**
 * Generate history entry ID
 */
export function generateHistorialId(): string {
  return generateId('his');
}

/**
 * Generate payment ID
 */
export function generatePagoId(): string {
  return generateId('pag');
}

/**
 * Generate notification ID
 */
export function generateNotificacionId(): string {
  return generateId('not');
}

// ============================================
// Order Number Generation
// ============================================

/**
 * Order Number Counter
 * In-memory counter for generating sequential order numbers
 * In production, this would be database-backed
 */
let orderCounter: Record<number, number> = {};

/**
 * Get current year
 */
function getCurrentYear(): number {
  return new Date().getFullYear();
}

/**
 * Initialize order counter for a year
 */
export function initOrderCounter(year: number, startValue: number = 0): void {
  orderCounter[year] = startValue;
}

/**
 * Get next order number
 * Sequential per year: ORD-YYYY-NNNN
 */
export function generateNextOrderNumber(): string {
  const year = getCurrentYear();
  
  // Initialize if not exists
  if (!orderCounter[year]) {
    orderCounter[year] = 0;
  }
  
  // Increment and format
  orderCounter[year] += 1;
  return formatOrderNumber(orderCounter[year], year);
}

/**
 * Get current order counter value for year
 */
export function getOrderCounter(year: number): number {
  return orderCounter[year] || 0;
}

/**
 * Reset order counter (for testing)
 */
export function resetOrderCounter(): void {
  orderCounter = {};
}

// ============================================
// Document Number Generation
// ============================================

/**
 * Generate quotation number
 * Format: COT-YYYY-NNNN
 */
export function generateCotizacionNumber(sequence: number, year: number = getCurrentYear()): string {
  return `COT-${year}-${String(sequence).padStart(4, '0')}`;
}

/**
 * Generate invoice number
 * Format: FAC-YYYY-NNNN
 */
export function generateFacturaNumber(sequence: number, year: number = getCurrentYear()): string {
  return `FAC-${year}-${String(sequence).padStart(4, '0')}`;
}

// ============================================
// Code Generation
// ============================================

/**
 * Generate part/sku code
 * Format: XXX-NNNN (3 letter category + 4 digit number)
 */
export function generatePartCode(category: string, sequence: number): string {
  const categoryCode = category.toUpperCase().slice(0, 3);
  return `${categoryCode}-${String(sequence).padStart(4, '0')}`;
}

// ============================================
// Timestamp Generation
// ============================================

/**
 * Get current timestamp as ISO string
 */
export function getCurrentTimestamp(): string {
  return new Date().toISOString();
}

/**
 * Get current Date object
 */
export function getCurrentDate(): Date {
  return new Date();
}

/**
 * Generate expiry date for quotation
 * Default: 7 days from now
 */
export function generateCotizacionExpiryDate(daysFromNow: number = 7): Date {
  const expiry = new Date();
  expiry.setDate(expiry.getDate() + daysFromNow);
  return expiry;
}

// ============================================
// Mock Data Helpers
// ============================================

/**
 * Generate random Peruvian phone number
 */
export function generateRandomPhone(): string {
  const prefix = '9';
  const rest = Array.from({ length: 8 }, () => Math.floor(Math.random() * 10)).join('');
  return `${prefix}${rest}`;
}

/**
 * Generate random DNI (8 digits)
 */
export function generateRandomDNI(): string {
  return Array.from({ length: 8 }, () => Math.floor(Math.random() * 10)).join('');
}

/**
 * Generate random RUC (11 digits, starts with 10 or 20)
 */
export function generateRandomRUC(): string {
  const prefix = Math.random() > 0.5 ? '10' : '20';
  const rest = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10)).join('');
  return `${prefix}${rest}`;
}

/**
 * Generate random year for vehicles (2000-2024)
 */
export function generateRandomVehicleYear(): number {
  return Math.floor(Math.random() * (2024 - 2000 + 1)) + 2000;
}

/**
 * Generate random plate number (Peruvian format: ABC-123 or ABC-12D)
 */
export function generateRandomPlate(): string {
  const letters = Array.from({ length: 3 }, () => 
    String.fromCharCode(65 + Math.floor(Math.random() * 26))
  ).join('');
  
  const useNewFormat = Math.random() > 0.5;
  if (useNewFormat) {
    const digits = Array.from({ length: 2 }, () => Math.floor(Math.random() * 10)).join('');
    const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    return `${letters}-${digits}${letter}`;
  } else {
    const digits = Array.from({ length: 3 }, () => Math.floor(Math.random() * 10)).join('');
    return `${letters}-${digits}`;
  }
}

// ============================================
// Seed Data Initialization
// ============================================

/**
 * Initialize all counters for mock data seeding
 */
export function initializeMockGenerators(): void {
  const currentYear = getCurrentYear();
  initOrderCounter(currentYear, MOCK_START_VALUES.orderSequence);
}

/**
 * Mock start values for seeding
 */
const MOCK_START_VALUES = {
  orderSequence: 0,
  clientSequence: 0,
  assetSequence: 0,
};