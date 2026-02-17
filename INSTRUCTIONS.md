# Frontend Development Instructions for Balance Point Frontend

## Project Overview
Create a modern, responsive web application for Balance Point using Next.js 15, TypeScript, Tailwind CSS, and Shadcn UI. The frontend must call the Balance Point REST API only (no direct Supabase or database access). Use the API in API_INSTRUCTIONS.md as the single source of truth for endpoints, auth, and error handling.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn UI
- **State Management:** Zustand (for global state)
- **Data Fetching:** TanStack Query (React Query v5)
- **Tables:** TanStack Table
- **Forms:** React Hook Form + Zod validation
- **Charts:** Recharts or Chart.js
- **Date Handling:** date-fns
- **HTTP Client:** Axios
- **Authentication:** Balance Point API (Bearer token)
- **Icons:** Tabler Icons (tabler-icons-react or @tabler/icons-react)
- **Notifications:** Sonner (toast notifications)

## Project Structure

```
balance-point-web/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── register/
│   │   │   │   └── page.tsx
│   │   │   ├── forgot-password/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── (dashboard)/
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   ├── bills/
│   │   │   │   └── page.tsx
│   │   │   ├── wallets/
│   │   │   │   └── page.tsx
│   │   │   ├── profile/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── layout.tsx
│   │   ├── page.tsx              # Splash/Landing page
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                   # Shadcn UI components
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Footer.tsx
│   │   ├── dashboard/
│   │   │   ├── WelcomeCard.tsx
│   │   │   ├── MoneyChart.tsx
│   │   │   ├── UpcomingBills.tsx
│   │   │   ├── NextIncome.tsx
│   │   │   ├── CreditSummary.tsx
│   │   │   └── AccountsCount.tsx
│   │   ├── bills/
│   │   │   ├── BillsTable.tsx
│   │   │   ├── AddBillDialog.tsx
│   │   │   ├── EditBillDialog.tsx
│   │   │   ├── BillFilters.tsx
│   │   │   └── PayBillButton.tsx
│   │   ├── wallets/
│   │   │   ├── AccountsList.tsx
│   │   │   ├── AddAccountDialog.tsx
│   │   │   ├── EditAccountDialog.tsx
│   │   │   ├── AccountCard.tsx
│   │   │   ├── AddIncomeDialog.tsx
│   │   │   ├── EditIncomeDialog.tsx
│   │   │   ├── IncomesList.tsx
│   │   │   └── WalletSummary.tsx
│   │   ├── profile/
│   │   │   ├── ProfileForm.tsx
│   │   │   ├── ConfigForm.tsx
│   │   │   └── DeleteAccountDialog.tsx
│   │   └── auth/
│   │       ├── LoginForm.tsx
│   │       ├── RegisterForm.tsx
│   │       ├── SocialAuth.tsx
│   │       └── ForgotPasswordForm.tsx
│   ├── lib/
│   │   ├── api/
│   │   │   ├── client.ts         # Axios instance
│   │   │   ├── auth.ts           # Auth API calls (Balance Point API)
│   │   │   ├── dashboard.ts      # Dashboard API calls
│   │   │   ├── bills.ts          # Bills API calls
│   │   │   ├── accounts.ts       # Accounts API calls
│   │   │   ├── incomes.ts        # Incomes API calls
│   │   │   └── profile.ts        # Profile API calls
│   │   ├── auth-storage.ts       # Token storage helpers
│   │   ├── utils.ts              # Utility functions
│   │   └── validations.ts        # Zod schemas
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useDashboard.ts
│   │   ├── useBills.ts
│   │   ├── useAccounts.ts
│   │   ├── useIncomes.ts
│   │   └── useProfile.ts
│   ├── store/
│   │   ├── authStore.ts          # Zustand store for auth
│   │   └── configStore.ts        # Zustand store for config
│   ├── types/
│   │   └── index.ts              # TypeScript types
│   └── constants/
│       └── index.ts              # Constants (currencies, themes, etc.)
├── public/
│   ├── images/
│   └── icons/
├── .env.local
├── .env.example
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## Setup Instructions

### 1. Initialize Project
```bash
npx create-next-app@latest balance-point-web --typescript --tailwind --app --src-dir
cd balance-point-web
```

### 2. Install Dependencies
```bash
# Core dependencies
npm install @supabase/supabase-js axios

