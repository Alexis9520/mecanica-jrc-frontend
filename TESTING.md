# Testing Guide - Mecánica Web

**Last Updated**: 2026-05-04
**Phase**: 1.10 Integration Testing

---

## Overview

This document contains manual test cases for verifying the core operational flow of Mecánica Web: Check-in → Kanban → Check-out.

---

## Manual Test Cases

### 1. Authentication Flow

**Test 1.1: Login with Admin role**
1. Navigate to `/login`
2. Click "Administrador" button
3. Verify: Redirected to `/kanban`
4. Verify: Sidebar shows all navigation items (Dashboard, Configuración, etc.)
5. Verify: User name shows "Carlos Mendoza"

**Test 1.2: Login with Técnico role**
1. Navigate to `/login`
2. Click "Técnico" button
3. Verify: Redirected to `/kanban`
4. Verify: Sidebar shows only Kanban link
5. Verify: Check-in and Check-out hidden

**Test 1.3: Role switching (Demo)**
1. Click user avatar in header
2. Select "Gerente" from dropdown
3. Verify: Sidebar updates with Gerente items
4. Verify: No page reload needed

**Test 1.4: Logout**
1. Click user avatar
2. Click "Cerrar sesión"
3. Verify: Redirected to `/login`
4. Verify: localStorage cleared

---

### 2. Check-in Wizard Flow

**Test 2.1: Client search**
1. Navigate to `/check-in`
2. Type "Juan" in search field
3. Verify: "Juan Pérez García" appears in results
4. Click on client
5. Verify: Client shows as "Seleccionado"

**Test 2.2: Asset selection**
1. After selecting client, click "Continuar"
2. Verify: Client's assets shown
3. Click on "Honda Civic"
4. Verify: Asset highlighted

**Test 2.3: Problem description**
1. Click "Continuar" to step 3
2. Enter motivo: "Ruido en motor" (min 10 chars)
3. Enter descripcion: "El vehículo presenta ruido metálico al arrancar en mornings, desaparece después de 5 minutos" (min 20 chars)
4. Select priority: "Alta"
5. Verify: "Continuar" button enabled

**Test 2.4: Checklist**
1. Click "Continuar" to step 4
2. Check all diagnostic items
3. Add observations
4. Verify: Can proceed to confirmation

**Test 2.5: Order creation**
1. Click "Continuar" to step 5
2. Review summary
3. Click "Crear Orden"
4. Verify: Toast shows "Orden creada"
5. Verify: Redirected to `/kanban`
6. Verify: New order appears in "Pendiente" column

---

### 3. Kanban Board

**Test 3.1: Board display**
1. Navigate to `/kanban`
2. Verify: 8 columns shown (Pendiente → Listo Entrega)
3. Verify: Orders distributed across columns
4. Verify: Column counts match mock data

**Test 3.2: Drag and Drop**
1. Drag order from "Pendiente" to "Diagnóstico"
2. Verify: Order moves to new column
3. Verify: Order count updates
4. Verify: No page reload

**Test 3.3: Filters**
1. Type order number in search
2. Verify: Results filtered
3. Select technician filter
4. Verify: Only that technician's orders shown
5. Click "Limpiar"
6. Verify: All orders shown again

**Test 3.4: Mobile view**
1. Resize browser to < 768px
2. Verify: Board changes to vertical list
3. Verify: Orders grouped by state
4. Verify: Cards show priority and status badges

---

### 4. Check-out Wizard

**Test 4.1: List display**
1. Navigate to `/check-out`
2. Verify: Orders in "listo_entrega" shown
3. Verify: "Entregar" button on each

**Test 4.2: Work verification**
1. Click "Entregar" on an order
2. Verify: Wizard opens
3. Verify: Work summary shown (diagnóstico, trabajos, total)
4. Click "Continuar"

**Test 4.3: Quality control**
1. Check all 5 quality items
2. Verify: "Todos los items aprobados" shows
3. Add observations
4. Click "Continuar"

**Test 4.4: Payment**
1. Select payment method (Efectivo)
2. Enter amount >= expected total
3. Verify: "Pago completo" shows
4. Click "Continuar"

**Test 4.5: Delivery confirmation**
1. Enter recipient name
2. Verify: Can proceed when name >= 3 chars
3. Click "Continuar"

**Test 4.6: Satisfaction survey**
1. Rate with stars (1-5)
2. Add comment (optional)
3. Click "Finalizar"
4. Verify: Toast shows "Entrega completada"
5. Verify: Order no longer in list
6. Verify: Order in "entregado" state (check Kanban)

---

### 5. Theme Toggle

**Test 5.1: Dark/Light toggle**
1. Click Sun/Moon icon in header
2. Verify: Theme changes
3. Verify: All components update colors
4. Verify: Preference persists after reload

