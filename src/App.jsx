import React, { useEffect, useState } from 'react';
import AuthPage from './components/AuthPage.jsx';
import ProtectedApp from './components/ProtectedApp.jsx';
import { isSupabaseConfigured, supabase } from './lib/supabaseClient.js';

export default function App() {
  const [session, setSession] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setIsAuthLoading(false);
      return undefined;
    }

    let isMounted = true;

    async function loadSession() {
      const { data, error } = await supabase.auth.getSession();

      if (!isMounted) return;

      if (error) {
        setAuthError(error.message);
      }

      setSession(data.session);
      setIsAuthLoading(false);
    }

    loadSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setIsAuthLoading(false);
    });

    return () => {
      isMounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  async function handleSignOut() {
    setAuthError('');
    setIsSigningOut(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      setAuthError(error.message);
    }

    setIsSigningOut(false);
  }

  if (isAuthLoading) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-950 px-4 text-center text-white">
        <div>
          <div className="mx-auto mb-5 h-16 w-16 rounded-full border-2 border-cyan-300/30 border-t-cyan-200 animate-spin" />
          <p className="font-display text-xl font-bold">Checking your FlipForge session</p>
          <p className="mt-2 text-sm text-slate-400">Loading secure access...</p>
        </div>
      </main>
    );
  }

  if (!session) {
    return <AuthPage />;
  }

  return (
    <>
      {authError ? (
        <div className="fixed left-1/2 top-4 z-[60] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 rounded-lg border border-rose-300/20 bg-rose-950/90 px-4 py-3 text-sm text-rose-100 shadow-magenta backdrop-blur">
          {authError}
        </div>
      ) : null}
      <ProtectedApp user={session.user} onSignOut={handleSignOut} isSigningOut={isSigningOut} />
    </>
  );
}
