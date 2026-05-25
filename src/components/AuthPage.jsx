import React, { useState } from 'react';
import { ShieldCheck, Sparkles, Zap } from 'lucide-react';
import BackgroundEffects from './BackgroundEffects.jsx';
import LoginForm from './LoginForm.jsx';
import SignupForm from './SignupForm.jsx';
import { isSupabaseConfigured, supabaseConfigStatus } from '../lib/supabaseClient.js';

export default function AuthPage() {
  const [mode, setMode] = useState('login');
  const isLogin = mode === 'login';

  return (
    <main className="relative grid min-h-screen place-items-center px-4 py-8 sm:px-6">
      <BackgroundEffects />

      <section className="grid w-full max-w-6xl gap-6 lg:grid-cols-[1fr_440px] lg:items-center">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-cyan-100 shadow-neon">
            <Sparkles size={15} />
            Secure Flip Analytics
          </div>
          <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-6xl">
            FlipForge
            <span className="block bg-gradient-to-r from-cyan-200 via-fuchsia-200 to-emerald-200 bg-clip-text text-transparent">
              Command Center
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            Sign in to protect your reselling calculator, saved flip history, editable fee presets, and profit dashboard.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <AuthFeature icon={ShieldCheck} title="Session Locked" text="Supabase keeps you signed in securely." />
            <AuthFeature icon={Zap} title="Fast Access" text="Jump straight back into your flip dashboard." />
          </div>
        </div>

        <div className="glass-panel rgb-border rounded-xl p-5 shadow-neon sm:p-6">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-200">
              {isLogin ? 'Welcome Back' : 'Create Access'}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">
              {isLogin ? 'Sign in to FlipForge' : 'Start your account'}
            </h2>
          </div>

          {!isSupabaseConfigured ? (
            <p className="mb-4 rounded-lg border border-amber-300/20 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
              Supabase is not configured yet. Missing: {supabaseConfigStatus.missingVariables.join(', ')}. Add them to your `.env` file and restart Vite.
            </p>
          ) : null}

          {isLogin ? (
            <LoginForm disabled={!isSupabaseConfigured} onSwitchMode={() => setMode('signup')} />
          ) : (
            <SignupForm disabled={!isSupabaseConfigured} onSwitchMode={() => setMode('login')} />
          )}
        </div>
      </section>
    </main>
  );
}

function AuthFeature({ icon: Icon, title, text }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
      <Icon className="text-cyan-200" size={22} />
      <p className="mt-3 font-bold text-white">{title}</p>
      <p className="mt-1 text-sm leading-6 text-slate-400">{text}</p>
    </div>
  );
}