# UI and styling
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-select @radix-ui/react-tabs @radix-ui/react-label @radix-ui/react-slot
npm install class-variance-authority clsx tailwind-merge @tabler/icons-react

# Data fetching and state
npm install @tanstack/react-query @tanstack/react-table zustand

# Forms and validation
npm install react-hook-form @hookform/resolvers zod

# Charts
npm install recharts

# Date handling
npm install date-fns

# Notifications
npm install sonner

# Dev dependencies
npm install -D @types/node
```

### 3. Initialize Shadcn UI
```bash
npx shadcn-ui@latest init
```

Install required Shadcn components:
```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add input
npx shadcn-ui@latest add label
npx shadcn-ui@latest add card
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add select
npx shadcn-ui@latest add table
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add form
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add alert-dialog
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add separator
npx shadcn-ui@latest add switch
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add skeleton
```

### 4. Environment Variables
Create `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Note: The API prefix is `/api`. All API calls should be sent to `${NEXT_PUBLIC_API_URL}/api/...`.

## Core Implementation

### 1. TypeScript Types
```typescript
// src/types/index.ts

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
  theme: 'light' | 'dark' | 'system';
  currency: string;
  timezone: string;
  notification_enabled: boolean;
  notification_days_before: number;
}

export interface Account {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  debit_balance?: number;
  credit_limit?: number;
  credit_used?: number;
  currency: string;
  color?: string;
  icon?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Investment {
  id: string;
  account_id: string;
  name: string;
  type: 'stocks' | 'bonds' | 'mutual_funds' | 'retirement' | 'crypto' | 'other';
  principal_amount: number;
  current_value: number;
  quantity?: number;
  description?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Income {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  amount: number;
  is_recurring: boolean;
  frequency?: 'weekly' | 'biweekly' | 'monthly' | 'yearly';
  next_date?: string;
  account_id?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Bill {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  amount: number;
  is_recurring: boolean;
  frequency?: 'weekly' | 'monthly' | 'yearly';
  due_date?: string;
  due_day_of_month?: number;
  category?: string;
  account_id?: string;
  is_active: boolean;
  auto_pay: boolean;
  created_at: string;
  updated_at: string;
  is_paid?: boolean;
}

export interface Transaction {
  id: string;
  user_id: string;
  account_id: string;
  type: 'income' | 'expense' | 'transfer' | 'bill_payment' | 'investment';
  category?: string;
  amount: number;
  description?: string;
  date: string;
  bill_id?: string;
  due_date?: string;
  status?: 'paid' | 'pending' | 'overdue' | 'partial';
  balance_after: number;
  created_at: string;
  updated_at: string;
}

export interface DashboardData {
  total_money: number;
  available_money: number;
  available_credit: number;
  total_invested: number;
  next_bill: {
    id: string;
    name: string;
    amount: number;
    due_date: string;
  } | null;
  next_income: {
    id: string;
    name: string;
    amount: number;
    next_date: string;
  } | null;
}

export interface AuthSession {
  access_token: string;
  refresh_token?: string;
  expires_in?: number;
  user: { id: string; email?: string };
}
```

### 2. Auth Storage (Token Helpers)
```typescript
// src/lib/auth-storage.ts
const ACCESS_TOKEN_KEY = 'bp_access_token';

export const getAccessToken = () => {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(ACCESS_TOKEN_KEY);
};

export const setAccessToken = (token: string) => {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(ACCESS_TOKEN_KEY, token);
};

export const clearAccessToken = () => {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
};
```

