# Testing

We prioritize **Unit Testing** for components and utilities to ensure reliability.

## Tooling
- **Runner:** Jest
- **Environment:** JSDOM
- **Utilities:** `@testing-library/react`, `@testing-library/user-event`

## Structure
Tests are co-located with the code they test.
- Components: `ComponentName.test.tsx` inside `components/ComponentName/`
- Utilities: `utilityName.test.ts` inside `utilities/...`

## Testing Principles

### 1. Test Behavior, Not Implementation
Avoid testing internal state or private methods. Test what the user sees and interacts with.

- **Bad:** `expect(component.state.isOpen).toBe(true)`
- **Good:** `expect(screen.getByRole('dialog')).toBeVisible()`

### 2. Use `user-event`
Prefer `userEvent` over `fireEvent` as it more closely simulates real user interactions (e.g., triggering focus, keydown events).

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginForm } from './LoginForm';

test('submits form with valid data', async () => {
  const user = userEvent.setup();
  render(<LoginForm />);

  await user.type(screen.getByLabelText(/email/i), 'test@example.com');
  await user.click(screen.getByRole('button', { name: /submit/i }));

  expect(screen.getByText(/success/i)).toBeInTheDocument();
});
```

### 3. Mocks
- **External Modules:** Mock external libraries or API calls that are not the focus of the test.
- **Data:** Use factory functions to generate mock data for props, rather than hardcoding large objects in every test file.

### 4. Snapshot Testing
Use snapshots sparingly. They are useful for detecting unintended UI changes but can become brittle if overused. Prefer explicit assertions.