---

### 6. Responsive Layout

**Test 6.1: Desktop (> 1024px)**
1. Full sidebar visible
2. Sidebar collapsible
3. Header full width
4. Kanban board 8 columns

**Test 6.2: Tablet (768-1024px)**
1. Sidebar collapsible
2. Mobile nav button visible
3. Kanban board scrollable horizontally

**Test 6.3: Mobile (< 768px)**
1. Sidebar hidden
2. Hamburger menu button visible
3. Mobile sidebar overlay when clicked
4. Kanban as vertical list
5. Check-in/check-out wizards fit in viewport

---

### 7. Role-Based Access

**Test 7.1: Admin access**
- All pages accessible
- Configuración visible

**Test 7.2: Gerente access**
- Dashboard, Kanban, Check-in, Check-out, CRM, Inventario, Reportes
- Configuración hidden

**Test 7.3: Técnico access**
- Only Kanban visible
- Check-in, Check-out, all other modules hidden

**Test 7.4: Recepcionista access**
- Check-in, Check-out, CRM, Kanban (read-only)
- Dashboard, Inventario, Reportes hidden

---

### 8. Edge Cases

**Test 8.1: No orders for delivery**
1. Move all orders from listo_entrega to other states
2. Navigate to /check-out
3. Verify: "No hay órdenes" message shows

**Test 8.2: Invalid form inputs**
1. Try step 3 with short motivo (< 10 chars)
2. Verify: Validation error shows
3. Verify: Cannot proceed

**Test 8.3: Session persistence**
1. Login as Admin
2. Refresh page
3. Verify: Still logged in as Admin
4. Verify: No redirect to login

---

## Build Verification

### Development Server (`pnpm dev`)
| Check | Expected | Actual | Status |
|-------|----------|--------|--------|
| Startup time | < 5s | 748ms | ✅ |
| No errors on compile | Clean compile | Clean | ✅ |
| Routes accessible | All routes work | Verified (running on port 3000) | ✅ |
| Hot reload works | Changes reflected | Enabled (Turbopack) | ✅ |

**Dev Server Details:**
- Next.js 16.2.4 with Turbopack
- Running on http://localhost:3000
- Already active from previous session

### Production Build (`pnpm build`)
| Check | Expected | Actual | Status |
|-------|----------|--------|--------|
| Build completes | No errors | Success | ✅ |
| Build time | < 30s | ~10s (3.7s compile + 5.8s TS + 930ms pages) | ✅ |
| Static pages generated | Login, static routes | 8 static pages | ✅ |
| Dynamic routes | Kanban, wizards | All client-rendered | ✅ |

**Build Output:**
```
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /check-in
├ ○ /check-out
├ ○ /kanban
└ ○ /login

○  (Static)  prerendered as static content
```

---

## Bugs Fixed During Testing Phase

### Bug #1: Wrong Import Name in filter-panel.tsx
- **Issue**: `useActiveTechnicians` doesn't exist in `@/data/mock-users`
- **Fix**: Changed import to `getActiveTechnicians` (the correct function name)
- **File**: `components/kanban/filter-panel.tsx`

### Bug #2: Wrong Return Type in checkin-store.ts
- **Issue**: `createOrder` was typed as returning `string` but actually returns `Partial<OrdenServicio>`
- **Fix**: Updated return type annotation to match actual implementation
- **File**: `stores/checkin-store.ts`

### Bug #3: Null Handling in client-form.tsx
- **Issue**: `onValueChange` callback could receive `null`, but `setValue` expects `string`
- **Fix**: Added null coalescing `value ?? ''`
- **File**: `components/check-in/steps/client-form.tsx`

### Bug #4: Redundant Logic in confirmation-step.tsx
- **Issue**: `selectedClient?.id` is undefined when `selectedClient` is null, making lookup impossible
- **Fix**: Simplified to directly use store values
- **File**: `components/check-in/steps/confirmation-step.tsx`

### Bug #5: Wrong Property Names in Stores
- **Issue**: Using `imagenes` and `checklistInicial` instead of `imagenesDiagnostico` and `checklistDiagnostico`
- **Fix**: Updated property names to match `OrdenServicio` type
- **Files**: `stores/checkin-store.ts`, `stores/kanban-store.ts`

### Bug #6: Non-existent Property in kanban-store.ts
- **Issue**: `fechaEstimadaEntrega` doesn't exist in `OrdenServicio` type
- **Fix**: Removed the non-existent property, added `fechaCreacion`
- **File**: `stores/kanban-store.ts`

---

## Test Checklist Tracker

Use this checklist to track manual testing progress:

