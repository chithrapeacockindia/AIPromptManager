# AI Prompt Manager

**Version** 1.0.0 — **Status** Development

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Problem Statement](#2-problem-statement)
3. [Project Objectives](#3-project-objectives)
4. [Features](#4-features)
5. [Technology Stack](#5-technology-stack)
6. [System Architecture](#6-system-architecture)
7. [Application Workflow](#7-application-workflow)
8. [Authentication Flow](#8-authentication-flow)
9. [CRUD Flow](#9-crud-flow)
10. [Database Design](#10-database-design)
11. [PostgreSQL Overview](#11-postgresql-overview)
12. [Drizzle ORM Overview](#12-drizzle-orm-overview)
13. [Better Auth Overview](#13-better-auth-overview)
14. [Folder Structure](#14-folder-structure)
15. [API Endpoints](#15-api-endpoints)
16. [UI Pages](#16-ui-pages)
17. [Component Architecture](#17-component-architecture)
18. [Routing Structure](#18-routing-structure)
19. [Database Relationships](#19-database-relationships)
20. [Installation Guide](#20-installation-guide)
21. [Environment Variables](#21-environment-variables)
22. [Running the Project](#22-running-the-project)
23. [Build Commands](#23-build-commands)
24. [Testing Checklist](#24-testing-checklist)
25. [Error Handling](#25-error-handling)
26. [Security Best Practices](#26-security-best-practices)
27. [Screenshots](#27-screenshots)
28. [Future Enhancements](#28-future-enhancements)
29. [Challenges Faced](#29-challenges-faced)
30. [Lessons Learned](#30-lessons-learned)
31. [Conclusion](#31-conclusion)

---

## 1. Project Overview

AI Prompt Manager is a full-stack SaaS application built with Next.js 16 and React 19 that allows users to create, organize, search, and manage AI prompts. The application provides a modern dashboard interface where users can store prompts with categories and tags, mark favorites, and quickly find the right prompt for any AI task.

The backend uses PostgreSQL via Neon (serverless) with Drizzle ORM for type-safe database operations. Authentication is handled by Better Auth, supporting both email/password and Google OAuth login.

---

## 2. Problem Statement

AI users — content creators, developers, marketers, and researchers — often accumulate hundreds of prompts across multiple AI tools (ChatGPT, Claude, Gemini, etc.). These prompts are scattered across notes, documents, browser tabs, and chat histories, making them difficult to find, reuse, and refine.

The key problems are:

- **No central repository** — Prompts live in silos across different tools and formats.
- **Poor discoverability** — Finding a specific prompt requires searching through notes or chat history.
- **No organization** — Without categories, tags, or favorites, prompt libraries become unmanageable at scale.
- **Difficult iteration** — Refining a prompt means losing track of previous versions or starting from scratch.

---

## 3. Project Objectives

| Objective | Description |
|-----------|-------------|
| Centralized storage | Store all AI prompts in a single, searchable database. |
| Organization system | Categorize and tag prompts for easy filtering and discovery. |
| Favorites | Bookmark frequently used prompts for quick access. |
| Full CRUD | Create, read, update, and delete prompts with instant UI feedback. |
| Authentication | Secure user accounts with email/password and Google OAuth. |
| Responsive UI | Fully functional on desktop, tablet, and mobile. |
| Type safety | End-to-end TypeScript with Zod validation on all data mutations. |

---

## 4. Features

| Feature | Details |
|---------|---------|
| **User Authentication** | Email/password registration and login, Google OAuth. |
| **Dashboard** | Overview stats (total prompts, categories, favorites), recent prompts. |
| **Prompt Management** | Create, edit, delete prompts with title, content, category, tags. |
| **Search** | Filter prompts by title or category in real time. |
| **Favorites** | Toggle favorite status per prompt with dedicated Favorites page. |
| **Categories** | Auto-generated category listing from user prompts. |
| **Responsive Design** | Mobile sidebar sheet, adaptive grid layouts. |
| **Toast Notifications** | Success/error feedback for all user actions. |

---

## 5. Technology Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Framework | Next.js | 16.2.10 | React framework with App Router |
| UI Library | React | 19.2.4 | Component-based UI |
| Styling | Tailwind CSS | 4.x | Utility-first CSS framework |
| UI Components | shadcn/ui | 4.13.0 (base-nova) | Headless UI primitives + styled components |
| Icons | Lucide React | 1.24.0 | SVG icon library |
| Database | PostgreSQL (Neon) | — | Serverless relational database |
| ORM | Drizzle ORM | 0.45.2 | Type-safe SQL ORM |
| Auth | Better Auth | 1.6.23 | Authentication library |
| Validation | Zod | 4.4.3 | Schema validation |
| Toasts | Sonner | 2.0.7 | Toast notification component |

> **Note on shadcn/v4:** This project uses shadcn's "base-nova" style, which is built on `@base-ui/react` (the successor to Radix Primitives). Components use `data-slot` attributes for scoped styling and `class-variance-authority` (CVA) for variant management.

---

## 6. System Architecture

```mermaid
graph TB
    subgraph Client["Browser (Client)"]
        LP[Landing Page]
        AP[Auth Pages<br/>Login / Register]
        DB[Dashboard]
        PF[Prompt Form<br/>Create / Edit]
    end

    subgraph NextJS["Next.js Server"]
        direction TB
        subgraph Routes["App Router"]
            P[Pages]
            API[API Routes]
            SA[Server Actions]
        end
        subgraph Middleware["Middleware"]
            PX[proxy.ts<br/>Route Protection]
        end
        subgraph Auth["Auth Layer"]
            BA[Better Auth Server<br/>src/lib/auth.ts]
        end
    end

    subgraph Database["Database Layer"]
        DZ[Drizzle ORM<br/>src/db/index.ts]
        PG[(Neon PostgreSQL)]
    end

    LP -->|/login, /register| AP
    AP -->|email/password or Google OAuth| BA
    BA --> DZ
    DZ --> PG

    DB -->|session check| BA
    DB -->|GET /api/prompts| API
    DB -->|createPrompt, updatePrompt,<br/>deletePrompt, toggleFavorite| SA
    API --> DZ
    SA --> DZ
    DZ --> PG

    PF --> SA
    PX -.->|cookie check| DB

    style Client fill:#f0f4ff,stroke:#4a7cff,stroke-width:2px
    style NextJS fill:#faf7ff,stroke:#8b5cf6,stroke-width:2px
    style Database fill:#f0fdf4,stroke:#16a34a,stroke-width:2px
```

**How data flows from the browser to the database:**

1. A user performs an action in the browser (loads a page, clicks a button, submits a form).
2. The request reaches the Next.js server which handles it based on the type of action:
   - **Page navigation** — The App Router serves the appropriate page component.
   - **Data fetch** — The `GET /api/prompts` API route executes a Drizzle query against PostgreSQL.
   - **Data mutation** — A server action (`createPrompt`, `updatePrompt`, etc.) validates input with Zod, runs the Drizzle query, and revalidates the cache.
3. Drizzle ORM translates the TypeScript query into SQL and sends it to Neon PostgreSQL.
4. The database returns the result, which flows back through the same path to update the UI.

---

## 7. Application Workflow

```mermaid
graph LR
    A[User visits site] --> B{Authenticated?}
    B -->|No| C[Landing Page]
    C --> D[Register / Login]
    D --> E[Redirect to Dashboard]

    B -->|Yes| E
    E --> F[View Stats & Recent Prompts]
    E --> G[Browse All Prompts]
    E --> H[Create New Prompt]
    E --> I[View Favorites]
    E --> J[Manage Categories]

    H --> K[Fill Form<br/>Title, Content,<br/>Category, Tags]
    K --> L[Submit]
    L --> M[Validate with Zod]
    M --> N[Insert into PostgreSQL]
    N --> O[Redirect to Dashboard]
    O --> F
```

---

## 8. Authentication Flow

### System

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant NextJS as Next.js Server
    participant BA as Better Auth
    participant DB as PostgreSQL

    User->>Browser: Click "Register" / "Login"
    Browser->>NextJS: POST /api/auth/[...all] (email + password)
    NextJS->>BA: auth.handler()
    BA->>DB: Check user / Create user
    DB-->>BA: User record
    BA-->>NextJS: Session token + cookie
    NextJS-->>Browser: Set `better-auth.session_token` cookie
    Browser->>NextJS: Request /dashboard (with cookie)
    NextJS->>BA: Verify session
    BA->>DB: Look up session
    DB-->>BA: Valid session
    BA-->>NextJS: Session data
    NextJS-->>Browser: Render dashboard
```

### How authentication works

Better Auth manages the full auth lifecycle:

1. **Registration** — User submits name, email, password to `signUp.email()`. Better Auth hashes the password, creates a `user` record and an `account` record (with `providerId: "email"`) in PostgreSQL.
2. **Login** — User submits email/password to `signIn.email()`. Better Auth verifies the password hash, creates a `session` record, and sets an HTTP-only cookie (`better-auth.session_token`).
3. **Session validation** — On subsequent requests, Better Auth reads the cookie, validates the session token against the database, and returns the user object.
4. **Route protection** — The `proxy.ts` middleware checks for the session cookie on dashboard routes. If missing, it redirects to `/login`.
5. **Logout** — `signOut()` deletes the session from the database and clears the cookie.

### Auth providers

| Provider | Type | Implementation |
|----------|------|----------------|
| Email/Password | Credential | `signIn.email()`, `signUp.email()` |
| Google OAuth | Social | `signIn.social({ provider: "google" })` |

---

## 9. CRUD Flow

```mermaid
sequenceDiagram
    actor User
    participant UI as React Component
    participant Action as Server Action
    participant Zod as Zod Validation
    participant DZ as Drizzle ORM
    participant DB as PostgreSQL

    Note over User,DB: CREATE
    User->>UI: Fill form & submit
    UI->>Action: createPrompt({ title, content, category, tags })
    Action->>Zod: Validate input schema
    Zod-->>Action: Parsed data
    Action->>Action: Get userId from session
    Action->>DZ: db.insert(prompt).values({...}).returning()
    DZ->>DB: INSERT INTO prompt ...
    DB-->>DZ: New prompt row
    DZ-->>Action: Return prompt
    Action->>Action: revalidatePath("/dashboard")
    Action-->>UI: Return created prompt

    Note over User,DB: READ
    UI->>Action: fetch("/api/prompts")
    Action->>Action: Get userId from session
    Action->>DZ: db.select().from(prompt).where(eq(userId))
    DZ->>DB: SELECT * FROM prompt WHERE user_id = ?
    DB-->>DZ: Prompt rows
    DZ-->>Action: Return prompts array
    Action-->>UI: JSON response

    Note over User,DB: UPDATE
    User->>UI: Edit form & submit
    UI->>Action: updatePrompt(id, { title, content, category, tags })
    Action->>Zod: Validate input
    Action->>DZ: db.update(prompt).set({...}).where(eq(id))
    DZ->>DB: UPDATE prompt SET ... WHERE id = ?
    DB-->>DZ: Updated prompt
    Action-->>UI: Return updated prompt

    Note over User,DB: DELETE
    User->>UI: Click delete icon
    UI->>UI: Show confirmation dialog
    User->>UI: Confirm
    UI->>Action: deletePrompt(id)
    Action->>DZ: db.delete(prompt).where(eq(id))
    DZ->>DB: DELETE FROM prompt WHERE id = ?
    DB-->>DZ: Deleted prompt
    Action-->>UI: Return deleted prompt
```

### How CRUD operations work

All CRUD operations follow a consistent server action pattern:

1. **Validation** — Every mutation action receives typed input that is validated with Zod before touching the database.
2. **Authorization** — Every action extracts the authenticated user's ID via `auth.api.getSession({ headers: await headers() })`. All queries filter by `userId` to ensure users can only access their own data.
3. **Database operation** — Drizzle ORM translates the TypeScript query into parameterized SQL, which is executed against PostgreSQL. Neon's serverless driver handles the HTTP connection.
4. **Cache revalidation** — After every mutation, `revalidatePath("/dashboard")` tells Next.js to re-fetch any cached data for the dashboard pages.
5. **UI feedback** — The client component calls `fetchPrompts()` to refresh the local state, and a toast notification confirms success or shows an error.

---

## 10. Database Design

### Tables Overview

| Table | Type | Purpose |
|-------|------|---------|
| `user` | Auth (Better Auth) | User accounts |
| `session` | Auth (Better Auth) | Login sessions |
| `account` | Auth (Better Auth) | OAuth accounts + password storage |
| `verification` | Auth (Better Auth) | Email verification codes |
| `prompt` | Application | User-created AI prompts |

### Schema Details

#### `user`

| Column | Type | Constraints |
|--------|------|-------------|
| `id` | `text` | Primary Key |
| `name` | `text` | NOT NULL |
| `email` | `text` | NOT NULL, UNIQUE |
| `emailVerified` | `boolean` | NOT NULL |
| `image` | `text` | Nullable |
| `createdAt` | `timestamp` | NOT NULL |
| `updatedAt` | `timestamp` | NOT NULL |

#### `session`

| Column | Type | Constraints |
|--------|------|-------------|
| `id` | `text` | Primary Key |
| `expiresAt` | `timestamp` | NOT NULL |
| `token` | `text` | NOT NULL, UNIQUE |
| `createdAt` | `timestamp` | NOT NULL |
| `updatedAt` | `timestamp` | NOT NULL |
| `ipAddress` | `text` | Nullable |
| `userAgent` | `text` | Nullable |
| `userId` | `text` | NOT NULL, FK → user.id, ON DELETE CASCADE |

#### `account`

| Column | Type | Constraints |
|--------|------|-------------|
| `id` | `text` | Primary Key |
| `accountId` | `text` | NOT NULL |
| `providerId` | `text` | NOT NULL |
| `userId` | `text` | NOT NULL, FK → user.id, ON DELETE CASCADE |
| `accessToken` | `text` | Nullable |
| `refreshToken` | `text` | Nullable |
| `idToken` | `text` | Nullable |
| `accessTokenExpiresAt` | `timestamp` | Nullable |
| `refreshTokenExpiresAt` | `timestamp` | Nullable |
| `scope` | `text` | Nullable |
| `password` | `text` | Nullable (hashed) |
| `createdAt` | `timestamp` | NOT NULL |
| `updatedAt` | `timestamp` | NOT NULL |

#### `verification`

| Column | Type | Constraints |
|--------|------|-------------|
| `id` | `text` | Primary Key |
| `identifier` | `text` | NOT NULL |
| `value` | `text` | NOT NULL |
| `expiresAt` | `timestamp` | NOT NULL |
| `createdAt` | `timestamp` | NOT NULL |

#### `prompt`

| Column | Type | Constraints |
|--------|------|-------------|
| `id` | `text` | Primary Key |
| `title` | `text` | NOT NULL |
| `content` | `text` | NOT NULL |
| `category` | `text` | Nullable |
| `tags` | `text[]` | Nullable (PostgreSQL array) |
| `isFavorite` | `boolean` | NOT NULL, DEFAULT false |
| `userId` | `text` | NOT NULL, FK → user.id, ON DELETE CASCADE |
| `createdAt` | `timestamp` | NOT NULL |
| `updatedAt` | `timestamp` | NOT NULL |

---

## 11. PostgreSQL Overview

PostgreSQL is an open-source relational database management system known for its reliability, feature richness, and SQL compliance.

### Why PostgreSQL for this project?

| Reason | Explanation |
|--------|-------------|
| **Relational model** | Prompts have clear relationships to users. Relational integrity is enforced with foreign keys. |
| **Array type** | The `tags` column uses PostgreSQL's native array type (`text[]`), avoiding the need for a separate join table. |
| **Neon serverless** | PostgreSQL can run serverlessly via Neon, which provides auto-scaling, branching, and a generous free tier. |
| **ACID compliance** | Transactions are atomic, consistent, isolated, and durable — critical for user data. |
| **Type-safe ORM** | Drizzle ORM generates TypeScript types directly from the PostgreSQL schema, eliminating runtime errors. |

### Connection

The project uses `@neondatabase/serverless` — an HTTP-based PostgreSQL driver designed for serverless environments. Unlike traditional TCP-based drivers, it uses connection pooling over HTTPS, making it suitable for Next.js serverless functions and edge runtimes.

```ts
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

const sql = neon(process.env.DATABASE_URL!);
export const db = drizzle(sql, { schema });
```

---

## 12. Drizzle ORM Overview

Drizzle ORM is a lightweight, type-safe SQL ORM for TypeScript. It maps database tables to TypeScript objects and generates precise SQL queries without the overhead of traditional ORMs.

### Why Drizzle ORM?

| Feature | Benefit |
|---------|---------|
| **Type inference** | Schema types are inferred directly from table definitions. No code generation step needed at runtime. |
| **SQL-like syntax** | Query building feels like writing SQL — `db.select().from(table).where(eq(column, value))`. |
| **Lightweight** | No large runtime. Drizzle is a thin wrapper over raw SQL. |
| **Migration support** | Drizzle Kit (`drizzle-kit`) generates SQL migration files from schema changes, giving full control over database evolution. |
| **Neon integration** | First-class support for `@neondatabase/serverless` via `drizzle-orm/neon-http`. |

### How a query works

```ts
// TypeScript (Drizzle ORM)
const prompts = await db
  .select()
  .from(prompt)
  .where(eq(prompt.userId, userId))
  .orderBy(prompt.createdAt);

// Generated SQL
SELECT * FROM prompt WHERE user_id = $1 ORDER BY created_at;

// Return type is automatically inferred
// prompts is typed as Prompt[] (the TypeScript type from the schema)
```

---

## 13. Better Auth Overview

Better Auth is a framework-agnostic authentication library for TypeScript, designed specifically for modern web frameworks like Next.js. It provides a complete auth system out of the box with minimal configuration.

### What it handles

| Feature | Implementation |
|---------|---------------|
| **Email/password auth** | Registration, login, password hashing (bcrypt). |
| **Social OAuth** | Google, GitHub, and other providers via `signIn.social()`. |
| **Session management** | Automatic session creation, cookie handling, expiration. |
| **Database integration** | Adapter pattern — Drizzle adapter maps auth operations to PostgreSQL. |
| **API handlers** | `toNextJsHandler()` exposes all auth routes via a single catch-all API route. |
| **React hooks** | `useSession()` provides the current user to client components. |

### Architecture

```
Better Auth
├── Server (src/lib/auth.ts)
│   └── Configures auth with database adapter + providers
├── Client (src/lib/auth-client.ts)
│   └── Browser SDK for signIn, signUp, signOut, useSession
└── API Route (app/api/auth/[...all]/route.ts)
    └── Catch-all handler delegates to better-auth's routing
```

Better Auth generates its own routes internally. The `[...all]` catch-all route captures all requests under `/api/auth/` and passes them to the Better Auth handler, which routes them internally:

| Route | Purpose |
|-------|---------|
| `POST /api/auth/sign-in/email` | Email/password login |
| `POST /api/auth/sign-up/email` | Email/password registration |
| `POST /api/auth/sign-out` | Logout |
| `GET /api/auth/session` | Get current session |
| `GET /api/auth/oauth2/callback` | OAuth callback (Google, etc.) |

---

## 14. Folder Structure

```
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth route group (login, register)
│   │   ├── layout.tsx
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── api/
│   │   ├── auth/[...all]/route.ts    # Better Auth handler
│   │   └── prompts/route.ts          # GET /api/prompts
│   ├── dashboard/
│   │   ├── [id]/edit/page.tsx        # Edit prompt
│   │   ├── categories/page.tsx       # Categories listing
│   │   ├── collections/page.tsx      # Collections (placeholder)
│   │   ├── favorites/page.tsx        # Favorites
│   │   ├── new/page.tsx              # Create prompt
│   │   ├── prompts/page.tsx          # All prompts with search
│   │   ├── layout.tsx                # Dashboard layout (sidebar + header)
│   │   └── page.tsx                  # Dashboard home (stats + recent)
│   ├── globals.css                   # Tailwind theme + global styles
│   ├── layout.tsx                    # Root layout (fonts, Toaster)
│   └── page.tsx                      # Landing page
├── components/
│   ├── ui/                           # shadcn/ui components (15 files)
│   │   ├── avatar.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── checkbox.tsx
│   │   ├── command.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── input.tsx
│   │   ├── input-group.tsx
│   │   ├── label.tsx
│   │   ├── separator.tsx
│   │   ├── sheet.tsx
│   │   ├── table.tsx
│   │   └── textarea.tsx
│   ├── delete-prompt-dialog.tsx      # Delete confirmation dialog
│   ├── pricing-section.tsx           # Pricing cards
│   └── prompt-form.tsx               # Create/Edit form
├── drizzle/                          # Drizzle Kit migrations
│   ├── meta/
│   │   ├── 0000_snapshot.json
│   │   └── _journal.json
│   └── 0000_conscious_red_wolf.sql   # Initial migration
├── lib/
│   └── utils.ts                      # cn() utility
├── public/                           # Static assets
├── src/
│   ├── actions/
│   │   └── prompts.ts                # Server actions (CRUD + toggleFavorite)
│   ├── db/
│   │   ├── index.ts                  # DB connection (Neon + Drizzle)
│   │   └── schema.ts                 # All table definitions
│   └── lib/
│       ├── auth-client.ts            # Better Auth browser SDK
│       └── auth.ts                   # Better Auth server config
├── .env                              # Environment variables
├── components.json                   # shadcn/ui config
├── drizzle.config.ts                 # Drizzle Kit config
├── next.config.ts                    # Next.js config
├── package.json
├── postcss.config.mjs                # PostCSS + Tailwind v4
├── proxy.ts                          # Route protection middleware
└── tsconfig.json
```

---

## 15. API Endpoints

| Method | Endpoint | Auth Required | Purpose |
|--------|----------|---------------|---------|
| `GET` | `/api/auth/[...all]` | Varies | Better Auth internal routing |
| `POST` | `/api/auth/[...all]` | Varies | Better Auth internal routing |
| `GET` | `/api/prompts` | Yes | Fetch all prompts for authenticated user |

### Server Actions (not REST endpoints)

| Function | Parameters | Purpose |
|----------|-----------|---------|
| `createPrompt` | `{ title, content, category?, tags? }` | Create a new prompt |
| `updatePrompt` | `id, { title, content, category?, tags? }` | Update an existing prompt |
| `toggleFavorite` | `id` | Toggle favorite status |
| `deletePrompt` | `id` | Delete a prompt |

---

## 16. UI Pages

| Route | Page | Type | Description |
|-------|------|------|-------------|
| `/` | Landing Page | Client | Marketing page with hero, features, pricing, FAQ |
| `/login` | Login | Client | Email/password login + Google OAuth |
| `/register` | Register | Client | Registration form + Google OAuth |
| `/dashboard` | Dashboard | Client | Stats cards + recent prompts table |
| `/dashboard/prompts` | My Prompts | Client | Full prompts table with search |
| `/dashboard/new` | New Prompt | Server | Create prompt form |
| `/dashboard/[id]/edit` | Edit Prompt | Server | Edit prompt form (pre-filled) |
| `/dashboard/categories` | Categories | Client | Category cards from user prompts |
| `/dashboard/collections` | Collections | Client | Placeholder page |
| `/dashboard/favorites` | Favorites | Client | Card grid of favorited prompts |

---

## 17. Component Architecture

### Custom Components

```
PromptForm (components/prompt-form.tsx)
├── Form inputs: title, content (textarea), category, tags
├── Uses createPrompt / updatePrompt server actions
├── Redirects to /dashboard on success
└── Accepts optional initialData for edit mode

DeletePromptDialog (components/delete-prompt-dialog.tsx)
├── Wraps shadcn Dialog primitives
├── Trash2Icon trigger with data-tooltip="Delete Prompt"
├── Confirmation title + description
└── Calls onDelete callback on confirm

PricingSection (components/pricing-section.tsx)
├── Maps over plans array (Free, Pro, Team)
├── PricingCard sub-component
├── Popular badge on Pro plan
└── CTA buttons link to /register
```

### State Management Pattern

The project uses React's built-in state management — no Redux, Zustand, or Context API for data. The pattern is:

1. **Server actions** handle all mutations and cache invalidation.
2. **`fetchPrompts()` callback** in each client component re-fetches data after mutations.
3. **`useState`** holds the fetched data locally in each page component.
4. **`revalidatePath("/dashboard")** tells Next.js to refresh any server-cached page data.

---

## 18. Routing Structure

```mermaid
graph TB
    subgraph AppRouter["App Router"]
        direction TB
        R["/ (Root Layout)"]
        subgraph Landing["Landing Page"]
            LP["/page.tsx"]
        end
        subgraph AuthGroup["(auth) Route Group"]
            LL["layout.tsx"]
            L["/login/page.tsx"]
            Rg["/register/page.tsx"]
        end
        subgraph Dashboard["Dashboard"]
            DL["layout.tsx<br/>Sidebar + Header"]
            DH["/dashboard/page.tsx"]
            DP["/dashboard/prompts/page.tsx"]
            DN["/dashboard/new/page.tsx"]
            DE["/dashboard/[id]/edit/page.tsx"]
            DC["/dashboard/categories/page.tsx"]
            DCo["/dashboard/collections/page.tsx"]
            DF["/dashboard/favorites/page.tsx"]
        end
    end

    subgraph Middleware["Middleware (proxy.ts)"]
        M["Route Protection"]
    end

    LL -->|login| L
    LL -->|register| Rg
    DL -->|home| DH
    DL -->|my prompts| DP
    DL -->|new| DN
    DL -->|edit| DE
    DL -->|categories| DC
    DL -->|collections| DCo
    DL -->|favorites| DF

    Dashboard -.->|protected by| M
```

---

## 19. Database Relationships

```mermaid
erDiagram
    user ||--o{ session : "has many"
    user ||--o{ account : "has many"
    user ||--o{ prompt : "owns"

    user {
        text id PK
        text name
        text email UK
        boolean emailVerified
        text image
        timestamp createdAt
        timestamp updatedAt
    }

    session {
        text id PK
        timestamp expiresAt
        text token UK
        timestamp createdAt
        timestamp updatedAt
        text ipAddress
        text userAgent
        text userId FK
    }

    account {
        text id PK
        text accountId
        text providerId
        text userId FK
        text accessToken
        text refreshToken
        text idToken
        timestamp accessTokenExpiresAt
        timestamp refreshTokenExpiresAt
        text scope
        text password
        timestamp createdAt
        timestamp updatedAt
    }

    verification {
        text id PK
        text identifier
        text value
        timestamp expiresAt
        timestamp createdAt
    }

    prompt {
        text id PK
        text title
        text content
        text category
        text[] tags
        boolean isFavorite
        text userId FK
        timestamp createdAt
        timestamp updatedAt
    }
```

### Relationship Rules

- **user → prompt**: One-to-many. A user can have many prompts. Deleting a user cascades to delete all their prompts.
- **user → session**: One-to-many. A user can have many active sessions (multiple devices/browsers).
- **user → account**: One-to-many. A user can have multiple accounts (email + Google OAuth linked to the same user).
- All foreign keys use `ON DELETE CASCADE` — deleting a user removes all associated data.

---

## 20. Installation Guide

### Prerequisites

- **Node.js** >= 18 (recommended: 20+)
- **npm** or **pnpm**
- A **Neon PostgreSQL** database (free tier at neon.tech)
- A **Google OAuth** client ID (optional, for social login)

### Steps

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd ai-prompt-manager
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the project root with the following variables (see [Section 21](#21-environment-variables)).

4. **Run database migrations**

   ```bash
   pnpm dlx drizzle-kit migrate
   # or
   npx drizzle-kit migrate
   ```

5. **Start the development server**

   ```bash
   pnpm dev
   # or
   npm run dev
   ```

6. **Open the application**

   Navigate to [http://localhost:3000](http://localhost:3000).

---

## 21. Environment Variables

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `DATABASE_URL` | Yes | Neon PostgreSQL connection string | `postgresql://user:pass@host/neondb?sslmode=require` |
| `BETTER_AUTH_SECRET` | Yes | Secret key for signing session tokens | 64-character hex string |
| `BETTER_AUTH_URL` | Yes | Base URL of the application | `http://localhost:3000` |

### Generating a Better Auth secret

```bash
openssl rand -hex 32
# or use any 64-character hex string
```

---

## 22. Running the Project

```bash
# Development server with hot reload
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start

# Lint codebase
pnpm lint
```

The development server runs at **http://localhost:3000**.

---

## 23. Build Commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server with hot module replacement |
| `pnpm build` | Create an optimized production build |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run ESLint across the codebase |
| `pnpm dlx drizzle-kit generate` | Generate a new migration from schema changes |
| `pnpm dlx drizzle-kit migrate` | Apply pending migrations to the database |
| `pnpm dlx drizzle-kit studio` | Launch Drizzle Studio (GUI database browser) |

---

## 24. Testing Checklist

### Authentication

- [ ] User can register with email and password.
- [ ] User can log in with email and password.
- [ ] User can log in with Google OAuth.
- [ ] User can log out.
- [ ] Session persists across page refreshes.
- [ ] Unauthenticated users are redirected to `/login` from dashboard routes.
- [ ] Authenticated users are redirected to `/dashboard` from login/register pages.

### Prompt CRUD

- [ ] User can create a prompt with title, content, category, and tags.
- [ ] User can view all their prompts in the table.
- [ ] User can search prompts by title or category.
- [ ] User can edit a prompt (pre-filled form, saves changes).
- [ ] User can delete a prompt (confirmation dialog, toast on success).
- [ ] Each user only sees their own prompts.

### Favorites

- [ ] Heart icon toggles favorite status.
- [ ] Toast shows "Added to Favorites" / "Removed from Favorites".
- [ ] Favorites page shows only favorited prompts.
- [ ] Dashboard stat card shows correct favorite count.
- [ ] Empty state shows "No favorite prompts yet" with browse button.

### UI / Responsiveness

- [ ] Sidebar collapses on mobile (hamburger menu).
- [ ] Landing page renders correctly on mobile, tablet, and desktop.
- [ ] Tables are horizontally scrollable on small screens.
- [ ] Pricing cards stack in 1 column on mobile, 2 on tablet, 3 on desktop.
- [ ] All modals and dialogs close on backdrop click.

---

## 25. Error Handling

| Scenario | Handling |
|----------|----------|
| Unauthenticated API request | Returns `401 Unauthorized` JSON response |
| Unauthenticated server action | Throws `"Unauthorized"` error |
| Prompt not found (update/delete) | Throws `"Prompt not found"` error |
| Invalid form data | Zod validation rejects with error details |
| Network error on fetch | Caught silently (empty state shown) |
| Database connection failure | Propagates as unhandled error (500) |

### Error handling pattern

```ts
// Server action
export async function deletePrompt(id: string) {
  const userId = await getUserId(); // throws "Unauthorized" if no session

  const [deleted] = await db
    .delete(prompt)
    .where(eq(prompt.id, id))
    .returning();

  if (!deleted) throw new Error("Prompt not found");
  revalidatePath("/dashboard");
  return deleted;
}

// Client component
const handleDelete = async (id: string, title: string) => {
  try {
    await deletePrompt(id);
    toast.success(`"${title}" deleted`);
    fetchPrompts();
  } catch {
    toast.error("Failed to delete prompt");
  }
};
```

---

## 26. Security Best Practices

| Practice | Implementation |
|----------|---------------|
| **Password hashing** | Better Auth hashes passwords with bcrypt before storing. |
| **HTTP-only cookies** | Session tokens are stored in HTTP-only cookies (inaccessible to JavaScript). |
| **Input validation** | All user input is validated with Zod before touching the database. |
| **SQL injection prevention** | Drizzle ORM generates parameterized queries — user input is never concatenated into SQL strings. |
| **Authorization checks** | Every server action verifies `userId` from the session. All queries filter by `userId`. |
| **Foreign key cascades** | `ON DELETE CASCADE` ensures user data is cleaned up on account deletion. |
| **Route protection** | `proxy.ts` middleware blocks unauthenticated access to dashboard routes. |

### What's not implemented (next steps)

- Rate limiting on auth endpoints.
- CSRF protection (Next.js provides some via Server Actions).
- Audit logging for prompt mutations.
- Email verification for new accounts.

---

## 27. Screenshots

> *Screenshots will be added here.*
>
> Suggested captures:
> 1. Landing page (hero section)
> 2. Login / Register page
> 3. Dashboard with stats and recent prompts
> 4. My Prompts table with search
> 5. Create/Edit prompt form
> 6. Favorites page
> 7. Mobile dashboard (sidebar sheet open)
> 8. Delete confirmation dialog

---

## 28. Future Enhancements

| Enhancement | Description | Priority |
|-------------|-------------|----------|
| **Collections** | Group prompts into named collections. Database schema exists conceptually but is not implemented. | High |
| **AI Output Preview** | Send prompts to an AI model and preview the response within the app. | High |
| **Version History** | Track changes to prompts over time with diff view. | Medium |
| **Export** | Export prompts as JSON, CSV, or Markdown. | Medium |
| **Team Sharing** | Share prompts and collections with other users. | Medium |
| **API Key Management** | Store API keys for OpenAI, Anthropic, etc. for AI preview. | Low |
| **Dark Mode** | Add a dark theme toggle. | Low |
| **Keyboard Shortcuts** | Quick actions via keyboard (Ctrl+K command palette). | Low |

---

## 29. Challenges Faced

### 1. shadcn v4 with Base UI

The project uses shadcn's newer "base-nova" style which relies on `@base-ui/react` instead of the more common Radix Primitives. Documentation for this style is less mature, and some component patterns differ from the widely documented shadcn v3 approach. The `data-slot` attribute pattern and `render` prop for polymorphic components required additional learning.

### 2. Tailwind CSS v4 Configuration

Tailwind v4 moves configuration from `tailwind.config.js` to CSS-based `@theme` directives. This is a significant shift from v3, and some v3 patterns around arbitrary values and `:hover` variants don't translate directly. The project also uses `tw-animate-css` for animation utilities instead of `tailwindcss-animate`.

### 3. Better Auth with Drizzle Adapter

Better Auth's Drizzle adapter requires the schema to use exact column names and types expected by Better Auth (snake_case for database, camelCase in TypeScript). Mismatches between the adapter's expectations and custom schema definitions caused initial migration failures.

### 4. Server Actions vs API Routes

Deciding when to use Server Actions (for mutations) vs API Routes (for reads) required establishing a clear pattern. The current approach uses Server Actions for all mutations and API Routes for data fetching, which works well but doubles the access pattern surface area.

### 5. Neon Serverless Connection

Neon's HTTP-based driver requires connection pooling over HTTPS, which differs from traditional PostgreSQL connections. Environment variables need `sslmode=require` and the driver must be `@neondatabase/serverless` rather than `pg` or `@neondatabase/pg`.

---

## 30. Lessons Learned

1. **Start with the schema** — Defining the database schema first with Drizzle forces clarity on data relationships before writing any UI code. The prompt table's `userId` foreign key shaped every authorization decision.

2. **Server Actions simplify mutations** — Next.js Server Actions eliminate the need for custom API endpoints for create/update/delete operations. The `"use server"` directive handles serialization, and `revalidatePath()` handles cache invalidation.

3. **Better Auth reduces auth boilerplate** — Implementing email/password and OAuth from scratch would take weeks. Better Auth handles sessions, cookies, password hashing, and provider management in ~20 lines of configuration.

4. **Client components need data fetching patterns** — Because dashboard pages are client components (needed for interactivity), each page manages its own `useState` + `fetchPrompts()` pattern. A shared hook or context could DRY this up as the app grows.

5. **Type safety cascades** — Zod validation on server actions, Drizzle's inferred types for queries, and TypeScript's strict mode create a safety net where a compile error catches a bug that would otherwise be a runtime exception.

6. **Tailwind v4 is a paradigm shift** — Moving from JavaScript config to CSS-based `@theme` is cleaner but requires rethinking how custom values and plugins work. The `@theme inline` directive is powerful but has different semantics than v3's `extend`.

---

## 31. Conclusion

AI Prompt Manager demonstrates a modern full-stack architecture using Next.js 16, React 19, and PostgreSQL with Drizzle ORM. The application provides a solid foundation for prompt management with authentication, CRUD operations, favorites, and search.

The architecture follows current best practices: Server Components for data fetching, Server Actions for mutations, client components only where interactivity is needed, and a type-safe data layer that spans from the database schema to the UI components.

The application is production-ready for personal or small-team use. The tech stack — Neon PostgreSQL on a serverless plan, Next.js on Vercel, and minimal dependencies — keeps hosting costs low while maintaining professional-grade tooling and developer experience.

---

*Documentation generated for AI Prompt Manager v1.0.0*
