import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://nurmodtwnopbpwfmlujc.supabase.co';

export const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_4lTCaNIkRZRmLZpVxfelEA_pM-g-61B';

export const PORTAL_AUTH_FUNCTION_URL = `${SUPABASE_URL}/functions/v1/portal-auth`;

// Use distinct auth storage key per role so Admin and Participant tabs on the same browser don't clobber each other's session
const authStorageKey =
  import.meta.env.VITE_APP_ROLE === 'admin'
    ? 'sb-umptkin27-admin-auth-token'
    : 'sb-umptkin27-student-auth-token';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storageKey: authStorageKey
  }
});

export const invokePortalAuth = async (payload) => {
  const res = await fetch(PORTAL_AUTH_FUNCTION_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_PUBLISHABLE_KEY
    },
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
};
