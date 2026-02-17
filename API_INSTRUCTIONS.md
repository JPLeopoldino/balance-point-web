# Balance Point – Frontend Instructions

Use this document as the single source of truth to build a frontend application that consumes the Balance Point REST API. The backend is already implemented and deployed; the frontend must call only this API (no direct Supabase or database access).

---

## 1. Project overview

**Balance Point** is a personal finance tracking app. Users can:

- Sign up / sign in (email + password).
- Manage **accounts** (wallets: bank, cash, credit card, etc.).
- Track **investments** per account (stocks, bonds, crypto, etc.).
- Manage **incomes** (salary, freelance, etc.) and **bills** (rent, utilities, etc.).
- Record **transactions** (income, expense, transfer, bill payment, investment).
- View a **dashboard** with total money, available money, credit, investments, next bill, next income.
- Edit **profile** (name, email) and **config** (language, theme, currency, timezone, notifications).

All data is scoped to the authenticated user. The API returns JSON and uses standard HTTP status codes.

---

## 2. API base URL and environment

- **Base URL:** Configure via an environment variable, e.g. `VITE_API_URL` or `NEXT_PUBLIC_API_URL`, so it can point to:
  - Local: `http://localhost:3000`
  - Production: `https://<your-render-service>.onrender.com`
- **API prefix:** All endpoints are under `/api` (e.g. `GET {baseUrl}/api/dashboard`).
- **OpenAPI docs:** `{baseUrl}/api-docs` (Swagger UI) for interactive exploration.

---

## 3. Authentication

- The API uses **Bearer token** authentication. The token is the **Supabase access token** returned by signup/signin; the frontend does not call Supabase directly.
- **Flow:**
  1. User signs up via `POST /api/auth/signup` or signs in via `POST /api/auth/signin`.
  2. Response includes `access_token` (and optionally `refresh_token`, `expires_in`, `user`).
  3. Store `access_token` securely (e.g. memory, httpOnly cookie, or secure storage). Store `user` if needed for display (e.g. id, email).
  4. Send the token on every request to protected endpoints: `Authorization: Bearer <access_token>`.
- If the API returns **401 Unauthorized**, clear the stored token and redirect the user to the login/signup screen.
- **Signup** may return **429** when the provider rate-limits (e.g. email). Show a “Try again later” message.

---

## 4. HTTP conventions

- **Request body:** JSON. Use `Content-Type: application/json`.
- **Response body:** JSON. The API returns `{ error: string }` on error (validation, not found, server error). Success responses return the resource(s) or the expected shape described below.
- **Status codes:** 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 404 Not Found, 429 Too Many Requests, 500 Internal Server Error.
- **Dates:** ISO 8601 strings (e.g. `2024-01-15T00:00:00.000Z`). The API accepts and returns dates in this form.
- **Amounts:** Numbers. **Sign convention:** income and gains are **positive**, expenses and payments are **negative**. The API enforces this for transactions.

---

## 5. Endpoints reference

Unless noted, all endpoints below require `Authorization: Bearer <access_token>`.

### 5.1 Auth (no auth header)

| Method | Path | Description | Request body | Response |
|--------|------|-------------|--------------|----------|
| POST | `/api/auth/signup` | Register | `{ email, password, name }` | 201: `{ access_token, refresh_token?, expires_in?, user: { id, email? } }` |
| POST | `/api/auth/signin` | Login | `{ email, password }` | 200: same shape as signup |

- **Signup:** `name` 1–255 chars; `password` min 6 chars; `email` valid email.
- **Signin:** `email` and `password` required.

### 5.2 Profile

| Method | Path | Description | Request body | Response |
|--------|------|-------------|--------------|----------|
| GET | `/api/profile` | Get current user | — | 200: User |
| PUT | `/api/profile` | Update user | `{ name?, email? }` | 200: User |
| GET | `/api/profile/config` | Get user config | — | 200: Config |
| PUT | `/api/profile/config` | Update config | See Config update below | 200: Config |

**Config update body (all optional):** `language`, `theme`, `currency` (3 chars), `timezone`, `notification_enabled` (boolean), `notification_days_before` (number).

### 5.3 Dashboard

| Method | Path | Description | Response |
|--------|------|-------------|----------|
| GET | `/api/dashboard` | Dashboard summary | 200: DashboardResponse |

**DashboardResponse:**

```ts
{
  total_money: number;
  available_money: number;
  available_credit: number;
  total_invested: number;
  next_bill: { id: string; name: string; amount: number; due_date: string } | null;
  next_income: { id: string; name: string; amount: number; next_date: string } | null;
}
```