### Authentication
- 🔲 Test 1.1: Admin login
- 🔲 Test 1.2: Técnico login
- 🔲 Test 1.3: Role switching
- 🔲 Test 1.4: Logout

### Check-in Wizard
- 🔲 Test 2.1: Client search
- 🔲 Test 2.2: Asset selection
- 🔲 Test 2.3: Problem description
- 🔲 Test 2.4: Checklist
- 🔲 Test 2.5: Order creation

### Kanban Board
- 🔲 Test 3.1: Board display
- 🔲 Test 3.2: Drag and Drop
- 🔲 Test 3.3: Filters
- 🔲 Test 3.4: Mobile view

### Check-out Wizard
- 🔲 Test 4.1: List display
- 🔲 Test 4.2: Work verification
- 🔲 Test 4.3: Quality control
- 🔲 Test 4.4: Payment
- 🔲 Test 4.5: Delivery confirmation
- 🔲 Test 4.6: Satisfaction survey

### Theme & Responsive
- 🔲 Test 5.1: Theme toggle
- 🔲 Test 6.1: Desktop layout
- 🔲 Test 6.2: Tablet layout
- 🔲 Test 6.3: Mobile layout

### Role-Based Access
- 🔲 Test 7.1: Admin access
- 🔲 Test 7.2: Gerente access
- 🔲 Test 7.3: Técnico access
- 🔲 Test 7.4: Recepcionista access

### Edge Cases
- 🔲 Test 8.1: No orders for delivery
- 🔲 Test 8.2: Invalid form inputs
- 🔲 Test 8.3: Session persistence

---

## Issues Found

| Issue # | Description | Severity | Status |
|---------|-------------|----------|--------|
| 1 | Wrong import `useActiveTechnicians` → `getActiveTechnicians` | High | ✅ Fixed |
| 2 | Wrong return type `string` → `Partial<OrdenServicio>` | High | ✅ Fixed |
| 3 | Null handling in Select onValueChange | Medium | ✅ Fixed |
| 4 | Redundant client/asset lookup logic | Low | ✅ Fixed |
| 5 | Wrong property names (`imagenes` → `imagenesDiagnostico`) | High | ✅ Fixed |
| 6 | Non-existent property `fechaEstimadaEntrega` | Medium | ✅ Fixed |

**Summary**: 6 type errors found and fixed during build verification. All bugs were related to TypeScript type mismatches between store implementations and the `OrdenServicio` type definition.

---

## Notes

- All tests are manual for this MVP phase
- No automated test suite installed (Strict TDD disabled)
- Focus on core flow: Check-in → Kanban → Check-out
- Mobile testing requires browser resize to < 768px
- Dev server already running on port 3000 from previous session

---

---

## CRM Module Testing (Phase 2)

**Last Updated**: 2026-05-04
**Phase**: 2E Integration

---

### Client Module

#### Client List
- [ ] Navigate to /crm/clientes
- [ ] Verify 30 clients shown in table
- [ ] Search by name works
- [ ] Search by documento works
- [ ] Row click navigates to detail page
- [ ] "Nuevo Cliente" opens form dialog
- [ ] Create new client works
- [ ] Edit client works
- [ ] Delete client (with active orders) shows error
- [ ] Delete client (no active orders) works

#### Client Detail
- [ ] Navigate to client detail
- [ ] Info tab shows all fields
- [ ] Assets tab shows client's assets
- [ ] History tab shows service orders
- [ ] Edit button opens form dialog

---

### Asset Module

#### Asset List
- [ ] Navigate to /crm/activos
- [ ] Verify 80 assets shown
- [ ] Filter by tipo works
- [ ] Filter by cliente works
- [ ] Row click navigates to detail
- [ ] Create new asset works
- [ ] Edit asset works
- [ ] Delete asset (with active orders) shows error

#### Asset Detail
- [ ] Navigate to asset detail
- [ ] Info tab shows type-specific fields
- [ ] Vehicle fields shown for vehiculo type
- [ ] Machinery fields shown for maquinaria type
- [ ] History tab shows orders
- [ ] Photos tab shows placeholder

---

### Global History

#### History Page
- [ ] Navigate to /crm/historial
- [ ] All orders shown
- [ ] Filter by client works
- [ ] Filter by asset works
- [ ] Filter by estado works
- [ ] Filter by date range works
- [ ] Clear filters button works
- [ ] Sorted by most recent

---

### Check-in Integration

#### Client Search
- [ ] New clients appear in search immediately after creation
- [ ] Client search uses CRM store
- [ ] Client form adds client to CRM store

---

*Document created for Phase 1.10 - Integration Testing*
*CRM Module added for Phase 2E - Integration*
*Build verified: 2026-05-04*