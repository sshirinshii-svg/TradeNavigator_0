import { createClient, SupabaseClient } from '@supabase/supabase-js';

const env = (import.meta as unknown as { env: Record<string, string> }).env || {};
const supabaseUrl = env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = env.VITE_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_ANON_KEY || '';

let supabaseClientInstance: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (supabaseClientInstance) return supabaseClientInstance;

  if (supabaseUrl && supabaseAnonKey && !supabaseUrl.includes("your-project.supabase.co")) {
    try {
      supabaseClientInstance = createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });
      return supabaseClientInstance;
    } catch (e) {
      console.warn("Could not initialize client-side Supabase:", e);
    }
  }
  return null;
}

// Direct export for ease of access
export const supabase = getSupabaseClient();

export function isClientSupabaseConfigured(): boolean {
  return getSupabaseClient() !== null;
}

// ─── SUPABASE AUTHENTICATION UTILITIES ───

/**
 * Sign Up new user with Supabase Auth
 */
export async function signUpWithSupabase(email: string, password: string, metadata?: { name?: string; role?: string; company?: string; country?: string }) {
  const client = getSupabaseClient();
  if (!client) {
    return { data: null, error: new Error("Supabase client is not configured. Check VITE_SUPABASE_URL in .env.") };
  }

  const { data, error } = await client.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: metadata?.name || email.split('@')[0],
        role: metadata?.role || 'Exporter',
        company: metadata?.company || 'Global Trade Co',
        country: metadata?.country || 'India'
      }
    }
  });

  return { data, error };
}

/**
 * Sign In existing user with Supabase Auth
 */
export async function signInWithSupabase(email: string, password: string) {
  const client = getSupabaseClient();
  if (!client) {
    return { data: null, error: new Error("Supabase client is not configured. Check VITE_SUPABASE_URL in .env.") };
  }

  const { data, error } = await client.auth.signInWithPassword({
    email,
    password
  });

  return { data, error };
}

/**
 * Sign Out active Supabase session
 */
export async function signOutSupabase() {
  const client = getSupabaseClient();
  if (!client) return { error: null };
  const { error } = await client.auth.signOut();
  return { error };
}

/**
 * Fetch current authenticated user session
 */
export async function getCurrentUserSession() {
  const client = getSupabaseClient();
  if (!client) return { user: null, session: null };

  const { data: { session } } = await client.auth.getSession();
  const { data: { user } } = await client.auth.getUser();

  return { user, session };
}

/**
 * Listen to auth state changes
 */
export function onAuthStateChange(callback: (event: string, session: any) => void) {
  const client = getSupabaseClient();
  if (!client) return { unsubscribe: () => {} };

  const { data: { subscription } } = client.auth.onAuthStateChange((event, session) => {
    callback(event, session);
  });

  return subscription;
}

