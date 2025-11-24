# Component Architecture

Components are organized using the **Co-location Pattern**. Every component gets its own folder containing all related files. This makes components portable, easy to test, and easy to maintain.

## Directory Structure

```text
components/
  └── ComponentName/
      ├── ComponentName.tsx         # Logic & JSX
      ├── ComponentName.module.css  # Scoped Styles
      ├── ComponentName.story.tsx   # Storybook documentation
      ├── ComponentName.test.tsx    # Unit Tests
      └── index.ts                  # Public Export
```

## File Responsibilities

### `ComponentName.tsx`
The main component file.
- **Exports:** Named export matching the component name.
- **Props:** Define the `Props` interface directly above the component.
- **Content:** Contains the JSX structure and component-specific logic (hooks).

### `ComponentName.module.css`
CSS Modules file for component-specific styles.
- **Usage:** Import as `classes` or `styles`.
- **Naming:** Use camelCase for class names to match JS property access.

### `ComponentName.story.tsx`
Storybook stories for visual testing and documentation.
- **Usage:** Define various states of the component (e.g., Default, Loading, Error).

### `ComponentName.test.tsx`
Unit tests for the component.
- **Tooling:** Jest + React Testing Library.
- **Focus:** Test behavior and user interactions, not implementation details.

### `index.ts`
The barrel file for the component.
- **Content:** `export * from './ComponentName';`
- **Purpose:** Allows importing as `import { ComponentName } from '@/components/ComponentName'` instead of `.../ComponentName/ComponentName`.

## Best Practices

### 1. Naming Conventions
- **Folders:** PascalCase (e.g., `UserCard`).
- **Files:** PascalCase matching the component name.
- **Components:** PascalCase.

### 2. Props Interface
- **Definition:** Define `interface ComponentNameProps` immediately before the component function.
- **Separation:** Props should define *what the UI needs*, not necessarily match the API response 1:1. Avoid extending Domain Models directly if the component only needs a subset of data or if the data might come from different sources.

```tsx
// Good
interface UserCardProps {
  name: string;
  role: string;
  onEdit: () => void;
}

export function UserCard({ name, role, onEdit }: UserCardProps) { ... }
```

### 3. Exports
- Use **Named Exports** exclusively.
- Avoid `export default`. This ensures consistent naming across the codebase when importing.

### 4. Composition
- Break down large components into smaller sub-components.
- If a sub-component is *only* used by the parent, place it in a `_components` folder inside the parent's folder, or just alongside it if it's very simple.
