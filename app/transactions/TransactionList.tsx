'use client';

import { useState } from 'react';
import { Search, ChevronDown, Wallet, Plus } from 'lucide-react';
import Link from 'next/link';
import { getCategoryIcon } from '@/lib/category-icons';

interface Transaction {
    id: string;
    type: 'income' | 'expense';
    amount: number;
    category: string;
    note: string | null;
    date: string;
}

interface Props {
    initialTransactions: Transaction[];
}

function groupByDate(txns: Transaction[]) {
    const groups: Record<string, Transaction[]> = {};
    for (const t of txns) {
        const key = t.date;
        if (!groups[key]) groups[key] = [];
        groups[key].push(t);
    }
    return groups;
}

function formatGroupDate(dateStr: string) {
    const d = new Date(dateStr + 'T12:00:00');
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (d.toDateString() === today.toDateString()) return 'Today';
    if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

const fmt = (n: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

export function TransactionList({ initialTransactions }: Props) {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');

    const filtered = initialTransactions.filter((t) => {
        if (filter !== 'all' && t.type !== filter) return false;
        if (search) {
            const q = search.toLowerCase();
            return (
                t.category.toLowerCase().includes(q) ||
                (t.note ?? '').toLowerCase().includes(q) ||
                String(t.amount).includes(q)
            );
        }
        return true;
    });

    const grouped = groupByDate(filtered);
    const dateKeys = Object.keys(grouped).sort((a, b) => (a > b ? -1 : 1));

    return (
        <>
            {/* Search and Filter Controls */}
            <div className="bg-surface-light rounded-xl p-4 shadow-sm border border-white/5">
                <div className="mb-4">
                    <label className="flex flex-col h-12 w-full">
                        <div className="flex w-full flex-1 items-stretch rounded-lg h-full overflow-hidden focus-within:ring-2 focus-within:ring-primary/50 transition-shadow">
                            <div className="text-text-secondary flex bg-white/5 items-center justify-center pl-4 pr-2">
                                <Search className="w-5 h-5" />
                            </div>
                            <input
                                className="flex w-full min-w-0 flex-1 resize-none bg-white/5 text-text-main placeholder:text-text-secondary px-2 text-base font-normal leading-normal border-none focus:ring-0 focus:outline-none h-full"
                                placeholder="Search by category or note..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </label>
                </div>

                <div className="flex border-b border-white/10 gap-8">
                    {(['all', 'income', 'expense'] as const).map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className="relative flex flex-col items-center justify-center pb-[13px] pt-2 group"
                        >
                            <p className={`text-sm font-bold leading-normal tracking-[0.015em] transition-colors ${filter === f ? 'text-text-main' : 'text-text-secondary group-hover:text-text-main'}`}>
                                {f.charAt(0).toUpperCase() + f.slice(1)}
                            </p>
                            {filter === f && (
                                <div className="absolute bottom-0 w-full h-[3px] bg-primary rounded-t-sm" />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Transaction List */}
            {filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <Wallet className="w-12 h-12 text-text-secondary/30 mb-4" />
                    <p className="text-text-secondary font-semibold">No transactions found</p>
                    {initialTransactions.length === 0 && (
                        <Link
                            href="/add-transaction"
                            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary-dark text-black font-bold rounded-xl transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            Add your first transaction
                        </Link>
                    )}
                </div>
            ) : (
                <div className="flex flex-col gap-6">
                    {dateKeys.map((dateKey) => (
                        <div key={dateKey} className="flex flex-col gap-4">
                            <h3 className="text-text-main text-lg font-bold leading-tight tracking-[-0.015em]">
                                {formatGroupDate(dateKey)}
                            </h3>
                            <div className="bg-surface-light rounded-xl border border-white/5 overflow-hidden shadow-sm">
                                {grouped[dateKey].map((txn, idx) => {
                                    const Icon = getCategoryIcon(txn.category);
                                    const isIncome = txn.type === 'income';
                                    return (
                                        <div
                                            key={txn.id}
                                            className={`flex items-center justify-between p-4 hover:bg-white/5 transition-colors cursor-pointer ${idx !== 0 ? 'border-t border-white/5' : ''}`}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className={`rounded-full w-12 h-12 flex items-center justify-center shrink-0 ${isIncome ? 'bg-primary/15 text-primary' : 'bg-white/8 text-text-secondary'}`}>
                                                    <Icon className="w-6 h-6" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <p className="text-text-main text-base font-bold leading-tight">
                                                        {txn.note || txn.category}
                                                    </p>
                                                    <p className="text-text-secondary text-sm font-normal capitalize">
                                                        {txn.category}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className={`text-base font-bold leading-tight ${isIncome ? 'text-primary' : 'text-text-main'}`}>
                                                    {isIncome ? '+' : '-'}{fmt(Number(txn.amount))}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {filtered.length > 0 && (
                <div className="h-12 w-full flex items-center justify-center mt-4">
                    <p className="text-text-secondary text-sm font-medium">
                        Showing {filtered.length} transaction{filtered.length !== 1 ? 's' : ''}
                    </p>
                </div>
            )}
        </>
    );
}
