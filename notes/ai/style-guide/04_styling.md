# Styling

We use a combination of **CSS Modules** and **Mantine** component library features for styling.

## 1. CSS Modules
Used for component-specific styles that require custom CSS beyond what utility props can provide.

- **File Extension:** `*.module.css`
- **Location:** Co-located with the component.
- **Naming:** Use `camelCase` for class names.
- **Usage:**
    ```tsx
    import classes from './MyComponent.module.css';

    <div className={classes.container}>...</div>
    ```

## 2. Mantine Style Props
For layout, spacing, and typography, prefer using Mantine's style props directly on components. This reduces the need for creating separate CSS files for trivial styles.

- **Margins/Padding:** `m`, `p`, `mt`, `mb`, `px`, `py`, etc.
- **Colors:** `c="dimmed"`, `bg="blue.1"`.
- **Typography:** `fw={500}`, `fz="sm"`.

```tsx
// Good
<Group justify="space-between" mt="md">
  <Text fw={500}>Title</Text>
  <Badge color="pink">New</Badge>
</Group>
```

## 3. Theming
We use Mantine's theme object to define global variables like colors, fonts, and spacing.

- **Location:** `utilities/ui/theme/theme.ts` (or similar).
- **CSS Variables:** Mantine exposes theme variables as CSS variables (e.g., `--mantine-color-blue-6`).
- **Dark Mode:** Use the `light-dark()` CSS function or Mantine's `dark` mixins to handle color schemes natively in CSS modules.

```css
/* MyComponent.module.css */
.card {
  background-color: light-dark(var(--mantine-color-white), var(--mantine-color-dark-6));
  border: 1px solid light-dark(var(--mantine-color-gray-2), var(--mantine-color-dark-4));
}
```

## 4. Global Styles
Global styles (resets, font imports) should be minimal and located in `app/globals.css` or `styles/global.css`.
