# Barrel Exporting

## Feature Folders
- NEVER barrel export from feature folders

## For `_components`, `_hooks`, `_utilities`
- regardless of whether root or in specific page, DO NOT BARREL EXPORT

## For Components
- for a given component with the following structure:
    - `[ComponentName]`
      - `index.ts` (for barrel exporting)
      - `ComponentName.tsx`
      - `ComponentName.types.ts`
      - `ComponentName.test.tsx`
      - `ComponentName.story.tsx`
      - `ComponentName.module.css`
      - [SubComponent1Name]
        - ...
      - [SubComponent2Name]
        - ...
- barrel export from the deepest component all the way up, such that all parts of a component can be imported just from its parent-most component

## For Hooks
- barrel export normally

## For Utilities
- barrel export normally