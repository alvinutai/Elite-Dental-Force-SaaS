# CLAUDE.md — Elite Dental Force SaaS

> This file provides context for AI assistants working in this repository.

## Project Overview

**Elite Dental Force SaaS** is a multi-tenant dental practice management platform. It provides dental offices with tools for patient management, appointment scheduling, billing/insurance, treatment planning, and staff administration — all delivered as a cloud-hosted SaaS product.

This is a greenfield project. The repository was initialized without starter code; all architecture, conventions, and implementation are being built from scratch.

---

## Tech Stack (Planned)

| Layer            | Technology                        |
| ---------------- | --------------------------------- |
| Language         | TypeScript (strict mode)          |
| Runtime          | Node.js (LTS)                     |
| Frontend         | Next.js (App Router)              |
| UI Components    | React, Tailwind CSS, shadcn/ui    |
| State Management | React Server Components + Zustand |
| Backend/API      | Next.js API Routes / Server Actions |
| Database         | PostgreSQL                        |
| ORM              | Prisma                            |
| Auth             | NextAuth.js (Auth.js v5)          |
| Payments         | Stripe                            |
| Email            | Resend                            |
| File Storage     | S3-compatible (AWS S3 / R2)       |
| Testing          | Vitest (unit), Playwright (e2e)   |
| Linting          | ESLint, Prettier                  |
| CI/CD            | GitHub Actions                    |
| Deployment       | Vercel                            |

---

## Directory Structure (Target)

```
/
├── CLAUDE.md                  # This file
├── README.md                  # Project readme
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── prisma/
│   ├── schema.prisma          # Database schema
│   ├── migrations/            # Prisma migrations
│   └── seed.ts                # Seed data
├── src/
│   ├── app/                   # Next.js App Router pages & layouts
│   │   ├── (auth)/            # Auth-related routes (login, register)
│   │   ├── (dashboard)/       # Authenticated dashboard routes
│   │   ├── api/               # API route handlers
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Landing page
│   ├── components/
│   │   ├── ui/                # shadcn/ui primitives
│   │   ├── forms/             # Form components
│   │   ├── layout/            # Header, sidebar, footer
│   │   └── features/          # Feature-specific components
│   ├── lib/
│   │   ├── db.ts              # Prisma client singleton
│   │   ├── auth.ts            # Auth configuration
│   │   ├── stripe.ts          # Stripe client
│   │   ├── email.ts           # Email client
│   │   ├── s3.ts              # File storage client
│   │   ├── utils.ts           # General utilities
│   │   └── validations/       # Zod schemas
│   ├── hooks/                 # Custom React hooks
│   ├── stores/                # Zustand stores
│   ├── types/                 # Shared TypeScript types
│   └── styles/
│       └── globals.css        # Tailwind directives + custom CSS
├── tests/
│   ├── unit/                  # Vitest unit tests
│   ├── integration/           # Integration tests
│   └── e2e/                   # Playwright end-to-end tests
├── public/                    # Static assets
├── .env.example               # Environment variable template
├── .eslintrc.cjs              # ESLint configuration
├── .prettierrc                # Prettier configuration
├── .github/
│   └── workflows/             # GitHub Actions CI/CD
└── docker-compose.yml         # Local dev PostgreSQL
```

---

## Key Concepts & Domain Model

### Multi-Tenancy

- Each **dental practice** is a tenant (called `Organization` in code).
- All data queries must be scoped to the current organization — never leak data across tenants.
- Use Prisma middleware or a `withOrgScope()` helper to enforce tenant isolation.

### Core Entities

