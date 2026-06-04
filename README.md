# ticktock — Timesheet Management

A small SaaS-style timesheet management app built for the TenTwenty front-end
technical assessment. It implements the full flow from the Figma design: a
login screen, a dashboard listing weekly timesheets, a per-week detail view, and
an add/edit entry modal — all backed by internal API routes over mock data.

- **Live demo:** _<add your Vercel URL here>_
- **Design:** TenTwenty Frontend Exam 2026 — Technical Dashboard (Figma)

---

## Tech stack

| Concern | Choice |
|---|---|
| Framework | **Next.js 16** (App Router) |
| Language | **TypeScript** |
| Styling | **Tailwind CSS v4** (design tokens in `globals.css`) |
| Auth | **NextAuth / Auth.js v5** (Credentials provider, JWT session) |
| Data fetching | Internal **Route Handlers** + a small typed `fetch` client + custom hooks |
| Testing | **Vitest** + **React Testing Library** |
| Font | **Inter** (via `next/font`) |
| Deploy | **Vercel** |

No UI component library — every component is hand-built with Tailwind to match
the design precisely.

---

## Getting started

### Prerequisites
- Node.js 18.18+ (Node 20/22 recommended)
- npm

### 1. Install
```bash
npm install
```

### 2. Environment
Create `.env.local` (an example is provided):
```bash
cp .env.example .env.local
```
Then set a secret (used to sign the session JWT):
```bash
npx auth secret        # writes AUTH_SECRET into .env.local
# or: openssl rand -base64 32
```

### 3. Run
```bash
npm run dev
```
Open http://localhost:3000 — you'll be redirected to `/login`.

### Demo credentials
| Email | Password |
|---|---|
| `john.doe@example.com` | `password123` |
| `jane.smith@example.com` | `password123` |

### Other scripts
```bash
npm run build       # production build
npm run start       # run the production build
npm run lint        # ESLint
npm run typecheck   # tsc --noEmit
npm test            # run the unit/component tests
npm run test:watch  # watch mode
```

---

## Project structure

```
src/
├── app/
│   ├── layout.tsx                # root layout (Inter font, SessionProvider)
│   ├── page.tsx                  # redirects to /dashboard
│   ├── login/page.tsx            # login screen (redirects out if signed in)
│   ├── dashboard/
│   │   ├── layout.tsx            # navbar + footer shell
│   │   ├── page.tsx              # table view (weekly timesheets)
│   │   └── [weekId]/page.tsx     # week detail (list view)
│   └── api/                      # internal API routes (see below)
├── components/
│   ├── ui/                       # primitives: Button, Input, Select, Modal, Badge…
│   ├── layout/                   # Navbar, Footer, UserMenu
│   ├── auth/                     # LoginForm
│   ├── dashboard/                # TimesheetTable, Filters, Pagination, PerPageSelect
│   ├── timesheet/                # WeekDetailView, DayGroup, TaskRow, EntryModal, ProgressBar
│   ├── icons.tsx                 # inline SVG icons
│   └── providers.tsx             # client providers (SessionProvider)
├── data/                         # mock data + in-memory repository
├── hooks/                        # useTimesheets, useWeekDetail, useProjects, useClickOutside
├── lib/                          # api client, date helpers, validation, pagination, cn()
├── constants/                    # statuses, filter options, badge styles
├── types/                        # shared domain types
├── auth.ts                       # NextAuth configuration
└── middleware.ts                 # route guard for /dashboard
```

---

## Architecture notes

### API layer
Per the brief, **components never touch the mock data directly**. The data lives
behind internal Next.js Route Handlers, and the client talks to them through a
small typed `fetch` wrapper (`lib/api`) consumed by hooks (`hooks/`).

| Method & route | Purpose |
|---|---|
| `GET /api/timesheets` | Paginated weekly list — supports `status`, `from`, `to`, `page`, `perPage` |
| `GET /api/timesheets/:weekId` | A week + its entries |
| `GET/POST /api/timesheets/:weekId/entries` | List / create entries |
| `PUT/DELETE /api/timesheets/:weekId/entries/:entryId` | Update / delete an entry |
| `GET /api/projects` | Dropdown options for the modal |
| `/api/auth/*` | NextAuth |

Every data route checks the session and returns **401** when unauthenticated.
Create/update validate the payload server-side and return **422** with
field-level errors — reusing the same `validateEntry` as the form, so client and
server never drift.

### Authentication
NextAuth (Auth.js v5) with a **Credentials** provider validates against mock
users and issues a **JWT session** stored in an httpOnly cookie. `middleware.ts`
guards everything under `/dashboard` and redirects to `/login`.

### Mock data
Generated deterministically in `data/timesheets.ts` (99 weeks; the first five
match the design exactly). A week's **status is derived from its hours**
(`completed` = 40, `incomplete` = 1–39, `missing` = 0). Mutations operate on an
in-memory store (kept on `globalThis` to survive dev hot-reload).

### State management
Local component state + small custom hooks. Server state (lists, week detail) is
loaded via hooks that expose `{ data, loading, error, reload }`; form / modal /
menu state is local `useState`. No global store is needed at this size.

---

## Testing

Vitest + React Testing Library cover the core logic and a couple of components:

- `validateEntry` — required fields, hour bounds, whitespace handling
- date helpers — same-month / cross-month ranges, day labels, UTC math
- pagination range — first/last retained, ellipsis insertion
- `StatusBadge` — correct label per status
- `Pagination` — disabled edges, click + `aria-current`
- `EntryModal` — blocks invalid submits, submits valid values

```bash
npm test
```

---

## Assumptions & notes

- **Responsive:** the design is desktop-first. On small screens the login brand
  panel is hidden, the table scrolls horizontally, and day rows stack. Core flows
  work down to mobile widths.
- **Date range filter:** implemented as presets (month / quarter / half-year). A
  range covering several weeks shows all of them, per the design note.
- **The week-detail title** stays "This week's timesheet" (as in the design); the
  date subtitle disambiguates which week you're viewing.
- **"Remember me"** is wired in the UI but doesn't change session lifetime (the
  mock auth keeps a standard session).
- **Mock persistence:** entry changes live in memory and reset on a full server
  restart / serverless cold start — expected for a mock backend.
- **Design colours** are captured as Tailwind tokens in `globals.css`, so the
  whole theme can be adjusted from one place.

---

## Deployment (Vercel)

1. Push the repo to GitHub.
2. Import it into Vercel (it auto-detects Next.js).
3. Add an **`AUTH_SECRET`** environment variable (a long random string).
4. Deploy.

---

## Time spent

Approximately **7–8 hours** (design study, scaffolding, build-out, tests, polish).
