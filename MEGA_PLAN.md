# MEGA PLAN - Mecánica Web Platform
## Sistema de Gestión para Talleres de Servicio (SaaS B2B)

---

## Tabla de Contenidos

1. [Visión General](#1-visión-general)
2. [Decisiones de Arquitectura](#2-decisiones-de-arquitectura)
3. [Stack Tecnológico](#3-stack-tecnológico)
4. [Estructura de Carpetas](#4-estructura-de-carpetas)
5. [Sistema de Diseño](#5-sistema-de-diseño)
6. [Modelo de Datos Mock](#6-modelo-de-datos-mock)
7. [Fase 1: Core Operativo](#7-fase-1-core-operativo)
8. [Fase 2: CRM y Clientes](#8-fase-2-crm-y-clientes)
9. [Fase 3: Inventario](#9-fase-3-inventario)
10. [Fase 4: Dashboard Gerencial](#10-fase-4-dashboard-gerencial)
11. [Fase 5: Cotizaciones y Facturación](#11-fase-5-cotizaciones-y-facturación)
12. [Roadmap Temporal](#12-roadmap-temporal)
13. [Convenciones de Código](#13-convenciones-de-código)

---

## 1. Visión General

### Objetivo del Producto
Plataforma SaaS para gestión integral de talleres de servicio que digitaliza el flujo operativo completo: desde la recepción de activos hasta la entrega post-servicio.

### Flujo Operativo Central (User Journey)

```
┌─────────────┐    ┌──────────────┐    ┌─────────────────┐    ┌─────────────┐    ┌──────────────┐    ┌─────────────┐
│  CHECK-IN   │───▶│ INSPECCIÓN   │───▶│  COTIZACIÓN     │───▶│  KANBAN     │───▶│  CHECK-OUT   │───▶│ POST-SERVICIO│
│  Recepción  │    │  Diagnóstico  │    │  Aprobación     │    │  Ejecución  │    │  Entrega     │    │ Fidelización │
└─────────────┘    └──────────────┘    └─────────────────┘    └─────────────┘    └──────────────┘    └─────────────┘
```

### Módulos del Sistema

| Módulo | Descripción | Prioridad |
|--------|-------------|-----------|
| **Operativo** | Kanban, asignación, checklists, tiempos | Crítica |
| **CRM** | Clientes, activos, historial, notificaciones | Alta |
| **Inventario** | Repuestos, stock, proveedores, compras | Media |
| **Dashboard** | Métricas, KPIs, reportes gerenciales | Media |
| **Facturación** | Cotizaciones, facturas, pagos | Alta |

---

## 2. Decisiones de Arquitectura

### Navegación
- **Tipo:** Sidebar colapsable
- **Desktop:** Expandida por defecto, colapsable a solo iconos
- **Mobile:** Oculta, se abre con hamburger menu

### Kanban
- **Interacción:** Híbrida
  - Desktop: Drag & Drop con @dnd-kit
  - Mobile: Botones de acción + swipe gestures
  - Ambos: Menú contextual (click derecho / long press)

### Check-in
- **Formulario:** Wizard paso a paso (4-5 pasos)
- **Scanner:** Campo de texto con ícono (preparado para futuro)

### Roles y Permisos (RBAC)

| Rol | Check-in | Kanban | Check-out | CRM | Inventario | Dashboard | Facturación | Config |
|-----|----------|--------|-----------|-----|------------|-----------|-------------|--------|
| **Admin** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Gerente** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ |
| **Técnico** | ❌ | Solo asignadas | ❌ | ❌ | Ver stock | ❌ | ❌ | ❌ |
| **Recepcionista** | ✅ | Solo lectura | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ |

### Mobile Strategy
- **Enfoque:** Responsive equilibrado
- **Kanban mobile:** Lista vertical con filtros (no columnas)
- **Breakpoints:** sm(640px), md(768px), lg(1024px), xl(1280px), 2xl(1536px)

---

## 3. Stack Tecnológico

### Core Framework
| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| Next.js | 14.x | Framework React (App Router) |
| React | 18.x | UI Library |
| TypeScript | 5.x | Type safety |

### UI & Styling
| Tecnología | Propósito |
|------------|-----------|
| Tailwind CSS | Utility-first CSS |
| shadcn/ui | Componentes accesibles (Radix) |
| Lucide Icons | Iconos SVG |
| Framer Motion | Animaciones (opcional) |

### State Management
| Tecnología | Propósito |
|------------|-----------|
| Zustand | Estado global simple |
| React Hook Form | Manejo de formularios |
| Zod | Validación de schemas |

### Data & Utilities
| Tecnología | Propósito |
|------------|-----------|
| TanStack Table | Tablas avanzadas |
| @dnd-kit | Drag and drop |
| date-fns | Manejo de fechas |
| Sonner | Notificaciones toast |

### Visualización
| Tecnología | Propósito |
|------------|-----------|
| Recharts | Gráficos y charts |

### Desarrollo
| Tecnología | Propósito |
|------------|-----------|
| ESLint | Linting |
| Prettier | Formateo |
| Husky | Git hooks |

---

## 4. Estructura de Carpetas

```
mecanica-web/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Rutas de autenticación
│   │   ├── login/
│   │   └── layout.tsx
│   ├── (dashboard)/              # Rutas protegidas del dashboard
│   │   ├── layout.tsx            # Layout con sidebar
│   │   ├── page.tsx              # Dashboard home
│   │   ├── check-in/             # Fase 1
│   │   │   ├── page.tsx
│   │   │   ├── [orderId]/        # Editar orden existente
│   │   │   └── _components/
│   │   ├── kanban/               # Fase 1
│   │   │   ├── page.tsx
│   │   │   └── _components/
│   │   ├── check-out/            # Fase 1
│   │   │   ├── page.tsx
│   │   │   └── _components/
│   │   ├── crm/                  # Fase 2
│   │   │   ├── clientes/
│   │   │   ├── activos/
│   │   │   └── historial/
│   │   ├── inventario/           # Fase 3
│   │   │   ├── repuestos/
│   │   │   ├── stock/
│   │   │   └── proveedores/
│   │   ├── dashboard/            # Fase 4
│   │   │   ├── page.tsx
│   │   │   ├── metricas/
│   │   │   └── reportes/
│   │   ├── facturacion/          # Fase 5
│   │   │   ├── cotizaciones/
│   │   │   ├── facturas/
│   │   │   └── pagos/
│   │   └── configuracion/        # Solo Admin
│   │       ├── usuarios/
│   │       ├── roles/
│   │       └── empresa/
│   ├── api/                      # API Routes (mock)
│   │   ├── clientes/
│   │   ├── ordenes/
│   │   ├── inventario/
│   │   └── ...
│   ├── globals.css
│   └── layout.tsx                # Root layout
│
├── components/                   # Componentes compartidos
│   ├── ui/                       # shadcn/ui components
│   ├── layout/
│   │   ├── sidebar.tsx
│   │   ├── header.tsx
│   │   ├── mobile-nav.tsx
│   │   └── footer.tsx
│   ├── forms/
│   │   ├── form-field.tsx
│   │   ├── form-select.tsx
│   │   └── form-wizard.tsx
│   ├── tables/
│   │   ├── data-table.tsx
│   │   ├── table-filters.tsx
│   │   └── table-pagination.tsx
│   ├── kanban/
│   │   ├── board.tsx
│   │   ├── column.tsx
│   │   ├── card.tsx
│   │   └── mobile-list.tsx
│   ├── modals/
│   │   ├── dialog-base.tsx
│   │   ├── sheet-base.tsx
│   │   └── confirm-dialog.tsx
│   └── feedback/
│       ├── loading.tsx
│       ├── empty-state.tsx
│       ├── error-boundary.tsx
│       └── toast-provider.tsx
│
├── hooks/                        # Custom hooks
│   ├── use-kanban.ts
│   ├── use-clients.ts
│   ├── use-orders.ts
│   ├── use-inventory.ts
│   ├── use-media-query.ts
│   ├── use-theme.ts
│   └── use-auth.ts
│
├── stores/                       # Zustand stores
│   ├── auth-store.ts
│   ├── kanban-store.ts
│   ├── ui-store.ts
│   └── filter-store.ts
│
├── types/                        # TypeScript types
│   ├── index.ts
│   ├── cliente.ts
│   ├── orden.ts
│   ├── inventario.ts
│   ├── usuario.ts
│   └── enums.ts
│
├── lib/                          # Utilidades
│   ├── utils.ts                  # Helpers generales
│   ├── validators.ts             # Zod schemas
│   ├── formatters.ts             # Formateo de datos
│   └── constants.ts              # Constantes globales
│
├── data/                         # Mock data
│   ├── mock-clients.ts
│   ├── mock-orders.ts
│   ├── mock-inventory.ts
│   ├── mock-users.ts
│   └── mock-reports.ts
│
├── styles/                       # Estilos adicionales
│   └── glassmorphism.css
│
├── public/
│   ├── icons/
│   ├── images/
│   └── fonts/
│
├── .env.local
├── .env.example
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
├── package.json
└── README.md
```

---

## 5. Sistema de Diseño

### Paleta de Colores (Purple Lake + Glassmorphism)

```typescript
// tailwind.config.ts
const colors = {
  // Brand colors - Purple Lake
  purple: {
    50: '#faf5ff',
    100: '#f3e8ff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#a855f7',  // Primary
    600: '#9333ea',  // Primary dark
    700: '#7e22ce',
    800: '#6b21a8',
    900: '#581c87',
  },
  // Semantic colors
  success: { /* green shades */ },
  warning: { /* amber shades */ },
  error: { /* red shades */ },
  info: { /* blue shades */ },
  // Kanban states
  kanban: {
    pending: '#fbbf24',      // amber-400
    diagnosis: '#60a5fa',    // blue-400
    approval: '#a78bfa',     // purple-400
    executing: '#34d399',    // emerald-400
    completed: '#22c55e',    // green-500
  }
}
```

### Glassmorphism CSS

```css
/* styles/glassmorphism.css */
.glass-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.dark .glass-card {
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.glass-button {
  background: linear-gradient(135deg, 
    rgba(255, 255, 255, 0.1) 0%, 
    rgba(255, 255, 255, 0.05) 100%);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.18);
  transition: all 0.3s ease;
}

.glass-button:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
  box-shadow: 0 10px 40px rgba(168, 85, 247, 0.3);
}
```

### Tema Oscuro/Claro

```typescript
// lib/theme-config.ts
export const themeConfig = {
  light: {
    background: '#f8fafc',           // slate-50
    foreground: '#0f172a',           // slate-900
    card: 'rgba(255, 255, 255, 0.8)',
    sidebar: 'rgba(248, 250, 252, 0.9)',
    border: 'rgba(0, 0, 0, 0.1)',
  },
  dark: {
    background: '#0f172a',            // slate-900
    foreground: '#f8fafc',           // slate-50
    card: 'rgba(30, 41, 59, 0.8)',   // slate-800
    sidebar: 'rgba(15, 23, 42, 0.95)',
    border: 'rgba(255, 255, 255, 0.1)',
  }
}
```

### Componentes Base

| Componente | Variantes | Uso |
|------------|-----------|-----|
| **Button** | primary, secondary, ghost, glass | Acciones principales |
| **Card** | default, glass, kanban | Contenedores |
| **Input** | default, glass, search | Formularios |
| **Select** | default, glass, multi-select | Dropdowns |
| **Modal** | dialog, sheet, drawer | Overlays |
| **Table** | default, glass, compact | Listas |
| **Badge** | status, priority, role | Etiquetas |
| **Avatar** | user, client, technician | Perfiles |

---

## 6. Modelo de Datos Mock

### Usuarios

```typescript
// types/usuario.ts
interface Usuario {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  rol: 'admin' | 'gerente' | 'tecnico' | 'recepcionista';
  avatar?: string;
  activo: boolean;
  fechaCreacion: Date;
  ultimoAcceso?: Date;
}

// Datos mock: 10 usuarios (2 admin, 2 gerentes, 4 técnicos, 2 recepcionistas)
```

### Clientes

```typescript
// types/cliente.ts
interface Cliente {
  id: string;
  tipo: 'persona' | 'empresa';
  nombre: string;
  documento: string;
  documentoTipo: 'DNI' | 'RUC' | 'CE' | 'PASAPORTE';
  email: string;
  telefono: string;
  telefonoSecundario?: string;
  direccion: string;
  ciudad: string;
  notas?: string;
  activos: Activo[];
  historialServicios: string[]; // IDs de órdenes
  fechaCreacion: Date;
  ultimaVisita?: Date;
}

// Datos mock: 30 clientes (20 personas, 10 empresas)
```

### Activos

```typescript
// types/activo.ts
interface Activo {
  id: string;
  clienteId: string;
  tipo: 'vehiculo' | 'maquinaria' | 'equipo' | 'otro';
  
  // Para vehículos
  marca?: string;
  modelo?: string;
  anio?: number;
  placa?: string;
  vin?: string;
  color?: string;
  kilometraje?: number;
  
  // Para maquinaria/equipos
  numeroSerie?: string;
  fabricante?: string;
  
  // General
  nombre: string;
  descripcion?: string;
  imagenes?: string[];
  activo: boolean;
  fechaCreacion: Date;
}

// Datos mock: 80 activos distribuidos entre clientes
// - 50 vehículos
// - 20 maquinarias
// - 10 equipos
```

### Órdenes de Servicio

```typescript
// types/orden.ts
type EstadoOrden = 
  | 'pendiente'
  | 'diagnostico'
  | 'esperando_aprobacion'
  | 'aprobado'
  | 'en_ejecucion'
  | 'pausado'
  | 'control_calidad'
  | 'listo_entrega'
  | 'entregado'
  | 'cancelado';

type PrioridadOrden = 'baja' | 'normal' | 'alta' | 'urgente';

interface OrdenServicio {
  id: string;
  numero: string; // ORD-2024-0001
  clienteId: string;
  activoId: string;
  
  // Recepción
  motivoIngreso: string;
  descripcionProblema: string;
  fechaRecepcion: Date;
  recepcionistaId: string;
  
  // Diagnóstico
  diagnostico?: string;
  checklistDiagnostico?: ChecklistItem[];
  imagenesDiagnostico?: string[];
  fechaDiagnostico?: Date;
  tecnicoDiagnosticoId?: string;
  
  // Cotización
  cotizacion?: Cotizacion;
  estadoAprobacion?: 'pendiente' | 'aprobado' | 'rechazado';
  fechaAprobacion?: Date;
  
  // Ejecución
  tecnicoAsignadoId?: string;
  fechaInicioTrabajo?: Date;
  fechaFinTrabajo?: Date;
  tiempoTotalMinutos?: number;
  pausas?: Pausa[];
  trabajosRealizados?: string;
  repuestosUtilizados?: RepuestoUtilizado[];
  
  // Control de calidad
  checklistCalidad?: ChecklistItem[];
  aprobadoCalidad?: boolean;
  observacionesCalidad?: string;
  
  // Entrega
  fechaEntrega?: Date;
  entregadoA?: string;
  metodoPago?: 'efectivo' | 'tarjeta' | 'transferencia' | 'credito';
  
  // Estado
  estado: EstadoOrden;
  prioridad: PrioridadOrden;
  notasInternas?: string;
  
  // Auditoría
  historialEstados: HistorialEstado[];
  fechaCreacion: Date;
  fechaActualizacion: Date;
}

interface Cotizacion {
  id: string;
  manoObra: ItemCotizacion[];
  repuestos: ItemCotizacion[];
  subtotal: number;
  impuesto: number;
  total: number;
  validoHasta: Date;
}

interface ItemCotizacion {
  descripcion: string;
  cantidad: number;
  precioUnitario: number;
  total: number;
}

interface RepuestoUtilizado {
  repuestoId: string;
  cantidad: number;
  precioUnitario: number;
}

interface Pausa {
  inicio: Date;
  fin?: Date;
  motivo: string;
}

interface HistorialEstado {
  estado: EstadoOrden;
  fecha: Date;
  usuarioId: string;
  notas?: string;
}

// Datos mock: 25 órdenes en diferentes estados
// - 5 pendientes
// - 3 en diagnóstico
// - 4 esperando aprobación
// - 2 aprobados
// - 6 en ejecución
// - 2 en control calidad
// - 3 listos para entrega
// - 0 entregados
```

### Inventario

```typescript
// types/inventario.ts
interface Repuesto {
  id: string;
  codigo: string;
  nombre: string;
  descripcion?: string;
  categoria: string;
  marca?: string;
  modelo?: string;
  proveedorId?: string;
  precioCompra: number;
  precioVenta: number;
  stockActual: number;
  stockMinimo: number;
  ubicacion?: string;
  activo: boolean;
  imagenes?: string[];
  fechaCreacion: Date;
  fechaActualizacion: Date;
}

interface Proveedor {
  id: string;
  nombre: string;
  contacto: string;
  telefono: string;
  email: string;
  direccion: string;
  productos: string[];
  activo: boolean;
}

interface MovimientoInventario {
  id: string;
  repuestoId: string;
  tipo: 'entrada' | 'salida' | 'ajuste';
  cantidad: number;
  motivo: string;
  ordenId?: string;
  usuarioId: string;
  fecha: Date;
}

// Datos mock: 
// - 100 repuestos en diferentes categorías
// - 10 proveedores
// - Movimientos de los últimos 30 días
```

---

## 7. Fase 1: Core Operativo

**Duración estimada:** 3-4 semanas
**Objetivo:** Flujo completo Check-in → Kanban → Check-out

### 7.1 Setup Inicial

#### Tareas

- [ ] Inicializar proyecto Next.js 14 con TypeScript
- [ ] Configurar Tailwind CSS con tema personalizado
- [ ] Instalar y configurar shadcn/ui
- [ ] Configurar ESLint + Prettier
- [ ] Crear estructura de carpetas
- [ ] Configurar tema oscuro/claro con next-themes
- [ ] Crear estilos glassmorphism base

#### Entregables

```
✅ Proyecto funcionando en localhost:3000
✅ Sistema de temas operativo
✅ Estructura de carpetas completa
✅ Configuración de linting
```

### 7.2 Autenticación Mock

#### Tareas

- [ ] Crear tipos de usuario y roles
- [ ] Implementar useAuth hook
- [ ] Crear auth-store con Zustand
- [ ] Crear página de login con selector de rol (mock)
- [ ] Implementar protección de rutas por rol
- [ ] Crear layout de dashboard con sidebar

#### Componentes

| Componente | Descripción |
|------------|-------------|
| `LoginPage` | Formulario login mock con selección de rol |
| `AuthProvider` | Context provider para autenticación |
| `ProtectedRoute` | HOC para protección por rol |
| `RoleGuard` | Componente para ocultar elementos por rol |

#### Entregables

```
✅ Login funcional con 4 roles
✅ Persistencia de sesión en localStorage
✅ Redirección automática según autenticación
✅ Logout funcional
```

### 7.3 Layout Principal

#### Tareas

- [ ] Crear componente Sidebar colapsable
- [ ] Crear componente Header con:
  - [ ] Toggle de tema
  - [ ] Notificaciones (mock)
  - [ ] Perfil de usuario
  - [ ] Breadcrumb
- [ ] Crear navegación responsive (mobile)
- [ ] Implementar transiciones de sidebar
- [ ] Crear footer opcional

#### Componentes

| Componente | Descripción |
|------------|-------------|
| `Sidebar` | Navegación lateral colapsable |
| `SidebarItem` | Ítem de navegación con icono |
| `SidebarGroup` | Grupo de navegación con título |
| `Header` | Barra superior |
| `ThemeToggle` | Botón cambio tema |
| `UserMenu` | Dropdown de usuario |
| `NotificationsDropdown` | Panel de notificaciones |
| `MobileNav` | Navegación para mobile |
| `Breadcrumbs` | Migas de pan |

#### Menú de Navegación

```typescript
const navigationItems = [
  // Dashboard
  { label: 'Dashboard', icon: 'LayoutDashboard', href: '/', roles: ['admin', 'gerente'] },
  
  // Operativo (Fase 1)
  { label: 'Check-in', icon: 'ClipboardList', href: '/check-in', roles: ['admin', 'gerente', 'recepcionista'] },
  { label: 'Kanban', icon: 'Kanban', href: '/kanban', roles: ['admin', 'gerente', 'tecnico', 'recepcionista'] },
  { label: 'Check-out', icon: 'ClipboardCheck', href: '/check-out', roles: ['admin', 'gerente', 'recepcionista'] },
  
  // CRM (Fase 2)
  { label: 'Clientes', icon: 'Users', href: '/crm/clientes', roles: ['admin', 'gerente', 'recepcionista'] },
  { label: 'Activos', icon: 'Car', href: '/crm/activos', roles: ['admin', 'gerente', 'recepcionista'] },
  
  // Inventario (Fase 3)
  { label: 'Inventario', icon: 'Package', href: '/inventario', roles: ['admin', 'gerente'] },
  
  // Dashboard (Fase 4)
  { label: 'Reportes', icon: 'BarChart3', href: '/dashboard/reportes', roles: ['admin', 'gerente'] },
  
  // Facturación (Fase 5)
  { label: 'Cotizaciones', icon: 'FileText', href: '/facturacion/cotizaciones', roles: ['admin', 'gerente', 'recepcionista'] },
  { label: 'Facturas', icon: 'Receipt', href: '/facturacion/facturas', roles: ['admin', 'gerente'] },
  
  // Configuración
  { label: 'Configuración', icon: 'Settings', href: '/configuracion', roles: ['admin'] },
];
```

### 7.4 Check-in (Recepción)

#### Flujo del Wizard

```
┌────────────────┐    ┌────────────────┐    ┌────────────────┐    ┌────────────────┐    ┌────────────────┐
│    PASO 1      │───▶│    PASO 2      │───▶│    PASO 3      │───▶│    PASO 4      │───▶│    PASO 5      │
│    Cliente     │    │    Activo      │    │    Problema    │    │   Checklist    │    │  Confirmación  │
│ Buscar/Crear   │    │ Seleccionar    │    │   Describir    │    │   Inicial      │    │   Crear Orden   │
└────────────────┘    └────────────────┘    └────────────────┘    └────────────────┘    └────────────────┘
```

#### Tareas

- [ ] Crear wizard component con pasos
- [ ] Implementar paso 1: Búsqueda/Creación de cliente
  - [ ] Búsqueda por documento, nombre, teléfono
  - [ ] Formulario de nuevo cliente
  - [ ] Validación de campos con Zod
- [ ] Implementar paso 2: Selección de activo
  - [ ] Listar activos del cliente
  - [ ] Formulario de nuevo activo
  - [ ] Campo de scanner (UI preparada)
- [ ] Implementar paso 3: Descripción del problema
  - [ ] Campo de texto enriquecido
  - [ ] Upload de imágenes/videos
  - [ ] Selector de prioridad
- [ ] Implementar paso 4: Checklist inicial
  - [ ] Checklist dinámico configurable
  - [ ] Campos de observaciones
- [ ] Implementar paso 5: Confirmación
  - [ ] Resumen de todos los datos
  - [ ] Edición inline si hay errores
  - [ ] Generación de número de orden
- [ ] Crear orden de servicio mock
- [ ] Redirección al Kanban

#### Componentes

| Componente | Descripción |
|------------|-------------|
| `CheckInWizard` | Contenedor del wizard |
| `WizardStepper` | Indicador de pasos |
| `ClientSearchStep` | Paso 1 - Búsqueda cliente |
| `ClientForm` | Formulario nuevo cliente |
| `AssetSelectStep` | Paso 2 - Selección activo |
| `AssetForm` | Formulario nuevo activo |
| `ProblemDescriptionStep` | Paso 3 - Descripción |
| `ImageUploader` | Componente upload imágenes |
| `InitialChecklistStep` | Paso 4 - Checklist |
| `ConfirmationStep` | Paso 5 - Confirmación |
| `OrderSummaryCard` | Resumen de orden |

#### Validaciones (Zod)

```typescript
// lib/validators/cliente.ts
export const clienteSchema = z.object({
  tipo: z.enum(['persona', 'empresa']),
  nombre: z.string().min(2).max(100),
  documento: z.string().min(8).max(20),
  documentoTipo: z.enum(['DNI', 'RUC', 'CE', 'PASAPORTE']),
  email: z.string().email(),
  telefono: z.string().min(9).max(15),
  direccion: z.string().min(5).max(200),
  ciudad: z.string().min(2).max(50),
});

// lib/validators/orden.ts
export const ordenInicialSchema = z.object({
  clienteId: z.string().min(1, 'Cliente requerido'),
  activoId: z.string().min(1, 'Activo requerido'),
  motivoIngreso: z.string().min(10).max(500),
  descripcionProblema: z.string().min(20).max(2000),
  prioridad: z.enum(['baja', 'normal', 'alta', 'urgente']),
  imagenes: z.array(z.string()).optional(),
  checklistInicial: z.array(z.object({
    item: z.string(),
    checked: z.boolean(),
    observacion: z.string().optional(),
  })),
});
```

### 7.5 Kanban de Órdenes

#### Vista Desktop

```
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│  [🔍 Buscar...]  [Filtrar] [+ Nueva Orden]                                    [Grid ▼] [Lista]  │
├──────────────────┬──────────────────┬──────────────────┬──────────────────┬──────────────────┤
│  PENDIENTE (5)   │  DIAGNÓSTICO (3) │  APROBACIÓN (4)  │  EJECUCIÓN (6)    │  FINALIZADO (3)   │
├──────────────────┼──────────────────┼──────────────────┼──────────────────┼──────────────────┤
│ ┌──────────────┐ │ ┌──────────────┐ │ ┌──────────────┐ │ ┌──────────────┐ │ ┌──────────────┐ │
│ │ ORD-001      │ │ │ ORD-008      │ │ │ ORD-012      │ │ │ ORD-015      │ │ │ ORD-020      │ │
│ │ 🟡 Normal    │ │ │ 🔵 José M.   │ │ │ 🟣 $1,200    │ │ │ 🟢 Carlos R. │ │ │ ✅ Entregado  │ │
│ │ Honda Civic  │ │ │ Toyota Hilux │ │ │ Mazda 3      │ │ │ Ford Ranger  │ │ │ Kia Rio      │ │
│ │ "Ruido en..."│ │ │ "Fuga de..." │ │ │ "Cambio..."  │ │ │ "Overhaul..."│ │ │ "Service..."  │ │
│ │ 🕐 2h        │ │ │ 🕐 1h 30m    │ │ │ ⏳ Esperando │ │ │ 🕐 4h        │ │ │ ✅ Completado │ │
│ └──────────────┘ │ └──────────────┘ │ └──────────────┘ │ └──────────────┘ │ └──────────────┘ │
│ ┌──────────────┐ │ ┌──────────────┐ │                  │ ┌──────────────┐ │                  │
│ │ ORD-002      │ │ │ ORD-009      │ │                  │ │ ORD-016      │ │                  │
│ │ 🔴 Urgente   │ │ │ 🔵 María L.  │ │                  │ │ 🟢 Pedro S.  │ │                  │
│ ...            │ │ ...           │ │                  │ ...            │ │                  │
└──────────────────┴──────────────────┴──────────────────┴──────────────────┴──────────────────┘
```

#### Vista Mobile (Lista Vertical)

```
┌─────────────────────────────────────────────┐
│  [🔍] [Filtrar ▼] [+ Nueva]                 │
├─────────────────────────────────────────────┤
│ 🔴 URGENTE                                  │
│ ┌─────────────────────────────────────────┐ │
│ │ ORD-002 | Juan Pérez                    │ │
│ │ Honda Civic | ABC-123                   │ │
│ │ Motor no arranca                       │ │
│ │ [Ver detalles] [▶ Iniciar]              │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│ 🟡 NORMAL - Pendientes                      │
│ ┌─────────────────────────────────────────┐ │
│ │ ORD-001 | María García                  │ │
│ │ Toyota Corolla | DEF-456                │ │
│ │ Ruido en frenos                        │ │
│ │ [Ver detalles] [▶ Iniciar]              │ │
│ └─────────────────────────────────────────┘ │
│ ...                                         │
└─────────────────────────────────────────────┘
```

#### Tareas

- [ ] Crear estructura del board con columnas
- [ ] Implementar drag & drop con @dnd-kit
- [ ] Crear componente de tarjeta de orden
- [ ] Implementar filtros:
  - [ ] Por estado
  - [ ] Por técnico asignado
  - [ ] Por cliente
  - [ ] Por rango de fechas
  - [ ] Por prioridad
  - [ ] Búsqueda por número/cliente
- [ ] Crear vista mobile (lista vertical)
- [ ] Implementar modal de detalle de orden
- [ ] Crear menú contextual de acciones
- [ ] Implementar cambio de estado
- [ ] Crear notificaciones de movimiento

#### Componentes

| Componente | Descripción |
|------------|-------------|
| `KanbanBoard` | Contenedor principal del board |
| `KanbanColumn` | Columna de estado con drag & drop |
| `KanbanCard` | Tarjeta de orden individual |
| `KanbanMobileList` | Vista lista para mobile |
| `OrderDetailModal` | Modal de detalle completo |
| `OrderActionsMenu` | Menú contextual de acciones |
| `FilterPanel` | Panel de filtros |
| `FilterChips` | Chips de filtros activos |
| `AssignTechnicianSheet` | Sheet para asignar técnico |
| `PriorityBadge` | Badge de prioridad |
| `StatusBadge` | Badge de estado |
| `TimeTracker` | Indicador de tiempo transcurrido |

#### Estados del Kanban

```typescript
// types/enums.ts
export const ESTADOS_KANBAN = {
  pendiente: {
    label: 'Pendiente',
    color: 'amber',
    icon: 'Clock',
    description: 'Recién ingresado, sin asignar',
  },
  diagnostico: {
    label: 'En Diagnóstico',
    color: 'blue',
    icon: 'Search',
    description: 'Siendo evaluado por técnico',
  },
  esperando_aprobacion: {
    label: 'Esperando Aprobación',
    color: 'purple',
    icon: 'Hourglass',
    description: 'Cotización enviada al cliente',
  },
  aprobado: {
    label: 'Aprobado',
    color: 'indigo',
    icon: 'CheckCircle',
    description: 'Cliente aprobó, listo para ejecutar',
  },
  en_ejecucion: {
    label: 'En Ejecución',
    color: 'emerald',
    icon: 'Wrench',
    description: 'Trabajo en progreso',
  },
  pausado: {
    label: 'Pausado',
    color: 'orange',
    icon: 'Pause',
    description: 'Trabajo pausado temporalmente',
  },
  control_calidad: {
    label: 'Control de Calidad',
    color: 'cyan',
    icon: 'ShieldCheck',
    description: 'En verificación final',
  },
  listo_entrega: {
    label: 'Listo para Entrega',
    color: 'green',
    icon: 'PackageCheck',
    description: 'Aprobado, esperando retiro',
  },
} as const;
```

### 7.6 Check-out (Entrega)

#### Tareas

- [ ] Crear página de lista de órdenes listas para entrega
- [ ] Implementar wizard de check-out:
  - [ ] Paso 1: Verificación de trabajo realizado
  - [ ] Paso 2: Control de calidad final
  - [ ] Paso 3: Generación de factura (mock)
  - [ ] Paso 4: Registro de pago
  - [ ] Paso 5: Confirmación de entrega
- [ ] Crear formulario de encuesta de satisfacción
- [ ] Implementar firma digital del cliente
- [ ] Generar comprobante de entrega (PDF mock)

#### Componentes

| Componente | Descripción |
|------------|-------------|
| `CheckOutList` | Lista de órdenes listas para entrega |
| `CheckOutWizard` | Wizard de entrega |
| `WorkVerificationStep` | Verificación de trabajo |
| `QualityControlStep` | Checklist de calidad |
| `InvoiceStep` | Generación de factura |
| `PaymentStep` | Registro de pago |
| `DeliveryConfirmation` | Confirmación con firma |
| `SatisfactionSurvey` | Encuesta de satisfacción |
| `DeliveryReceipt` | Comprobante de entrega |

---

## 8. Fase 2: CRM y Clientes

**Duración estimada:** 2 semanas
**Objetivo:** Gestión completa de clientes y activos

### 8.1 Módulo de Clientes

#### Tareas

- [ ] Crear página de lista de clientes
- [ ] Implementar tabla con TanStack Table
- [ ] Crear filtros y búsqueda avanzada
- [ ] Crear formulario de nuevo cliente
- [ ] Implementar edición de cliente
- [ ] Crear vista de detalle de cliente
- [ ] Mostrar historial de servicios
- [ ] Mostrar activos vinculados

#### Componentes

| Componente | Descripción |
|------------|-------------|
| `ClientsList` | Tabla de clientes |
| `ClientForm` | Formulario crear/editar |
| `ClientDetail` | Vista detalle |
| `ClientHistory` | Historial de servicios |
| `ClientAssets` | Activos del cliente |

### 8.2 Módulo de Activos

#### Tareas

- [ ] Crear página de lista de activos
- [ ] Implementar filtros por tipo, cliente
- [ ] Crear formulario de nuevo activo
- [ ] Implementar edición de activo
- [ ] Crear vista de detalle con historial
- [ ] Implementar upload de fotos

#### Componentes

| Componente | Descripción |
|------------|-------------|
| `AssetsList` | Tabla de activos |
| `AssetForm` | Formulario crear/editar |
| `AssetDetail` | Vista detalle |
| `AssetHistory` | Historial de servicios |
| `AssetPhotos` | Galería de fotos |

### 8.3 Historial de Servicios

#### Tareas

- [ ] Crear página de historial global
- [ ] Implementar filtros por fecha, cliente, activo
- [ ] Crear vista de detalle de orden histórica
- [ ] Implementar exportación a PDF (mock)

---

## 9. Fase 3: Inventario

**Duración estimada:** 2 semanas
**Objetivo:** Control de stock y repuestos

### 9.1 Catálogo de Repuestos

#### Tareas

- [ ] Crear página de catálogo
- [ ] Implementar tabla con filtros
- [ ] Crear formulario de nuevo repuesto
- [ ] Implementar edición de repuesto
- [ ] Crear vista de detalle

#### Componentes

| Componente | Descripción |
|------------|-------------|
| `PartsList` | Tabla de repuestos |
| `PartForm` | Formulario crear/editar |
| `PartDetail` | Vista detalle |
| `PartCategories` | Categorías |

### 9.2 Control de Stock

#### Tareas

- [ ] Crear dashboard de inventario
- [ ] Implementar alertas de stock bajo
- [ ] Crear registro de movimientos
- [ ] Implementar ajuste de inventario
- [ ] Crear reporte de stock

#### Componentes

| Componente | Descripción |
|------------|-------------|
| `InventoryDashboard` | Dashboard de stock |
| `StockAlerts` | Alertas de stock bajo |
| `StockMovements` | Historial de movimientos |
| `StockAdjustment` | Ajuste de inventario |

### 9.3 Proveedores

#### Tareas

- [ ] Crear página de proveedores
- [ ] Implementar CRUD de proveedores
- [ ] Vincular repuestos con proveedores

---

## 10. Fase 4: Dashboard Gerencial

**Duración estimada:** 2 semanas
**Objetivo:** Métricas y KPIs en tiempo real

### 10.1 Dashboard Principal

#### KPIs a Mostrar

| KPI | Descripción |
|-----|-------------|
| Órdenes Activas | Total en proceso |
| Tiempo Promedio | Tiempo de reparación |
| Ingresos del Mes | Facturación |
| Ticket Promedio | Ingreso por orden |
| Tasa de Aprobación | Cotizaciones aprobadas |
| Productividad | Órdenes por técnico |

#### Tareas

- [ ] Crear layout del dashboard
- [ ] Implementar tarjetas de KPIs
- [ ] Crear gráficos con Recharts:
  - [ ] Órdenes por estado (pie)
  - [ ] Ingresos por mes (bar)
  - [ ] Productividad por técnico (bar)
  - [ ] Tiempo promedio por tipo (line)
- [ ] Implementar filtros de fecha

#### Componentes

| Componente | Descripción |
|------------|-------------|
| `DashboardLayout` | Layout principal |
| `KPICard` | Tarjeta de métrica |
| `OrdersChart` | Gráfico de órdenes |
| `RevenueChart` | Gráfico de ingresos |
| `ProductivityChart` | Gráfico de productividad |
| `TimeAverageChart` | Tiempo promedio |
| `DateRangeFilter` | Selector de fechas |

### 10.2 Reportes

#### Tareas

- [ ] Crear página de reportes
- [ ] Implementar reporte de ventas
- [ ] Implementar reporte de productividad
- [ ] Implementar reporte de inventario
- [ ] Crear exportación a PDF/Excel (mock)

---

## 11. Fase 5: Cotizaciones y Facturación

**Duración estimada:** 2 semanas
**Objetivo:** Generación de documentos y control de pagos

### 11.1 Cotizaciones

#### Tareas

- [ ] Crear página de cotizaciones
- [ ] Implementar generador de cotización
- [ ] Crear editor de items
- [ ] Implementar vista previa
- [ ] Generar PDF (mock)
- [ ] Crear enlace compartible (mock)
- [ ] Implementar aprobación/rechazo

#### Componentes

| Componente | Descripción |
|------------|-------------|
| `QuotesList` | Lista de cotizaciones |
| `QuoteBuilder` | Constructor de cotización |
| `QuoteEditor` | Editor de items |
| `QuotePreview` | Vista previa |
| `QuotePDF` | Generación de PDF |
| `QuoteLink` | Enlace compartible |

### 11.2 Facturación

#### Tareas

- [ ] Crear página de facturas
- [ ] Implementar generación desde orden
- [ ] Crear registro de pagos
- [ ] Implementar estados de pago
- [ ] Crear reporte de cuentas por cobrar

#### Componentes

| Componente | Descripción |
|------------|-------------|
| `InvoicesList` | Lista de facturas |
| `InvoiceForm` | Formulario de factura |
| `PaymentForm` | Registro de pago |
| `AccountsReceivable` | Cuentas por cobrar |

### 11.3 Notificaciones

#### Tareas

- [ ] Crear sistema de notificaciones mock
- [ ] Implementar notificaciones de:
  - [ ] Nueva orden asignada
  - [ ] Cotización pendiente de aprobación
  - [ ] Stock bajo
  - [ ] Orden lista para entrega
- [ ] Crear centro de notificaciones

---

## 12. Roadmap Temporal

### Cronograma Estimado

| Fase | Semanas | Hitos |
|------|---------|-------|
| **Fase 1** | 3-4 | Check-in → Kanban → Check-out funcionales |
| **Fase 2** | 2 | CRM completo con historial |
| **Fase 3** | 2 | Inventario con alertas |
| **Fase 4** | 2 | Dashboard con KPIs |
| **Fase 5** | 2 | Cotizaciones y facturación |
| **Total** | **11-12** | MVP completo |

### Detalle por Sprint

```
Sprint 1 (Sem 1-2): Setup + Auth + Layout
├── Proyecto inicializado
├── Sistema de temas
├── Autenticación mock
└── Layout con sidebar

Sprint 2 (Sem 3): Check-in
├── Wizard completo
├── Formularios validados
└── Creación de órdenes

Sprint 3 (Sem 4-5): Kanban
├── Board con D&D
├── Filtros y búsqueda
├── Vista mobile
└── Detalle de orden

Sprint 4 (Sem 6): Check-out + Fase 1 completa
├── Wizard de entrega
├── Encuesta de satisfacción
└── MVP operativo

Sprint 5 (Sem 7-8): CRM
├── Clientes CRUD
├── Activos CRUD
└── Historial de servicios

Sprint 6 (Sem 9-10): Inventario
├── Repuestos CRUD
├── Control de stock
└── Alertas

Sprint 7 (Sem 11): Dashboard
├── KPIs
├── Gráficos
└── Reportes

Sprint 8 (Sem 12): Facturación
├── Cotizaciones
├── Facturas
└── Pagos
```

---

## 13. Convenciones de Código

### Nomenclatura

| Tipo | Convención | Ejemplo |
|------|------------|---------|
| Componentes | PascalCase | `KanbanBoard.tsx` |
| Hooks | camelCase con use | `useKanban.ts` |
| Stores | camelCase con store | `kanbanStore.ts` |
| Types | PascalCase | `OrdenServicio` |
| Interfaces | PascalCase con I | `IOrdenServicio` |
| Enums | PascalCase | `EstadoOrden` |
| Constantes | SCREAMING_SNAKE | `ESTADOS_KANBAN` |
| Archivos de tipo | kebab-case | `orden-servicio.ts` |

### Estructura de Componentes

```tsx
// Importaciones ordenadas
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useKanbanStore } from '@/stores/kanban-store';
import { ordenSchema } from '@/lib/validators/orden';

// Tipos
interface Props {
  orderId: string;
  onClose: () => void;
}

// Componente
export function OrderDetailModal({ orderId, onClose }: Props) {
  // Hooks
  const router = useRouter();
  const { orders, updateOrder } = useKanbanStore();
  
  // Estado local
  const [isLoading, setIsLoading] = useState(false);
  
  // Efectos
  useEffect(() => {
    // ...
  }, [orderId]);
  
  // Handlers
  const handleSubmit = async () => {
    // ...
  };
  
  // Render
  return (
    <Dialog>
      {/* ... */}
    </Dialog>
  );
}
```

### Commits

```
feat: agregar componente KanbanBoard
fix: corregir validación en Check-in wizard
refactor: simplificar lógica de estados
style: aplicar glassmorphism en cards
docs: actualizar documentación de API
test: agregar tests para useKanban hook
chore: actualizar dependencias
```

### Branches

```
main              # Producción
develop           # Desarrollo
feature/fase-1    # Features por fase
feature/checkin   # Features específicas
bugfix/kanban     # Correcciones
release/v1.0.0    # Releases
```

---

## Checklist de Inicio

### Antes de Empezar

- [ ] Node.js 18+ instalado
- [ ] pnpm instalado (recomendado)
- [ ] VS Code con extensiones:
  - [ ] ESLint
  - [ ] Prettier
  - [ ] Tailwind CSS IntelliSense
  - [ ] TypeScript
- [ ] Git configurado

### Comandos de Inicio

```bash
# Crear proyecto
npx create-next-app@latest mecanica-web --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*"

# Entrar al proyecto
cd mecanica-web

# Instalar dependencias adicionales
pnpm add zustand @tanstack/react-table @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities date-fns zod react-hook-form @hookform/resolvers sonner recharts lucide-react next-themes

# Instalar shadcn/ui
npx shadcn@latest init

# Instalar componentes de shadcn
npx shadcn@latest add button card input select dialog sheet dropdown-menu avatar badge table tabs form toast

# Iniciar desarrollo
pnpm dev
```

---

## Notas Importantes

1. **Mock First**: Todos los datos son mock hasta integrar con backend.
2. **Mobile First**: Cada componente debe diseñarse para mobile primero.
3. **Accessibility**: Usar componentes accesibles de Radix/shadcn.
4. **Performance**: Lazy loading, virtualización en listas largas.
5. **Testing**: Agregar tests en cada fase (vitest + playwright).
6. **Documentation**: Comentar código complejo, mantener README actualizado.

---

*Documento creado: 2026-05-04*
*Última actualización: 2026-05-04*
*Versión: 1.0.0*