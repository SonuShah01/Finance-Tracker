'use client';

export const dynamic = 'force-dynamic';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Wallet, Mail, Lock, Eye, EyeOff, ArrowRight, Loader2 } from 'lucide-react';

export default function LoginPage() {
    const [mode, setMode] = useState<'login' | 'signup'>('login');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');

        // Create Supabase client inside the handler (browser-only)
        const supabase = createClient();

        if (mode === 'login') {
            const { error } = await supabase.auth.signInWithPassword({ email, password });
            if (error) {
                setError(error.message);
            } else {
                window.location.href = '/';
            }
        } else {
            const { error } = await supabase.auth.signUp({
                email,
                password,
                options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
            });
            if (error) {
                setError(error.message);
            } else {
                setMessage('Account created! Check your email to confirm, then log in.');
                setMode('login');
            }
        }
        setLoading(false);
    };


    return (
        <div className="min-h-screen w-full bg-background-dark flex items-center justify-center px-4">
            {/* Background glow effects */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
                <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
            </div>

            <div className="relative w-full max-w-md">
                {/* Logo */}
                <div className="flex flex-col items-center mb-10">
                    <div className="w-14 h-14 rounded-2xl bg-primary/15 flex items-center justify-center mb-4 shadow-lg shadow-primary/10 ring-1 ring-primary/20">
                        <Wallet className="w-7 h-7 text-primary" />
                    </div>
                    <h1 className="text-3xl font-black text-text-main tracking-tight">FinanceTracker</h1>
                    <p className="text-text-secondary mt-1 text-sm">Your personal wealth dashboard</p>
                </div>

                {/* Card */}
                <div className="bg-surface-light border border-white/8 rounded-2xl p-8 shadow-2xl shadow-black/40">
                    {/* Tab Toggle */}
                    <div className="flex bg-white/5 rounded-xl p-1 mb-8">
                        <button
                            type="button"
                            onClick={() => { setMode('login'); setError(''); setMessage(''); }}
                            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all duration-200 ${mode === 'login'
                                ? 'bg-primary text-black shadow-sm'
                                : 'text-text-secondary hover:text-text-main'
                                }`}
                        >
                            Sign In
                        </button>
                        <button
                            type="button"
                            onClick={() => { setMode('signup'); setError(''); setMessage(''); }}
                            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all duration-200 ${mode === 'signup'
                                ? 'bg-primary text-black shadow-sm'
                                : 'text-text-secondary hover:text-text-main'
                                }`}
                        >
                            Create Account
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        {/* Email */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-text-main" htmlFor="email">
                                Email address
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-text-secondary w-4 h-4" />
                                <input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-sm text-text-main placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-text-main" htmlFor="password">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                                    required
                                    minLength={6}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-12 py-3 text-sm text-text-main placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-main transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            {mode === 'signup' && (
                                <p className="text-xs text-text-secondary mt-1">Minimum 6 characters</p>
                            )}
                        </div>

                        {/* Error / Success messages */}
                        {error && (
                            <div className="bg-red-900/20 border border-red-500/20 rounded-lg px-4 py-3 text-sm text-red-400">
                                {error}
                            </div>
                        )}
                        {message && (
                            <div className="bg-primary/10 border border-primary/20 rounded-lg px-4 py-3 text-sm text-primary">
                                {message}
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-2 w-full bg-primary hover:bg-primary-dark disabled:opacity-60 text-black font-extrabold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-primary/20 hover:shadow-primary/40 flex items-center justify-center gap-2 active:scale-[0.99]"
                        >
                            {loading ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    {mode === 'login' ? 'Sign In' : 'Create Account'}
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>

                    <p className="text-center text-xs text-text-secondary mt-6">
                        {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                        <button
                            type="button"
                            onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); setMessage(''); }}
                            className="text-primary font-semibold hover:underline"
                        >
                            {mode === 'login' ? 'Create one' : 'Sign in'}
                        </button>
                    </p>
                </div>

                <p className="text-center text-xs text-text-secondary mt-6">
                    By continuing, you agree to our{' '}
                    <span className="text-primary/70">Terms of Service</span> &amp;{' '}
                    <span className="text-primary/70">Privacy Policy</span>
                </p>
            </div>
        </div>
    );
}
