'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Plus, Wallet, LogOut, ChevronDown } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useEffect, useState, useRef } from 'react';

interface Profile {
  email: string;
  name: string;
}

export function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const supabaseRef = useRef<ReturnType<typeof createClient> | null>(null);
  const getSupabase = () => {
    if (!supabaseRef.current) supabaseRef.current = createClient();
    return supabaseRef.current;
  };
  const [profile, setProfile] = useState<Profile | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await getSupabase().auth.getUser();
      if (user) {
        setProfile({
          email: user.email ?? '',
          name: user.user_metadata?.full_name ?? user.email?.split('@')[0] ?? 'You',
        });
      }
    };
    getUser();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await getSupabase().auth.signOut();
    router.push('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Transactions', path: '/transactions' },
    { name: 'Analytics', path: '/analytics' },
  ];

  const initials = profile?.name
    ? profile.name.slice(0, 2).toUpperCase()
    : '??';

  return (
    <header className="sticky top-0 z-50 w-full bg-surface-light/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 text-text-main">
          <div className="size-8 text-primary flex items-center justify-center bg-primary/10 rounded-lg">
            <Wallet className="w-5 h-5" />
          </div>
          <h2 className="text-xl font-bold tracking-tight">FinanceTracker</h2>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.path}
              className={`text-sm font-semibold transition-colors ${pathname === item.path
                ? 'text-primary'
                : 'text-text-secondary hover:text-primary'
                }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-4">
          <Link
            href="/add-transaction"
            className="hidden sm:flex items-center gap-2 rounded-lg bg-primary hover:bg-primary-dark text-black px-4 py-2 text-sm font-bold transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>New Transaction</span>
          </Link>

          {/* User avatar dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 rounded-full hover:bg-white/5 p-1 pr-2 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold text-sm">
                {initials}
              </div>
              <ChevronDown className={`w-4 h-4 text-text-secondary transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-surface-light border border-white/10 rounded-xl shadow-2xl shadow-black/40 overflow-hidden z-50">
                <div className="px-4 py-3 border-b border-white/10">
                  <p className="text-sm font-bold text-text-main truncate">{profile?.name}</p>
                  <p className="text-xs text-text-secondary truncate">{profile?.email}</p>
                </div>
                <div className="py-1">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-900/10 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
