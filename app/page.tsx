export const dynamic = 'force-dynamic';

import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  Plus,
  Landmark,
  TrendingUp,
  TrendingDown,
  Banknote,
  ArrowDown,
  CreditCard,
  ArrowUp,
  Wallet,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { getCategoryIcon } from '@/lib/category-icons';

export default async function Dashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  // Fetch transactions for the current user
  const { data: transactions } = await supabase
    .from('transactions')
    .select('*')
    .eq('user_id', user.id)
    .order('date', { ascending: false });

  const txns = transactions ?? [];

  // Compute stats
  const totalIncome = txns
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + Number(t.amount), 0);
  const totalExpenses = txns
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + Number(t.amount), 0);
  const balance = totalIncome - totalExpenses;

  const recentTxns = txns.slice(0, 5);
  const displayName = user.user_metadata?.full_name ?? user.email?.split('@')[0] ?? 'there';

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  const fmt = (n: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

  return (
    <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 py-8">
      {/* Greeting */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-text-main tracking-tight mb-2">
            {greeting}, {displayName} 👋
          </h1>
          <p className="text-text-secondary">
            Here&apos;s what&apos;s happening with your money today.
          </p>
        </div>
        <Link
          href="/add-transaction"
          className="inline-flex items-center justify-center px-5 py-2.5 bg-primary hover:bg-primary-dark text-black font-semibold rounded-xl transition-colors shadow-sm shadow-primary/30"
        >
          <Plus className="mr-2 w-5 h-5" />
          New Transaction
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Balance */}
        <div className="bg-surface-light p-6 rounded-2xl shadow-sm border border-white/5 flex flex-col relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
            <Wallet className="w-32 h-32 text-primary" />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary-dark">
              <Landmark className="w-5 h-5" />
            </div>
            <span className="text-sm font-semibold text-text-secondary">Total Balance</span>
          </div>
          <div className="mt-auto">
            <h3 className="text-3xl font-bold text-text-main mb-1">{fmt(balance)}</h3>
            <div className="flex items-center gap-1 text-sm font-medium text-primary-dark">
              <TrendingUp className="w-4 h-4" />
              <span className="text-text-secondary font-normal">Income – Expenses</span>
            </div>
          </div>
        </div>

        {/* Income */}
        <div className="bg-surface-light p-6 rounded-2xl shadow-sm border border-white/5 flex flex-col relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
            <Banknote className="w-32 h-32 text-blue-500" />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-900/30 flex items-center justify-center text-blue-400">
              <ArrowDown className="w-5 h-5" />
            </div>
            <span className="text-sm font-semibold text-text-secondary">Total Income</span>
          </div>
          <div className="mt-auto">
            <h3 className="text-3xl font-bold text-text-main mb-1">{fmt(totalIncome)}</h3>
            <div className="flex items-center gap-1 text-sm font-medium text-green-400">
              <TrendingUp className="w-4 h-4" />
              <span className="text-text-secondary font-normal ml-1">
                {txns.filter((t) => t.type === 'income').length} transactions
              </span>
            </div>
          </div>
        </div>

        {/* Expenses */}
        <div className="bg-surface-light p-6 rounded-2xl shadow-sm border border-white/5 flex flex-col relative overflow-hidden group hover:shadow-md transition-shadow">
          <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
            <CreditCard className="w-32 h-32 text-red-500" />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-red-900/30 flex items-center justify-center text-red-400">
              <ArrowUp className="w-5 h-5" />
            </div>
            <span className="text-sm font-semibold text-text-secondary">Total Expenses</span>
          </div>
          <div className="mt-auto">
            <h3 className="text-3xl font-bold text-text-main mb-1">{fmt(totalExpenses)}</h3>
            <div className="flex items-center gap-1 text-sm font-medium text-red-500">
              <TrendingDown className="w-4 h-4" />
              <span className="text-text-secondary font-normal ml-1">
                {txns.filter((t) => t.type === 'expense').length} transactions
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-surface-light p-6 rounded-2xl shadow-sm border border-white/5">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-text-main">Recent Transactions</h2>
          <Link href="/transactions" className="text-primary text-sm font-semibold hover:underline">
            View All
          </Link>
        </div>

        {recentTxns.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Wallet className="w-12 h-12 text-text-secondary/30 mb-4" />
            <p className="text-text-secondary font-semibold">No transactions yet</p>
            <p className="text-text-secondary text-sm mt-1">Add your first transaction to get started</p>
            <Link
              href="/add-transaction"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary-dark text-black font-bold rounded-xl transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Transaction
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {recentTxns.map((txn) => {
              const Icon = getCategoryIcon(txn.category);
              const isIncome = txn.type === 'income';
              return (
                <div
                  key={txn.id}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${isIncome ? 'bg-primary/15 text-primary' : 'bg-white/8 text-text-secondary'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-text-main">{txn.note || txn.category}</h4>
                      <p className="text-xs text-text-secondary">
                        {new Date(txn.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <span className={`text-sm font-bold ${isIncome ? 'text-primary' : 'text-text-main'}`}>
                    {isIncome ? '+' : '-'}{fmt(Number(txn.amount))}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
