# Manual Test Checklist - Phase 1.10

**Date**: 2026-05-04
**Tester**: Manual verification

---

## Quick Checklist (Copy & Mark as Done)

### Authentication Tests
- [ ] Test 1.1: Admin login works, redirects to Kanban
- [ ] Test 1.2: Técnico login shows only Kanban in sidebar
- [ ] Test 1.3: Role switching updates sidebar without reload
- [ ] Test 1.4: Logout clears localStorage and redirects to login

### Check-in Wizard Tests
- [ ] Test 2.1: Client search finds "Juan Pérez García"
- [ ] Test 2.2: Asset selection shows client's vehicles
- [ ] Test 2.3: Problem description validates min chars
- [ ] Test 2.4: Checklist items toggle correctly
- [ ] Test 2.5: Order created, toast shows, redirects to Kanban

### Kanban Board Tests
- [ ] Test 3.1: 8 columns display with orders
- [ ] Test 3.2: Drag and drop moves orders between columns
- [ ] Test 3.3: Search and technician filters work
- [ ] Test 3.4: Mobile view shows vertical list

### Check-out Wizard Tests
- [ ] Test 4.1: List shows orders in "listo_entrega"
- [ ] Test 4.2: Work verification step shows summary
- [ ] Test 4.3: Quality control checklist validates
- [ ] Test 4.4: Payment step calculates totals
- [ ] Test 4.5: Delivery confirmation requires recipient name
- [ ] Test 4.6: Final delivery updates order state

### Theme & Responsive Tests
- [ ] Test 5.1: Theme toggle (dark/light) persists after reload
- [ ] Test 6.1: Desktop (>1024px): full sidebar visible
- [ ] Test 6.2: Tablet (768-1024px): collapsible sidebar
- [ ] Test 6.3: Mobile (<768px): hamburger menu, vertical Kanban

### Role-Based Access Tests
- [ ] Test 7.1: Admin sees all menu items including Configuración
- [ ] Test 7.2: Gerente sees Dashboard, Kanban, Check-in/out, CRM, Inventario
- [ ] Test 7.3: Técnico only sees Kanban
- [ ] Test 7.4: Recepcionista sees Check-in/out, CRM, Kanban

### Edge Cases Tests
- [ ] Test 8.1: Empty check-out list shows "No hay órdenes"
- [ ] Test 8.2: Invalid form inputs show validation errors
- [ ] Test 8.3: Session persists after page refresh

---

## Build Verification Completed

| Test | Result |
|------|--------|
| Dev server startup | ✅ 748ms |
| Production build | ✅ ~10s total |
| TypeScript check | ✅ All errors fixed |
| Static pages | ✅ 8 pages generated |

---

## Bugs Fixed

1. ✅ Wrong import `useActiveTechnicians` → `getActiveTechnicians`
2. ✅ Wrong return type in checkin-store
3. ✅ Null handling in client-form
4. ✅ Redundant logic in confirmation-step
5. ✅ Wrong property names in stores
6. ✅ Non-existent property removed

---

## Next Steps

- Run manual tests in browser at http://localhost:3000
- Document any runtime issues found
- Consider adding automated tests (Vitest + Playwright) for Phase 2