# Imports & General Rules

## 1. Absolute Imports
Always use absolute imports configured in `tsconfig.json`. This makes moving files easier and keeps import statements clean.

- **Prefix:** `@/` maps to the root directory.

```ts
// Bad
import { Button } from '../../components/Button';

// Good
import { Button } from '@/components/Button';
```

## 2. Barrel Files (`index.ts`)
Use `index.ts` files to simplify imports from a directory.

- **Component Folders:** Every component folder MUST have an `index.ts` exporting the component.
- **Utility Folders:** Group related utilities in an `index.ts`.

```ts
// components/Button/index.ts
export * from './Button';
```

## 3. Naming Conventions

| Type | Convention | Example |
| :--- | :--- | :--- |
| **Directories** | PascalCase (Components), camelCase (others) | `UserCard/`, `utilities/` |
| **React Components** | PascalCase | `UserCard.tsx` |
| **Hooks** | camelCase, start with `use` | `useWindowSize.ts` |
| **Utilities** | camelCase | `formatDate.ts` |
| **Types/Interfaces** | PascalCase | `UserUI`, `ApiResponse` |
| **Constants** | UPPER_SNAKE_CASE | `MAX_RETRY_COUNT` |

## 4. General Best Practices

### No Logic in Pages
`app/page.tsx` files should primarily be composition layers. They fetch data (server-side) and pass it to Client Components. Avoid writing complex `useEffect` or state logic directly in page files.

### Strict Types
- **Avoid `any`:** Use `unknown` if the type is truly not known, and then narrow it.
- **Return Types:** Explicitly define return types for complex functions and API handlers.

### Comments
- **Why, not What:** Comment *why* a complex piece of logic exists, not *what* it does (the code should explain that).
- **JSDoc:** Use JSDoc `/** ... */` for shared utilities and components to provide hover documentation in VS Code.

### Dead Code
Delete unused code immediately. Do not comment it out. Git history is there if you need to recover it.
