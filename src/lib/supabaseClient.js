import { createClient } from '@supabase/supabase-js';

const supabaseUrl = String(import.meta.env.VITE_SUPABASE_URL || '').trim();
const supabaseAnonKey = String(import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

const missingVariables = [
  !supabaseUrl ? 'VITE_SUPABASE_URL' : null,
  !supabaseAnonKey ? 'VITE_SUPABASE_ANON_KEY' : null,
].filter(Boolean);

function getUrlHost(url) {
  try {
    return url ? new URL(url).host : null;
  } catch {
    return 'invalid-url';
  }
}

// Only the anon public key belongs in a Vite app. Never put a service role key in frontend code.
export const isSupabaseConfigured = missingVariables.length === 0;

export const supabaseConfigStatus = {
  hasUrl: Boolean(supabaseUrl),
  hasAnonKey: Boolean(supabaseAnonKey),
  missingVariables,
};

console.log('[FlipForge Supabase config]', {
  hasUrl: supabaseConfigStatus.hasUrl,
  hasAnonKey: supabaseConfigStatus.hasAnonKey,
  missingVariables,
  urlHost: getUrlHost(supabaseUrl),
  keyLength: supabaseAnonKey.length || 0,
});

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
