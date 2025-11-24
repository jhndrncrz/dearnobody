# Models & Data Layer

The `models/` directory is the brain of the application. It is organized by **Domain Entity** (e.g., `user`, `post`, `comment`). This structure centralizes all business logic, type definitions, and data transformations.

## Directory Structure

```text
models/
  └── entityName/        # e.g., user/
      ├── types.ts       # TypeScript Interfaces (Domain & UI)
      ├── mappers.ts     # Transformers (API -> UI)
      ├── validators.ts  # Zod/Yup schemas
      └── api.ts         # API calls specific to this entity (optional)
```

## Core Concepts

### 1. Types (`types.ts`)
We strictly separate "Remote" types (what the API/Database gives us) from "UI" types (what the application uses).

- **Remote Types:** Mirror the backend response or database schema exactly.
- **UI Types:** Optimized for the frontend. Dates are `Date` objects, numbers are formatted strings if needed, and structure is flat.

```ts
// types.ts

// What comes from the API
export interface UserRemote {
  id: number;
  first_name: string;
  last_name: string;
  created_at: string; // ISO Date string
  is_active: boolean;
}

// What the UI uses
export interface UserUI {
  id: string;
  fullName: string;
  joinedDate: Date; // JS Date object
  status: 'Active' | 'Inactive';
}
```

### 2. Mappers (`mappers.ts`)
Mappers are pure functions that transform `Remote` types into `UI` types. This layer acts as an anti-corruption layer, isolating the UI from backend schema changes.

- **Rule:** Components should generally consume `UI` types, not `Remote` types.
- **Benefit:** If the API changes `first_name` to `firstName`, you only update the mapper, not every component.

```ts
// mappers.ts
import type { UserRemote, UserUI } from './types';

export const mapUserToUI = (remote: UserRemote): UserUI => ({
  id: String(remote.id),
  fullName: `${remote.first_name} ${remote.last_name}`,
  joinedDate: new Date(remote.created_at),
  status: remote.is_active ? 'Active' : 'Inactive',
});
```

### 3. Validators (`validators.ts`)
Contains runtime validation logic, typically using libraries like **Zod**. These are used for:
- Validating form inputs.
- Validating API responses (optional but recommended).
- Validating route parameters.

```ts
// validators.ts
import { z } from 'zod';

export const userFormSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export type UserFormValues = z.infer<typeof userFormSchema>;
```

### 4. API (`api.ts`) (Optional)
Contains functions to fetch data for this specific entity.
- **Usage:** `getUser(id)`, `updateUser(data)`.
- **Return:** Should ideally return `UI` types by applying mappers internally.
