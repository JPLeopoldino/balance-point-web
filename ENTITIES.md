User
- id: string (UUID)
- email: string
- name: string
- created_at: Date
- updated_at: Date

Config
- id: string (UUID)
- user_id: string (UUID, foreign key)
- language: string
- theme: string
- currency: string
- timezone: string
- notification_enabled: boolean
- notification_days_before: number
- created_at: Date
- updated_at: Date

Account
- id: string (UUID)
- user_id: string (UUID, foreign key)
- name: string
- description: string | null
- debit_balance: number | null
- credit_limit: number | null
- credit_used: number | null
- currency: string
- color: string | null
- icon: string | null
- is_active: boolean
- created_at: Date
- updated_at: Date

Investment
- id: string (UUID)
- account_id: string (UUID, foreign key)
- name: string
- type: 'stocks' | 'bonds' | 'mutual_funds' | 'retirement' | 'crypto' | 'other'
- principal_amount: number
- current_value: number
- quantity: number | null
- description: string | null
- is_active: boolean
- created_at: Date
- updated_at: Date

Income
- id: string (UUID)
- user_id: string (UUID, foreign key)
- name: string
- description: string | null
- amount: number
- is_recurring: boolean
- frequency: 'weekly' | 'biweekly' | 'monthly' | 'yearly' | null
- next_date: Date | null
- account_id: string (UUID, foreign key)
- is_active: boolean
- created_at: Date
- updated_at: Date

Bill
- id: string (UUID)
- user_id: string (UUID, foreign key)
- name: string
- description: string | null
- amount: number
- is_recurring: boolean
- frequency: 'weekly' | 'monthly' | 'yearly' | null
- due_date: Date | null
- due_day_of_month: number | null
- category: string
- account_id: string (UUID, foreign key)
- is_active: boolean
- auto_pay: boolean
- created_at: Date
- updated_at: Date

Transaction
- id: string (UUID)
- user_id: string (UUID, foreign key)
- account_id: string (UUID, foreign key)
- type: 'income' | 'expense' | 'transfer' | 'bill_payment' | 'investment'
- category: string
- amount: number
- description: string | null
- date: Date
- bill_id: string | null (UUID, foreign key)
- due_date: Date | null
- status: 'paid' | 'pending' | 'overdue' | 'partial' | null
- balance_after: number
- created_at: Date
- updated_at: Date