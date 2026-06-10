# Intelligent Hospital Triage Queue

A real-time, type-safe emergency room clinical dashboard designed to monitor arriving patients, filter records by medical condition types, and instantly unlock department-specific triage fields for on-duty doctors.

---

## What I Learned & Mastered

- **Discriminated Unions in Healthcare Logic:** Grouped complex, distinct patient profiles (`TRAUMA`, `CARDIAC`, `PEDIATRIC`) under a single strict `Patient` union type contract, completely preventing property cross-contamination.
- **Reusable Type Predicates:** Wrote explicit custom type guards (`isCardiacPatient` and `isPediatricPatient`) to safely narrow incoming data streams at runtime.
- **Component-Level Context Switching:** Programmed an interactive React `useState` manager that dynamically swaps control sub-panels depending on the selected patient's specific medical category.
- **Tailwind UI Implementation:** Shifted away from inline styles to leverage utility-first Tailwind classes, creating a clean, modern UI grid and footer container while keeping markup readable.

---

## Code Highlight: Reusable Type Guards

To ensure clinical staff never misread pediatric fever readings on an adult cardiac patient, strict explicit type guards stand check over the application state:

```typescript
export function isCardiacPatient(each: Patient): each is CardiacPatient {
  return each.conditionType === "CARDIAC";
}
```