### 3. API Client
```typescript
// src/lib/api/client.ts
import axios from 'axios';
import { getAccessToken, clearAccessToken } from '@/lib/auth-storage';

const apiClient = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle unauthorized responses
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      clearAccessToken();
      window.location.href = '/login';
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;
```

### 4. Auth Store (Zustand)
```typescript
// src/store/authStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';
import { clearAccessToken } from '@/lib/auth-storage';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      logout: () => {
        clearAccessToken();
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
```

### 5. TanStack Query Setup
```typescript
// src/app/layout.tsx
'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Toaster } from 'sonner';
import { useState } from 'react';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000, // 1 minute
        refetchOnWindowFocus: false,
      },
    },
  }));

  return (
    <html lang="en">
      <body>
        <QueryClientProvider client={queryClient}>
          {children}
          <Toaster position="top-right" />
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </body>
    </html>
  );
}
```

### 6. Custom Hooks Example

```typescript
// src/hooks/useDashboard.ts
import { useQuery } from '@tanstack/react-query';
import apiClient from '@/lib/api/client';
import { DashboardData } from '@/types';

export const useDashboard = () => {
  return useQuery<DashboardData>({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const { data } = await apiClient.get('/dashboard');
      return data;
    },
  });
};
```

```typescript
// src/hooks/useBills.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/lib/api/client';
import { Bill } from '@/types';
import { toast } from 'sonner';

export const useBills = () => {
  return useQuery<Bill[]>({
    queryKey: ['bills'],
    queryFn: async () => {
      const { data } = await apiClient.get('/bills');
      return data;
    },
  });
};

export const useCreateBill = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (billData: Partial<Bill>) => {
      const { data } = await apiClient.post('/bills', billData);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bills'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      toast.success('Bill created successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to create bill');
    },
  });
};

export const usePayBill = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (billId: string) => {
      const { data } = await apiClient.post(`/bills/${billId}/pay`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bills'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      queryClient.invalidateQueries({ queryKey: ['accounts'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      toast.success('Bill paid successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to pay bill');
    },
  });
};

export const useUnpayBill = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (billId: string) => {
      const { data } = await apiClient.post(`/bills/${billId}/unpay`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bills'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      queryClient.invalidateQueries({ queryKey: ['accounts'] });
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      toast.success('Bill unpaid successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to unpay bill');
    },
  });
};
```

### 7. Validation Schemas
```typescript
// src/lib/validations.ts
import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

export const billSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  amount: z.number().positive('Amount must be positive'),
  is_recurring: z.boolean(),
  frequency: z.enum(['weekly', 'monthly', 'yearly']).optional(),
  due_date: z.string().optional(),
  due_day_of_month: z.number().min(1).max(31).optional(),
  category: z.string().optional(),
  account_id: z.string().uuid('Invalid account').optional(),
  auto_pay: z.boolean().default(false),
});

export const accountSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  debit_balance: z.number().optional(),
  credit_limit: z.number().optional(),
  credit_used: z.number().optional(),
  currency: z.string().default('USD'),
  color: z.string().optional(),
  icon: z.string().optional(),
});

export const incomeSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  amount: z.number().positive('Amount must be positive'),
  is_recurring: z.boolean(),
  frequency: z.enum(['weekly', 'biweekly', 'monthly', 'yearly']).optional(),
  next_date: z.string().optional(),
  account_id: z.string().uuid('Invalid account').optional(),
});

export const signupSchema = z.object({
  name: z.string().min(1, 'Name is required').max(255, 'Name too long'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
```

## Page Implementations