| Entity             | Description                                         |
| ------------------ | --------------------------------------------------- |
| `Organization`     | A dental practice (tenant)                          |
| `User`             | A person with login credentials                     |
| `Role`             | Permission role (Owner, Admin, Dentist, Hygienist, Front Desk) |
| `Patient`          | A patient of the practice                           |
| `Appointment`      | A scheduled visit                                   |
| `Treatment`        | A dental procedure or treatment plan                |
| `Invoice`          | A billing record                                    |
| `InsuranceClaim`   | An insurance claim tied to a patient and treatment  |
| `Document`         | Uploaded files (X-rays, consent forms, etc.)        |
| `Subscription`     | The practice's SaaS subscription (Stripe)           |

### Role-Based Access Control (RBAC)

- Permissions are role-based, not user-based.
- Roles are scoped to an organization (a user may have different roles in different orgs).
- Always check permissions server-side. Client-side checks are for UI only.

---

## Development Workflow

### Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start local database
docker compose up -d

# Run migrations
npx prisma migrate dev

# Seed development data
npx prisma db seed

# Start dev server
npm run dev
```

### Scripts (Expected)

| Script              | Purpose                             |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Start Next.js dev server            |
| `npm run build`     | Production build                    |
| `npm run start`     | Start production server             |
| `npm run lint`      | Run ESLint                          |
| `npm run format`    | Run Prettier                        |
| `npm run test`      | Run Vitest unit tests               |
| `npm run test:e2e`  | Run Playwright e2e tests            |
| `npm run db:migrate`| Run Prisma migrations               |
| `npm run db:seed`   | Seed the database                   |
| `npm run db:studio` | Open Prisma Studio                  |

### Environment Variables

Key variables (see `.env.example` for full list):

```
DATABASE_URL=              # PostgreSQL connection string
NEXTAUTH_SECRET=           # Auth.js secret
NEXTAUTH_URL=              # App URL
STRIPE_SECRET_KEY=         # Stripe secret key
STRIPE_WEBHOOK_SECRET=     # Stripe webhook signing secret
RESEND_API_KEY=            # Email service key
S3_BUCKET=                 # File storage bucket
S3_REGION=                 # File storage region
S3_ACCESS_KEY_ID=          # File storage access key
S3_SECRET_ACCESS_KEY=      # File storage secret
```

---

## Coding Conventions

### TypeScript

- Use `strict: true` in tsconfig. No `any` types except when absolutely necessary (and comment why).
- Prefer `interface` for object shapes, `type` for unions/intersections.
- Use `as const` for literal objects where appropriate.
- Name types/interfaces in PascalCase. Prefix interfaces with nothing (no `I` prefix).

### React & Components

- Use **functional components** only. No class components.
- Name component files in PascalCase: `PatientCard.tsx`.
- Colocate component-specific types, hooks, and utilities with the component.
- Use `"use client"` directive only when the component genuinely needs client-side interactivity. Default to server components.
- Props interfaces go in the same file as the component, named `{ComponentName}Props`.

### File Naming

| Kind             | Convention                | Example                    |
| ---------------- | ------------------------- | -------------------------- |
| Components       | PascalCase `.tsx`         | `AppointmentCard.tsx`      |
| Utilities/lib    | camelCase `.ts`           | `formatDate.ts`            |
| Hooks            | camelCase with `use`      | `usePatients.ts`           |
| API routes       | `route.ts` in folder      | `app/api/patients/route.ts`|
| Prisma schema    | `schema.prisma`           | `prisma/schema.prisma`     |
| Tests            | `*.test.ts` / `*.test.tsx`| `PatientCard.test.tsx`     |
| Zod schemas      | camelCase `.ts`           | `patientSchema.ts`         |

### Imports

- Use path aliases: `@/` maps to `src/`.
- Group imports: React/Next → third-party → internal (`@/lib`, `@/components`) → relative.
- No barrel exports (`index.ts` re-exports) — import directly from the source file.

### API & Data Fetching

- Prefer **Server Actions** for mutations from React Server Components.
- Use **API Route Handlers** (`route.ts`) for webhooks, external integrations, and REST endpoints.
- Validate all inputs with **Zod** at the boundary (API routes, server actions).
- Return consistent error shapes: `{ error: string; details?: unknown }`.
- Use HTTP status codes correctly (201 for creation, 404 for not found, etc.).

### Database & Prisma

- Keep `schema.prisma` as the single source of truth for the data model.
- Use Prisma Client for all DB access — no raw SQL unless there's a strong performance reason.
- Always include `organizationId` in queries to enforce tenant isolation.
- Name models in PascalCase singular (`Patient`, not `Patients`).
- Use `@map` and `@@map` in Prisma to map to snake_case table/column names in PostgreSQL.

### Styling

- Use **Tailwind CSS** utility classes. Avoid writing custom CSS unless Tailwind can't express it.
- Use **shadcn/ui** for standard UI components (buttons, dialogs, tables, forms).
- Use CSS variables for theme colors defined in `globals.css`.
- Follow mobile-first responsive design.

### Error Handling

- Use `try/catch` at service boundaries. Don't over-catch.
- Log errors server-side with structured context (userId, orgId, action).
- Show user-friendly error messages on the frontend; never expose stack traces.
- Use Next.js `error.tsx` boundary files for route-level error handling.

### Testing

- Write unit tests for business logic, utilities, and Zod schemas.
- Write integration tests for API routes and server actions.
- Write e2e tests for critical user flows (login, booking appointment, creating patient).
- Name test files adjacent to their source or in the `tests/` directory.
- Use descriptive test names: `it("should reject appointment outside office hours")`.

---

## Security Considerations

- **HIPAA Awareness**: Dental patient data is health data. All PII/PHI must be handled with care.
- **Tenant Isolation**: Every database query must be scoped to the authenticated user's organization. This is the highest-priority security invariant.
- **Input Validation**: Validate and sanitize all user input server-side with Zod.
- **Authentication**: All dashboard routes and API endpoints require authentication. Check session on every request.
- **Authorization**: Check the user's role before allowing any mutation or data access.
- **Environment Secrets**: Never commit `.env` files. Use `.env.example` as a template.
- **No Sensitive Data in Client Bundles**: API keys, database credentials, and secrets must only exist in server-side code.
- **CSRF Protection**: Auth.js handles CSRF for session-based auth. API routes used by external clients should use API keys.

---

## Common Patterns

### Tenant-Scoped Query

```typescript
// Always scope queries to the organization
const patients = await prisma.patient.findMany({
  where: { organizationId: session.user.organizationId },
});
```

### Server Action with Validation

```typescript
"use server";

