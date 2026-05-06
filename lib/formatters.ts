/**
 * Formatter Utilities
 * Locale-aware formatting for dates, currency, phone numbers, etc.
 * Uses Peruvian locale (es-PE) as default
 */

import { format, formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

// ============================================
// Order Number Formatting
// ============================================

/**
 * Format order number with ORD-YYYY-NNNN pattern
 * @param num - Sequential number
 * @param year - Year (defaults to current year)
 */
export function formatOrderNumber(num: number, year: number = new Date().getFullYear()): string {
  return `ORD-${year}-${String(num).padStart(4, '0')}`;
}

/**
 * Parse order number to extract components
 */
export function parseOrderNumber(numero: string): { year: number; sequence: number } | null {
  const match = numero.match(/^ORD-(\d{4})-(\d{4)$/);
  if (!match) return null;
  return {
    year: parseInt(match[1], 10),
    sequence: parseInt(match[2], 10),
  };
}

// ============================================
// Currency Formatting
// ============================================

/**
 * Format currency in Peruvian Soles (PEN)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format number with thousands separator
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('es-PE').format(num);
}

/**
 * Format percentage
 */
export function formatPercentage(value: number): string {
  return new Intl.NumberFormat('es-PE', {
    style: 'percent',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value / 100);
}

// ============================================
// Date Formatting
// ============================================

/**
 * Format date in Peruvian format (DD/MM/YYYY)
 */
export function formatDate(date: Date | string): string {
  const d = date instanceof Date ? date : new Date(date);
  return new Intl.DateTimeFormat('es-PE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(d);
}

/**
 * Format date with long format (DD de MMM de YYYY)
 */
export function formatDateLong(date: Date | string): string {
  const d = date instanceof Date ? date : new Date(date);
  return format(d, "d 'de' MMMM 'de' yyyy", { locale: es });
}

/**
 * Format time (HH:MM)
 */
export function formatTime(date: Date | string): string {
  const d = date instanceof Date ? date : new Date(date);
  return new Intl.DateTimeFormat('es-PE', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}

/**
 * Format date and time together
 */
export function formatDateTime(date: Date | string): string {
  const d = date instanceof Date ? date : new Date(date);
  return `${formatDate(d)} ${formatTime(d)}`;
}

/**
 * Format relative time (e.g., "hace 2 horas")
 */
export function formatTimeAgo(date: Date | string): string {
  const d = date instanceof Date ? date : new Date(date);
  return formatDistanceToNow(d, { addSuffix: true, locale: es });
}

/**
 * Format date for input fields (YYYY-MM-DD)
 */
export function formatDateInput(date: Date | string): string {
  const d = date instanceof Date ? date : new Date(date);
  return format(d, 'yyyy-MM-dd');
}

/**
 * Format duration in minutes to readable format
 */
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (mins === 0) {
    return `${hours} h`;
  }
  return `${hours} h ${mins} min`;
}

/**
 * Format KPI time for dashboard display (hours + minutes)
 * Used for average repair time metrics
 */
export function formatKPITime(minutes: number): string {
  if (minutes <= 0) return '0 min';
  
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours === 0) {
    return `${mins} min`;
  }
  if (mins === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${mins}m`;
}

/**
 * Format days ago
 */
export function formatDaysAgo(date: Date | string): string {
  const d = date instanceof Date ? date : new Date(date);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) return 'Hoy';
  if (diffDays === 1) return 'Ayer';
  if (diffDays < 7) return `${diffDays} días`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} semanas`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} meses`;
  return `${Math.floor(diffDays / 365)} años`;
}

// ============================================
// Phone Formatting
// ============================================

/**
 * Format Peruvian phone number
 * Mobile: 9 digits, starts with 9 -> +51 9XX XXX XXX
 * Landline: 7 digits -> +51 XXX XXXX
 */
export function formatPhone(phone: string): string {
  // Remove any non-digit characters
  const digits = phone.replace(/\D/g, '');
  
  if (digits.length === 9 && digits.startsWith('9')) {
    // Mobile number
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
  }
  
  if (digits.length === 7) {
    // Landline Lima
    return `${digits.slice(0, 3)} ${digits.slice(3)}`;
  }
  
  if (digits.length === 9 && !digits.startsWith('9')) {
    // Landline with area code
    return `${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5)}`;
  }
  
  // Return original if format doesn't match
  return phone;
}

/**
 * Format phone for display with country code
 */
export function formatPhoneWithCountry(phone: string): string {
  const formatted = formatPhone(phone);
  return `+51 ${formatted}`;
}

// ============================================
// Document Formatting
// ============================================

/**
 * Format document number based on type
 */
export function formatDocument(documento: string, tipo: 'DNI' | 'RUC' | 'CE' | 'PASAPORTE'): string {
  if (tipo === 'DNI' && documento.length === 8) {
    return documento; // DNI stays as is
  }
  if (tipo === 'RUC' && documento.length === 11) {
    return `${documento.slice(0, 2)}.${documento.slice(2, 5)}.${documento.slice(5, 8)}.${documento.slice(8)}`;
  }
  return documento;
}

// ============================================
// Name Formatting
// ============================================

/**
 * Get initials from name
 */
export function getInitials(nombre: string, apellido?: string): string {
  if (apellido) {
    return `${nombre.charAt(0)}${apellido.charAt(0)}`.toUpperCase();
  }
  // If only one name provided, try to get first two chars
  const parts = nombre.trim().split(' ');
  if (parts.length >= 2) {
    return `${parts[0].charAt(0)}${parts[1].charAt(0)}`.toUpperCase();
  }
  return nombre.slice(0, 2).toUpperCase();
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
}

// ============================================
// Pluralization Helpers
// ============================================

/**
 * Format count with plural/singular noun
 */
export function formatPlural(count: number, singular: string, plural: string): string {
  return count === 1 ? `${count} ${singular}` : `${count} ${plural}`;
}

/**
 * Predefined pluralizers for common entities
 */
export const pluralizers = {
  orden: (count: number) => formatPlural(count, 'orden', 'órdenes'),
  cliente: (count: number) => formatPlural(count, 'cliente', 'clientes'),
  activo: (count: number) => formatPlural(count, 'activo', 'activos'),
  tecnico: (count: number) => formatPlural(count, 'técnico', 'técnicos'),
  repuesto: (count: number) => formatPlural(count, 'repuesto', 'repuestos'),
  dia: (count: number) => formatPlural(count, 'día', 'días'),
  hora: (count: number) => formatPlural(count, 'hora', 'horas'),
};