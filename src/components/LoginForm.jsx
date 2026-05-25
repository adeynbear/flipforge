import React, { useState } from 'react';
import { Lock, LogIn, Mail } from 'lucide-react';
import Button from './Button.jsx';
import InputField from './InputField.jsx';
import { supabase } from '../lib/supabaseClient.js';

export default function LoginForm({ onSwitchMode, disabled }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage('');

    if (!supabase) {
      setErrorMessage('Supabase is not configured. Check your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY values.');
      return;
    }

    setIsLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMessage(error.message);
    }

    setIsLoading(false);
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <InputField
        label="Email"
        icon={Mail}
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
        disabled={disabled || isLoading}
      />
      <InputField
        label="Password"
        icon={Lock}
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        required
        disabled={disabled || isLoading}
      />

      {errorMessage ? (
        <p className="rounded-lg border border-rose-300/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
          {errorMessage}
        </p>
      ) : null}

      <Button className="w-full" disabled={disabled || isLoading}>
        <LogIn size={18} />
        {isLoading ? 'Signing in...' : 'Sign In'}
      </Button>

      <p className="text-center text-sm text-slate-400">
        New to FlipForge?{' '}
        <button
          type="button"
          className="font-bold text-cyan-200 transition hover:text-fuchsia-200"
          onClick={onSwitchMode}
          disabled={disabled || isLoading}
        >
          Create an account
        </button>
      </p>
    </form>
  );
}
