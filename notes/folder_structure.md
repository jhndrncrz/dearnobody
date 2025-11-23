# Folder Structure

## /app
- follows the Next.js **app router** structure
- each **page** can have its own `_components`, `_hooks`, `_utilities`, etc. folders, for components, hooks, and utilities that are local for that page
- the `_components`, `_hooks`, and `_utilities` folder,  can be further grouped into **feature folders**
  - the structure of content within the `_components`, `_hooks`, and `_utilities` must be organized in the same manner as the corresponding folders in the root

## /components
- stores major reusable components, such as custom UI components (`Button`, `Card`, `Input`, etc.), layout components (`PageLayout`, `GridLayout`, `AppShellLayout`, etc.), and helper components (`IsAuthenticated`, `CanAccess`, etc.)
- can be further grouped into **feature folders**, such as `ui`, `general`, etc.
- all components must be organized as follows:
    - `[ComponentName]`
      - `index.ts` (for barrel exporting)
      - `[ComponentName].tsx`
      - `[ComponentName].types.ts`
      - `[ComponentName].test.tsx`
      - `[ComponentName].story.tsx`
      - `[ComponentName].module.css`
      - `[SubComponent1Name]`
        - ...
      - `[SubComponent2Name]`
        - ...

## /hooks
- stores major reusable hooks, such as custom UI hooks (`useResizeObserver`, etc.) and helper hooks (`useIsAuthenticated, useCanAccess`, etc.)
- can be further grouped into **feature folders**, such as `ui`, `auth`, `general`, etc.
- all hooks must be organized as follows:
    - `use[HookName]`
      - `index.ts` (for barrel exporting)
      - `use[HookName].ts`
      - `use[HookName].types.ts`
      - `use[HookName].test.ts`
      - `[helper1].ts`
      - `[helper2].ts`
- hooks CAN'T have subhooks, only one hook per folder!
- hooks can have helpers though

## /utilities
- stores various utilities
- can be further grouped into **feature folders**, such as `ui`, `test`
- all utilities must be organized as follows:
    - `[utilityName]`
      - `index.ts` (for barrel exporting)
      - `[utilityName].ts`
      - `[utilityName].types.ts`
      - `[utilityName].test.ts`
      - `[helper1].ts`
      - `[helper2].ts`
      - ...
- utilities CAN'T have subutilities, only one utility per folder!
- utilities can have helpers though