### 1. Landing/Splash Page
```typescript
// src/app/page.tsx
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { IconArrowRight, IconCoin, IconChartPie, IconTrendingUp, IconShieldLock } from '@tabler/icons-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
          Take Control of Your <span className="text-blue-600">Finances</span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          Track your income, manage bills, and monitor your investments all in one place.
          Simple, secure, and powerful financial management.
        </p>
        <div className="flex gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/register">
              Get Started <IconArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/login">Sign In</Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard
            icon={<IconCoin className="h-10 w-10 text-blue-600" />}
            title="Bill Management"
            description="Never miss a payment with automated reminders and tracking"
          />
          <FeatureCard
            icon={<IconChartPie className="h-10 w-10 text-green-600" />}
            title="Visual Analytics"
            description="Beautiful charts and graphs to understand your finances"
          />
          <FeatureCard
            icon={<IconTrendingUp className="h-10 w-10 text-purple-600" />}
            title="Investment Tracking"
            description="Monitor your portfolio and watch your wealth grow"
          />
          <FeatureCard
            icon={<IconShieldLock className="h-10 w-10 text-red-600" />}
            title="Secure & Private"
            description="Bank-level encryption to keep your data safe"
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to get started?</h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Join thousands of users already managing their finances smarter
        </p>
        <Button asChild size="lg">
          <Link href="/register">Create Free Account</Link>
        </Button>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>
    </div>
  );
}
```

### 2. Login Page
```typescript
// src/app/(auth)/login/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import { loginSchema } from '@/lib/validations';
import apiClient from '@/lib/api/client';
import { setAccessToken } from '@/lib/auth-storage';

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const [isLoading, setIsLoading] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      const { data: session } = await apiClient.post('/auth/signin', {
        email: data.email,
        password: data.password,
      });

      setAccessToken(session.access_token);
      const { data: user } = await apiClient.get('/profile');
      setUser(user);
      toast.success('Logged in successfully');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>Sign in to your account to continue</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                {...register('email')}
              />
              {errors.email && (
                <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                {...register('password')}
              />
              {errors.password && (
                <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>
              )}
            </div>
            <div className="text-right">
              <Link
                href="/forgot-password"
                className="text-sm text-blue-600 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>

          <Separator className="my-6" />
        </CardContent>
        <CardFooter>
          <p className="text-sm text-center w-full text-gray-600">
            Don't have an account?{' '}
            <Link href="/register" className="text-blue-600 hover:underline">
              Sign up
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
```

### 3. Dashboard Page
```typescript
// src/app/(dashboard)/dashboard/page.tsx
'use client';

import { useDashboard } from '@/hooks/useDashboard';
import { useAuthStore } from '@/store/authStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { IconCoin, IconCreditCard, IconTrendingUp, IconWallet } from '@tabler/icons-react';
import { format } from 'date-fns';
import MoneyChart from '@/components/dashboard/MoneyChart';
import UpcomingBills from '@/components/dashboard/UpcomingBills';

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const { data: dashboard, isLoading } = useDashboard();

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="space-y-6">
      {/* Welcome Message */}
      <div>
        <h1 className="text-3xl font-bold">
          Welcome back, {user?.name?.split(' ')[0] || 'there'}! 👋
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Here's your financial overview for today
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Money"
          value={dashboard?.total_money || 0}
          icon={<IconCoin className="h-4 w-4" />}
          trend="+2.5% from last month"
        />
        <StatsCard
          title="Available Money"
          value={dashboard?.available_money || 0}
          icon={<IconWallet className="h-4 w-4" />}
          description="After pending bills"
        />
        <StatsCard
          title="Available Credit"
          value={dashboard?.available_credit || 0}
          icon={<IconCreditCard className="h-4 w-4" />}
        />
        <StatsCard
          title="Total Invested"
          value={dashboard?.total_invested || 0}
          icon={<IconTrendingUp className="h-4 w-4" />}
          trend="+12.3% growth"
        />
      </div>

      {/* Charts and Lists */}
      <div className="grid gap-6 md:grid-cols-2">
        <MoneyChart
          totalMoney={dashboard?.total_money || 0}
          availableMoney={dashboard?.available_money || 0}
        />
        <UpcomingBills />
      </div>

      {/* Next Income and Accounts Count */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Next Income</CardTitle>
          </CardHeader>
          <CardContent>
            {dashboard?.next_income ? (
              <div>
                <p className="text-2xl font-bold">
                  ${dashboard.next_income.amount.toFixed(2)}
                </p>
                <p className="text-sm text-gray-600">
                  {dashboard.next_income.name}
                </p>
                <p className="text-sm text-gray-500">
                  Expected: {format(new Date(dashboard.next_income.next_date), 'MMM dd, yyyy')}
                </p>
              </div>
            ) : (
              <p className="text-gray-500">No upcoming income</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Active Accounts</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">5</p>
            <p className="text-sm text-gray-600">Total accounts</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatsCard({
  title,
  value,
  icon,
  trend,
  description,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  trend?: string;
  description?: string;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">${value.toFixed(2)}</div>
        {trend && <p className="text-xs text-green-600">{trend}</p>}
        {description && <p className="text-xs text-gray-500">{description}</p>}
      </CardContent>
    </Card>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-20 w-full" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-32 w-full" />
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Skeleton className="h-80 w-full" />
        <Skeleton className="h-80 w-full" />
      </div>
    </div>
  );
}
```

