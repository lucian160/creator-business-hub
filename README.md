# Creator Business Hub

> Product specification and implementation blueprint. This document is the source of truth during development.

## 1. Product Overview

Creator Business Hub is a multi-tenant SaaS web application for freelancers, creators, and small businesses to manage customers, orders, and invoices from one workspace.

The initial product must solve a focused problem: help a small business keep customer and order records organized and create professional invoices without relying on scattered spreadsheets or chat history.

### Product principles
- Build a reliable, useful MVP before adding advanced features.
- Keep implementation small and understandable.
- Use secure defaults and enforce tenant isolation at the database layer.
- Do not add features, dependencies, or architecture that are not specified here without asking.
- Prefer existing project patterns over introducing new abstractions.
- The interface must be responsive, accessible, and usable on mobile.

## 2. MVP Scope

### Included in the MVP
1. Authentication: sign up, sign in, sign out, password recovery.
2. Business workspace: create and edit one business profile per account initially.
3. Dashboard: show meaningful totals and recent activity based on real database data.
4. Customers: create, list, view, edit, and archive customers.
5. Orders: create, list, view, edit, and update order status.
6. Invoices: create invoices from customer/order information, calculate totals, track status, and print or export a PDF.
7. Account settings: basic profile and business settings.
8. Responsive navigation and empty/loading/error states.

### Explicitly out of scope for the first MVP
- Digital-product storefront and delivery
- Team invitations and granular employee roles
- AI assistant or AI-generated business content
- WhatsApp automation
- Inventory management
- Multi-currency accounting
- Recurring invoices
- Subscription billing and paid plan enforcement
- Native mobile application

These can be planned after the core MVP is tested with users.

## 3. Users and Access

### MVP roles
- **Authenticated workspace owner:** manages their own business, customers, orders, and invoices.
- **Platform administrator:** not implemented as a public user role in the initial MVP. Do not create an insecure client-side admin bypass.

### Tenant isolation
Every business-owned record must be associated with its owning authenticated user or workspace.
- Users must never read or modify another user's records.
- Enforce access with Supabase Row Level Security (RLS), not only frontend route checks.
- Never expose service-role keys in frontend code.
- Validate ownership on any server-side operation that changes data.
- Do not trust user IDs supplied by the browser when the authenticated identity can be derived securely.

## 4. Technology Stack

Use the following unless a documented compatibility issue requires clarification before changing it:

- React
- Vite
- TypeScript
- Tailwind CSS
- React Router for routing
- Supabase Auth
- Supabase PostgreSQL
- Supabase Row Level Security
- Supabase Storage only if a defined MVP feature requires it
- Netlify for frontend hosting
- Paystack and Resend are future integrations, not part of the initial foundation

Use stable, mutually compatible package versions at setup time. Avoid installing duplicate libraries for the same purpose.

## 5. Architecture and Code Standards

- Use a feature-oriented structure that remains simple for a small MVP.
- Keep UI components, pages, data access, and shared types clearly separated.
- Use TypeScript types for application data and avoid `any` unless justified.
- Keep Supabase access in a small, consistent data-access layer.
- Do not place secrets in source code.
- Store local environment configuration in `.env.local`; commit only `.env.example` with placeholder values.
- Do not add a custom Express backend unless a later requirement genuinely needs it.
- Do not create speculative services, generic frameworks, or excessive wrapper components.
- Avoid changing existing IDs or class names during styling-only changes.
- Provide clear loading, empty, success, and error states.
- Use accessible labels, keyboard-friendly controls, and semantic HTML.

## 6. Initial Data Model

Implement only tables required for the current phase. The planned core entities are:

### profiles
- `id` UUID, primary key, references `auth.users.id`
- `full_name` nullable text
- `created_at` timestamp with time zone

### businesses
- `id` UUID, primary key
- `owner_id` UUID, references `auth.users.id`
- `name` text, required
- `email` nullable text
- `phone` nullable text
- `address` nullable text
- `created_at` timestamp with time zone
- `updated_at` timestamp with time zone

### customers
- `id` UUID, primary key
- `business_id` UUID, references `businesses.id`
- `name` text, required
- `email` nullable text
- `phone` nullable text
- `address` nullable text
- `notes` nullable text
- `archived_at` nullable timestamp with time zone
- `created_at` timestamp with time zone
- `updated_at` timestamp with time zone

### orders
- `id` UUID, primary key
- `business_id` UUID, references `businesses.id`
- `customer_id` UUID, references `customers.id`
- `title` text, required
- `description` nullable text
- `amount` numeric, non-negative
- `status` text constrained to the approved order statuses
- `due_date` nullable date
- `created_at` timestamp with time zone
- `updated_at` timestamp with time zone

