// User & Config
export interface User {
  id: string;
  email: string;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface Config {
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
export interface Account {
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

export type InvestmentType =
  | "stocks"
  | "bonds"
  | "mutual_funds"
  | "retirement"
  | "crypto"
  | "other";

export interface Investment {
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

export interface AccountWithInvestments extends Account {
  investments?: Investment[];
}

// Income
export type IncomeFrequency =
  | "weekly"
  | "biweekly"
  | "monthly"
  | "yearly";

export interface Income {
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

// Bill (optional is_paid for UI if backend provides)
export type BillFrequency = "weekly" | "monthly" | "yearly";

export interface Bill {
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
  is_paid: boolean;
  paid_at: string | null
}

// Transaction
export type TransactionType =
  | "income"
  | "expense"
  | "transfer"
  | "bill_payment"
  | "investment";
export type TransactionStatus =
  | "paid"
  | "pending"
  | "overdue"
  | "partial";

export interface Transaction {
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
export interface AuthSession {
  access_token: string;
  refresh_token?: string;
  expires_in?: number;
  user: { id: string; email?: string };
}

// Dashboard (GET /api/dashboard)
export interface DashboardNextBill {
  id: string;
  name: string;
  amount: number;
  due_date: string;
}

export interface DashboardNextIncome {
  id: string;
  name: string;
  amount: number;
  next_date: string;
}

export interface DashboardBalanceProjectionMonth {
  month: string;
  income: number;
  expenses: number;
  projected_balance: number;
}

export interface DashboardParams {
  limit?: number;
  last_transactions?: number;
  next_incomes?: number;
  projection_months?: number;
}

export interface DashboardResponse {
  total_money: number;
  available_money: number;
  available_money_current_month: number;
  available_credit: number;
  total_invested: number;
  active_accounts_count: number;
  next_bills: DashboardNextBill[];
  next_incomes: DashboardNextIncome[];
  last_transactions: Transaction[];
  balance_projection: DashboardBalanceProjectionMonth[];
}

// Account summary (GET /api/accounts/:id/summary)
export interface AccountSummary {
  total_balance: number;
  available_credit: number;
  total_invested: number;
}