### 4. Bills Page with TanStack Table
```typescript
// src/app/(dashboard)/bills/page.tsx
'use client';

import { useState } from 'react';
import { useBills, usePayBill, useUnpayBill } from '@/hooks/useBills';
import { Button } from '@/components/ui/button';
import { IconPlus } from '@tabler/icons-react';
import BillsTable from '@/components/bills/BillsTable';
import AddBillDialog from '@/components/bills/AddBillDialog';
import BillFilters from '@/components/bills/BillFilters';

export default function BillsPage() {
  const { data: bills, isLoading } = useBills();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    status: '',
  });

  const filteredBills = bills?.filter((bill) => {
    if (filters.category && bill.category !== filters.category) return false;
    // Add more filters as needed
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Bills</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your recurring and one-time bills
          </p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <IconPlus className="mr-2 h-4 w-4" />
          Add Bill
        </Button>
      </div>

      <BillFilters filters={filters} setFilters={setFilters} />

      <BillsTable bills={filteredBills || []} isLoading={isLoading} />

      <AddBillDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
      />
    </div>
  );
}
```

```typescript
// src/components/bills/BillsTable.tsx
'use client';

import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  ColumnDef,
  flexRender,
} from '@tanstack/react-table';
import { Bill } from '@/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { format } from 'date-fns';
import { IconDotsVertical, IconCheck, IconX } from '@tabler/icons-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { usePayBill, useUnpayBill } from '@/hooks/useBills';

const columns: ColumnDef<Bill>[] = [
  {
    accessorKey: 'name',
    header: 'Name',
  },
  {
    accessorKey: 'amount',
    header: 'Amount',
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue('amount'));
      return <span className="font-medium">${amount.toFixed(2)}</span>;
    },
  },
  {
    accessorKey: 'category',
    header: 'Category',
    cell: ({ row }) => {
      const category = row.getValue('category') as string;
      return category ? (
        <Badge variant="secondary">{category}</Badge>
      ) : (
        <span className="text-gray-400">-</span>
      );
    },
  },
  {
    accessorKey: 'due_date',
    header: 'Due Date',
    cell: ({ row }) => {
      const dueDate = row.getValue('due_date') as string;
      return dueDate ? format(new Date(dueDate), 'MMM dd, yyyy') : '-';
    },
  },
  {
    accessorKey: 'is_recurring',
    header: 'Type',
    cell: ({ row }) => {
      const isRecurring = row.getValue('is_recurring') as boolean;
      return (
        <Badge variant={isRecurring ? 'default' : 'outline'}>
          {isRecurring ? 'Recurring' : 'One-time'}
        </Badge>
      );
    },
  },
  {
    accessorKey: 'is_paid',
    header: 'Status',
    cell: ({ row }) => {
      const isPaid = row.original.is_paid;
      return isPaid ? (
        <Badge className="bg-green-500">
          <IconCheck className="mr-1 h-3 w-3" /> Paid
        </Badge>
      ) : (
        <Badge variant="destructive">
          <IconX className="mr-1 h-3 w-3" /> Unpaid
        </Badge>
      );
    },
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const bill = row.original;
      const payBill = usePayBill();
      const unpayBill = useUnpayBill();

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <IconDotsVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {bill.is_paid ? (
              <DropdownMenuItem onClick={() => unpayBill.mutate(bill.id)}>
                Mark as Unpaid
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem onClick={() => payBill.mutate(bill.id)}>
                Mark as Paid
              </DropdownMenuItem>
            )}
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];

export default function BillsTable({
  bills,
  isLoading,
}: {
  bills: Bill[];
  isLoading: boolean;
}) {
  const table = useReactTable({
    data: bills,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No bills found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-end space-x-2 py-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
```