### 5.4 Accounts

| Method | Path | Description | Request body | Response |
|--------|------|-------------|--------------|----------|
| GET | `/api/accounts` | List accounts | — | 200: Account[] |
| GET | `/api/accounts/:id` | Get account (with investments) | — | 200: Account & investments[] |
| GET | `/api/accounts/:id/summary` | Account summary | — | 200: account + total_balance, available_credit, total_invested |
| POST | `/api/accounts` | Create account | CreateAccountBody | 201: Account |
| PUT | `/api/accounts/:id` | Update account | UpdateAccountBody (partial) | 200: Account |
| DELETE | `/api/accounts/:id` | Delete account | — | 204 |

**CreateAccountBody:** `name` (required), `description?`, `debit_balance?`, `credit_limit?`, `credit_used?`, `currency?` (default `"USD"`, 3 chars), `color?`, `icon?`, `is_active?` (default true).  
**UpdateAccountBody:** Same fields, all optional.

### 5.5 Investments

| Method | Path | Description | Request body | Response |
|--------|------|-------------|--------------|----------|
| GET | `/api/accounts/:accountId/investments` | List by account | — | 200: Investment[] |
| GET | `/api/investments/:id` | Get one | — | 200: Investment |
| POST | `/api/accounts/:accountId/investments` | Create | CreateInvestmentBody | 201: Investment |
| PUT | `/api/investments/:id` | Update | UpdateInvestmentBody (partial) | 200: Investment |
| DELETE | `/api/investments/:id` | Delete | — | 204 |

**CreateInvestmentBody:** `name`, `type`, `principal_amount`, `current_value` (required); `quantity?`, `description?`, `is_active?` (default true).  
**UpdateInvestmentBody:** Same fields, all optional.  
**Investment type:** `'stocks' | 'bonds' | 'mutual_funds' | 'retirement' | 'crypto' | 'other'`.

### 5.6 Incomes

| Method | Path | Description | Request body | Response |
|--------|------|-------------|--------------|----------|
| GET | `/api/incomes` | List incomes | — | 200: Income[] |
| GET | `/api/incomes/:id` | Get one | — | 200: Income |
| POST | `/api/incomes` | Create | CreateIncomeBody | 201: Income |
| PUT | `/api/incomes/:id` | Update | UpdateIncomeBody (partial) | 200: Income |
| DELETE | `/api/incomes/:id` | Delete | — | 204 |

**CreateIncomeBody:** `name`, `amount` (positive, required); `description?`, `is_recurring?` (default false), `frequency?` (`'weekly'|'biweekly'|'monthly'|'yearly'`), `next_date?` (ISO), `account_id?` (UUID), `is_active?` (default true).  
**UpdateIncomeBody:** Same fields, all optional.

### 5.7 Bills

| Method | Path | Description | Request body | Response |
|--------|------|-------------|--------------|----------|
| GET | `/api/bills` | List bills | Query: `is_active?` (boolean) | 200: Bill[] |
| GET | `/api/bills/:id` | Get one | — | 200: Bill |
| POST | `/api/bills` | Create | CreateBillBody | 201: Bill |
| PUT | `/api/bills/:id` | Update | UpdateBillBody (partial) | 200: Bill |
| DELETE | `/api/bills/:id` | Delete | — | 204 |
| POST | `/api/bills/:id/pay` | Mark as paid (creates transaction) | — | 201: Transaction |
| POST | `/api/bills/:id/unpay` | Mark as unpaid (removes payment) | — | 204 |

**CreateBillBody:** `name`, `amount` (positive, required); `description?`, `is_recurring?`, `frequency?` (`'weekly'|'monthly'|'yearly'`), `due_date?`, `due_day_of_month?` (1–31), `category?`, `account_id?`, `is_active?`, `auto_pay?` (default false).  
**UpdateBillBody:** Same fields, all optional.

### 5.8 Transactions

| Method | Path | Description | Request body / Query | Response |
|--------|------|-------------|----------------------|----------|
| GET | `/api/transactions` | List (optional filters) | Query: `type?`, `category?`, `from?`, `to?`, `accountId?` | 200: Transaction[] |
| GET | `/api/transactions/:id` | Get one | — | 200: Transaction |
| POST | `/api/transactions` | Create manual transaction | CreateTransactionBody | 201: Transaction |
| DELETE | `/api/transactions/:id` | Delete | — | 204 |

