import { defineBoot } from '#q-app';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
} from '@/static/constants';

const supabaseUrl = String(SUPABASE_URL ?? '');
const supabasePublishableKey = String(SUPABASE_PUBLISHABLE_KEY ?? '');

export const supabase: SupabaseClient = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});

export default defineBoot(() => {});