import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

const createPatientSchema = z.object({
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  dateOfBirth: z.string().date(),
  email: z.string().email().optional(),
});

export async function createPatient(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const parsed = createPatientSchema.safeParse(
    Object.fromEntries(formData)
  );
  if (!parsed.success) {
    return { error: "Invalid input", details: parsed.error.flatten() };
  }

  const patient = await prisma.patient.create({
    data: {
      ...parsed.data,
      organizationId: session.user.organizationId,
    },
  });

  return { data: patient };
}
```

### Protected API Route

```typescript
import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // ... handle request
}
```

---

## AI Assistant Guidelines

When working in this repository:

1. **Read before writing.** Always read existing files before modifying them.
2. **Respect tenant isolation.** Every data access must be scoped to the current organization. This is non-negotiable.
3. **Validate at boundaries.** All server actions and API routes must validate input with Zod.
4. **Keep it simple.** Don't over-abstract or add speculative features. Solve the current problem.
5. **Server-first.** Default to server components and server-side logic. Only use `"use client"` when interactivity requires it.
6. **Type everything.** No `any`. If a type is complex, define it in `src/types/`.
7. **Test critical paths.** Write tests for business logic and critical user flows.
8. **No secrets in code.** Use environment variables for all credentials and keys.
9. **Follow existing patterns.** Look at how similar features are implemented before creating new patterns.
10. **Atomic commits.** Make focused commits with clear messages describing what changed and why.
