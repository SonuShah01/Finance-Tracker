'use client';

export const dynamic = 'force-dynamic';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowUpRight,
  Utensils,
  Car,
  ShoppingBag,
  Film,
  Receipt,
  HeartPulse,
  Plane,
  Plus,
  Calendar,
  FileText,
  Check,
  X,
  Briefcase,
  Home,
  Zap,
  Loader2,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

const CATEGORIES = [
  { value: 'food', label: 'Food', Icon: Utensils },
  { value: 'transport', label: 'Transport', Icon: Car },
  { value: 'shopping', label: 'Shopping', Icon: ShoppingBag },
  { value: 'entertainment', label: 'Fun', Icon: Film },
  { value: 'bills', label: 'Bills', Icon: Receipt },
  { value: 'health', label: 'Health', Icon: HeartPulse },
  { value: 'travel', label: 'Travel', Icon: Plane },
  { value: 'salary', label: 'Salary', Icon: Briefcase },
  { value: 'housing', label: 'Housing', Icon: Home },
  { value: 'utilities', label: 'Utilities', Icon: Zap },
  { value: 'other', label: 'Other', Icon: Plus },
];

export default function AddTransaction() {
  const router = useRouter();

  const today = new Date().toISOString().split('T')[0];

  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('shopping');
  const [date, setDate] = useState(today);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSave = async () => {
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setError('Please enter a valid amount.');
      return;
    }
    setLoading(true);
    setError('');

    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.push('/login'); return; }

    const { error: dbError } = await supabase.from('transactions').insert({
      user_id: user.id,
      type,
      amount: Number(amount),
      category,
      date,
      note: note.trim() || null,
    });

    if (dbError) {
      setError(dbError.message);
      setLoading(false);
      return;
    }

    router.push('/transactions');
  };

  return (
    <main className="flex-1 flex justify-center py-8 px-4 md:px-8">
      <div className="w-full max-w-[640px] flex flex-col gap-6">
        {/* Page Title */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-text-main">
            Add Transaction
          </h1>
          <Link
            href="/"
            className="p-2 rounded-full hover:bg-white/5 transition-colors text-text-main"
          >
            <X className="w-6 h-6" />
          </Link>
        </div>

        {/* Transaction Type Toggle */}
        <div className="w-full p-1 bg-surface-light border border-white/5 rounded-xl flex shadow-sm">
          <button
            type="button"
            onClick={() => setType('expense')}
            className={`flex-1 flex items-center justify-center py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${type === 'expense'
              ? 'bg-background-dark text-text-main shadow-sm'
              : 'text-text-secondary'
              }`}
          >
            <ArrowUpRight className="w-4 h-4 mr-2 rotate-180" />
            Expense
          </button>
          <button
            type="button"
            onClick={() => setType('income')}
            className={`flex-1 flex items-center justify-center py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${type === 'income'
              ? 'bg-background-dark text-primary shadow-sm'
              : 'text-text-secondary'
              }`}
          >
            <ArrowUpRight className="w-4 h-4 mr-2 text-primary" />
            Income
          </button>
        </div>

        {/* Amount Input */}
        <div className="flex flex-col items-center justify-center py-8 bg-surface-light border border-white/5 rounded-2xl shadow-sm">
          <label htmlFor="amount" className="text-sm font-medium text-text-secondary mb-2">
            Enter Amount
          </label>
          <div className="relative flex items-center">
            <span className="text-4xl font-medium text-text-secondary absolute -left-6 top-1/2 -translate-y-1/2">
              $
            </span>
            <input
              type="number"
              id="amount"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-transparent text-center text-6xl font-black text-text-main border-none focus:ring-0 p-0 w-64 placeholder:text-gray-800 outline-none"
            />
          </div>
        </div>

        {/* Category Grid */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-text-main">Category</h3>
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-4">
            {CATEGORIES.map(({ value, label, Icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => setCategory(value)}
                className="flex flex-col items-center gap-2 group"
              >
                <div className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all ${category === value
                  ? 'bg-primary text-black border-primary'
                  : 'bg-surface-light border-white/5 text-text-main group-hover:border-primary/50'
                  }`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className={`text-xs font-medium ${category === value ? 'text-text-main' : 'text-text-secondary'}`}>
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Details Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Date Picker */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-text-main">Date</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-secondary">
                <Calendar className="w-5 h-5" />
              </div>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-surface-light border border-white/5 text-text-main text-sm rounded-lg focus:ring-primary focus:border-primary block w-full pl-10 p-3.5 placeholder-gray-500"
              />
            </div>
          </div>

          {/* Note Input */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-text-main">Note</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-secondary">
                <FileText className="w-5 h-5" />
              </div>
              <input
                type="text"
                placeholder="What is this for?"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="bg-surface-light border border-white/5 text-text-main text-sm rounded-lg focus:ring-primary focus:border-primary block w-full pl-10 p-3.5 placeholder-gray-500"
              />
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-900/20 border border-red-500/20 rounded-lg px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <div className="pt-4 pb-10">
          <button
            onClick={handleSave}
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-dark disabled:opacity-60 text-black font-extrabold text-lg py-4 rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300 transform active:scale-[0.99] flex items-center justify-center gap-2"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                Save Transaction
                <Check className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </div>
    </main>
  );
}
