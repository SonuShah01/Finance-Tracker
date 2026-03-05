export const dynamic = 'force-dynamic';

import { redirect } from 'next/navigation';
import { TransactionList } from './TransactionList';
import { createClient } from '@/lib/supabase/server';

export default async function Transactions() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: transactions } = await supabase
    .from('transactions')
    .select('*')
    .eq('user_id', user!.id)
    .order('date', { ascending: false });

  return (
    <main className="flex-1 flex justify-center py-8 px-4 sm:px-10">
      <div className="w-full max-w-[960px] flex flex-col gap-6">
        {/* Page Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-text-main text-3xl md:text-4xl font-black leading-tight tracking-tight">
            Transactions
          </h1>
          <p className="text-text-secondary text-base font-normal leading-normal">
            View and manage your income and expenses.
          </p>
        </div>

        <TransactionList initialTransactions={transactions ?? []} />
      </div>
    </main>
  );
}