### 5. Dashboard Layout with Sidebar
```typescript
// src/app/(dashboard)/layout.tsx
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
```

```typescript
// src/components/layout/Sidebar.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  IconLayoutDashboard,
  IconFileText,
  IconWallet,
  IconUser,
  IconLogout,
} from '@tabler/icons-react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/authStore';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: IconLayoutDashboard },
  { name: 'Bills', href: '/bills', icon: IconFileText },
  { name: 'Wallets', href: '/wallets', icon: IconWallet },
  { name: 'Profile', href: '/profile', icon: IconUser },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    logout();
    router.push('/login');
  };

  return (
    <div className="hidden md:flex md:w-64 md:flex-col">
      <div className="flex flex-col flex-1 bg-white dark:bg-gray-800 border-r">
        <div className="flex items-center h-16 px-6 border-b">
          <h1 className="text-xl font-bold">Finance App</h1>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors',
                  isActive
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-900 dark:text-blue-100'
                    : 'text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700'
                )}
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t">
          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={handleLogout}
          >
            <IconLogout className="mr-3 h-5 w-5" />
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}
```

## Additional Implementation Notes

### Theming and Colors
- Primary brand color is `#FFFE3F`.
- Light theme: use a darker, user-friendly shade of the primary (e.g. `#B5B000`) for primary backgrounds and buttons.
- Dark theme: use `#FFFE3F` as the primary accent for buttons, highlights, and active states.
- Implement via CSS variables in globals and map to Tailwind using `tailwind.config.ts`.

### Mobile Responsiveness
- Use Tailwind's responsive classes (`md:`, `lg:`)
- Implement a mobile navigation drawer for smaller screens
- Make tables scrollable on mobile

### Dark Mode Support
- Already configured in Shadcn with `dark:` classes
- Add theme toggle in Navbar or Profile page
- Store preference in Config

### Performance Optimization
- Use React Query's `staleTime` and `cacheTime`
- Implement optimistic updates for mutations
- Lazy load heavy components (charts)
- Use Next.js Image component for images

### Security
- Always validate user input
- Use Supabase RLS policies
- Never expose sensitive data in client
- Implement CSRF protection

### Testing
- Unit tests with Jest and React Testing Library
- E2E tests with Playwright or Cypress
- Test critical user flows (login, create bill, pay bill)

## Deployment Checklist

- [ ] Set up environment variables in Vercel/Netlify
- [ ] Configure Supabase redirects for production
- [ ] Test OAuth providers in production
- [ ] Set up error tracking (Sentry)
- [ ] Configure analytics (Google Analytics, Posthog)
- [ ] Test responsive design on multiple devices
- [ ] Optimize images and assets
- [ ] Set up CI/CD pipeline
- [ ] Configure custom domain
- [ ] Test all features in production

This comprehensive guide should give you everything needed to build a modern, production-ready finance tracking application!