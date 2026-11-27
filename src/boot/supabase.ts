// src/boot/supabase.ts
// import { boot } from 'quasar/wrappers';
import { defineBoot } from '#q-app';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '@/static/constants';

const supabaseUrl = String(SUPABASE_URL ?? '');
const supabaseAnonKey = String(SUPABASE_ANON_KEY ?? '');

console.log(supabaseUrl);
console.log(supabaseAnonKey);

export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});

export default defineBoot(() => {});