**CreateTransactionBody:** `account_id` (UUID), `type`, `amount` (required). Type: `'income'|'expense'|'transfer'|'bill_payment'|'investment'`. Amount: positive for income, negative for expense. Optional: `category?`, `description?`, `date?` (ISO, default now), `due_date?`, `status?` (`'paid'|'pending'|'overdue'|'partial'`).  
**Query params for list:** `type` (same enum), `category`, `from` (ISO), `to` (ISO), `accountId` (UUID).

---

## 6. Entity types (TypeScript)

Use these types for request/response typing and UI state.

```ts
// User & Config
interface User {
  id: string;
  email: string;
  name: string;
  created_at: string;
  updated_at: string;
}

interface Config {
  id: string;
  user_id: string;
  language: string;
  theme: string;
  currency: string;
  timezone: string;
  notification_enabled: boolean;
  notification_days_before: number;
  created_at: string;
  updated_at: string;
}

// Account & Investment
interface Account {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  debit_balance: number | null;
  credit_limit: number | null;
  credit_used: number | null;
  currency: string;
  color: string | null;
  icon: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

type InvestmentType = 'stocks' | 'bonds' | 'mutual_funds' | 'retirement' | 'crypto' | 'other';

interface Investment {
  id: string;
  account_id: string;
  name: string;
  type: InvestmentType;
  principal_amount: number;
  current_value: number;
  quantity: number | null;
  description: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Account with nested investments (GET /api/accounts/:id)
interface AccountWithInvestments extends Account {
  investments?: Investment[];
}

// Income
type IncomeFrequency = 'weekly' | 'biweekly' | 'monthly' | 'yearly';

interface Income {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  amount: number;
  is_recurring: boolean;
  frequency: IncomeFrequency | null;
  next_date: string | null;
  account_id: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Bill
type BillFrequency = 'weekly' | 'monthly' | 'yearly';

interface Bill {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  amount: number;
  is_recurring: boolean;
  frequency: BillFrequency | null;
  due_date: string | null;
  due_day_of_month: number | null;
  category: string | null;
  account_id: string | null;
  is_active: boolean;
  auto_pay: boolean;
  created_at: string;
  updated_at: string;
}

// Transaction
type TransactionType = 'income' | 'expense' | 'transfer' | 'bill_payment' | 'investment';
type TransactionStatus = 'paid' | 'pending' | 'overdue' | 'partial';

interface Transaction {
  id: string;
  user_id: string;
  account_id: string;
  type: TransactionType;
  category: string | null;
  amount: number;
  description: string | null;
  date: string;
  bill_id: string | null;
  due_date: string | null;
  status: TransactionStatus | null;
  balance_after: number;
  created_at: string;
  updated_at: string;
}

// Auth session (signup/signin response)
interface AuthSession {
  access_token: string;
  refresh_token?: string;
  expires_in?: number;
  user: { id: string; email?: string };
}

// Dashboard (GET /api/dashboard)
interface DashboardResponse {
  total_money: number;
  available_money: number;
  available_credit: number;
  total_invested: number;
  next_bill: { id: string; name: string; amount: number; due_date: string } | null;
  next_income: { id: string; name: string; amount: number; next_date: string } | null;
}
```

---

## 7. Error handling

- Every error response has a JSON body: `{ error: string }`. Optional: `{ error, details }` for validation (e.g. `details` with field errors).
- **401:** Invalid or missing token → clear token, redirect to login.
- **429:** Rate limit (e.g. signup) → show “Try again later”.
- **400:** Validation or bad request → show `error` (and `details` if present).
- **404:** Resource not found → show message or redirect.
- **500:** Server error → show generic error message.

---

## 8. Suggested frontend structure

- **Auth:** Login and signup screens; store `access_token` and user; logout clears token.
- **Dashboard:** Single screen with dashboard summary (total money, available money, credit, invested, next bill, next income). Use `GET /api/dashboard`.
- **Accounts:** List accounts; create/edit/delete; view account detail with investments; account summary.
- **Investments:** List by account; create/edit/delete; show per-account or aggregate.
- **Incomes:** CRUD; optional filter by active.
- **Bills:** CRUD; list with optional `is_active`; actions “Mark as paid” / “Mark as unpaid” calling pay/unpay endpoints.
- **Transactions:** List with filters (type, account, date range); create manual transaction; delete. Display amount with sign (negative = expense).
- **Profile / Settings:** Edit profile (name, email); edit config (language, theme, currency, timezone, notifications).

Use the API base URL from environment variables and send `Authorization: Bearer <access_token>` on every request except signup and signin. Do not call Supabase directly; all data and auth go through this API.