### invoices
- `id` UUID, primary key
- `business_id` UUID, references `businesses.id`
- `customer_id` UUID, references `customers.id`
- `order_id` nullable UUID, references `orders.id`
- `invoice_number` text, unique within business
- `issue_date` date
- `due_date` nullable date
- `subtotal` numeric, non-negative
- `tax_amount` numeric, non-negative, default zero
- `total` numeric, non-negative
- `status` text constrained to draft, sent, paid, or overdue
- `notes` nullable text
- `created_at` timestamp with time zone
- `updated_at` timestamp with time zone

### Data model requirements
- Use foreign keys and appropriate indexes.
- Use numeric database types for money, not floating-point types.
- Define and enforce allowed status values.
- Add `updated_at` handling consistently.
- Design RLS policies so the authenticated owner can access only records in their business.
- For related records, verify the customer/order belongs to the same business.
- Create database migrations in versioned SQL files. Do not rely on undocumented manual dashboard changes.

## 7. UI Direction

Visual direction:
- Modern, clean business SaaS interface.
- Dark navy/charcoal surfaces with restrained blue accents, or a well-balanced light theme.
- Clear typography, generous spacing, consistent buttons and form controls.
- Sidebar navigation on desktop; usable mobile navigation.
- Dashboard should prioritize useful information, not decorative charts with fake data.
- Never display fabricated revenue, customer, order, or invoice data. Use real values or clearly labeled empty states.

Primary navigation:
- Dashboard
- Customers
- Orders
- Invoices
- Settings

## 8. Development Phases and Acceptance Criteria

### Phase 0 — Foundation
- Initialize React + Vite + TypeScript.
- Configure Tailwind CSS correctly for the installed version.
- Add routing and the basic application shell.
- Add environment variable example and Supabase client setup.
- Add README-preserving workflow and basic scripts.
- Ensure the app starts and builds successfully.

**Acceptance:** `npm run dev` starts; `npm run build` succeeds; no secrets are committed.

### Phase 1 — Authentication and onboarding
- Sign up, sign in, sign out, and password recovery.
- Protected application routes.
- Profile creation/update.
- First-time business workspace creation.
- Database migration and RLS policies.

**Acceptance:** a user can authenticate and create a workspace; unauthenticated users cannot access private pages; cross-user data access is blocked.

### Phase 2 — Customers and orders
- Customer CRUD and archive behavior.
- Order CRUD and status changes.
- Search/filter where useful.
- Real Supabase persistence.

**Acceptance:** create, edit, view, and archive records; refresh preserves data; tenant isolation is verified.

### Phase 3 — Dashboard
- Real customer/order/invoice counts and totals.
- Recent records.
- Useful empty states.

**Acceptance:** dashboard figures are derived from persisted data and update correctly.

### Phase 4 — Invoices
- Invoice creation and editing.
- Correct monetary calculations.
- Invoice numbering per business.
- Printable/exportable invoice.
- Status tracking.

**Acceptance:** totals are correct; invoice is linked to the correct customer and optional order; unauthorized access is blocked.

### Phase 5 — MVP hardening and deployment
- Responsive and accessibility review.
- Error and edge-case handling.
- RLS/security review.
- Production environment configuration.
- Netlify deployment instructions.
- User acceptance testing.

**Acceptance:** production build succeeds; deployment configuration is documented; no secret keys are exposed; core flows are tested.

### Future Phase — Monetization
Only after the MVP is validated:
- Free and paid plan definitions
- Paystack subscription/payment integration
- Server-side payment verification and webhook handling
- Plan limits enforced securely
- Customer notification emails via Resend

Do not implement payment features during the foundation phase.

## 9. Required Project Documentation

During implementation, keep this product specification unchanged.

Create separate supporting documents when needed:
- `docs/IMPLEMENTATION_STATUS.md` — completed phase, current task, known issues, next task
- `docs/DATABASE.md` — migration and schema notes
- `docs/PRODUCT_SPEC.md` — copy of this blueprint when the final deployment README is prepared

The final deployment README may later replace the root README only after the original blueprint is preserved in `docs/PRODUCT_SPEC.md`.

## 10. Definition of Done

A phase is complete only when:
- Its acceptance criteria are met.
- The app builds successfully.
- Relevant behavior has been tested.
- No unrelated features were changed.
- Security requirements are respected.
- Implementation status is updated outside this README.

## 11. Copilot Rule

**Do not edit, reformat, rename, delete, or replace this README.**

Treat it as the authoritative product and architecture specification. If a requirement is unclear, stop and ask rather than silently changing the specification.
