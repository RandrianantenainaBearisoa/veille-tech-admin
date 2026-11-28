import type { Session, User } from '@supabase/supabase-js';
// import { supabase } from 'src/boot/supabase';
import { supabase } from '@/boot/supabase';
import { initNotifications } from '@/static/services/notificationService';

export async function signInWithEmail(email: string, password: string): Promise<Session> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!data.session) {
    throw new Error('No session return after connexion.');
  }
  void initNotifications();
  return data.session;
}

export async function signOutUser(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error(error.message);
  }
}

export async function getActiveSession(): Promise<Session | null> {
  const { data, error } = await supabase.auth.getSession();
  if (error) {
    throw new Error(error.message);
  }
  return data.session;
}

export function onAuthSessionChange(
  callback: (session: Session | null, user: User | null) => void,
) {
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session, session?.user ?? null);
  });

  return () => {
    data.subscription.unsubscribe();
  };
}
