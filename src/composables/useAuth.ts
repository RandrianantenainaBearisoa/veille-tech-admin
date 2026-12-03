// src/composables/useAuth.ts
import { onMounted, onUnmounted, ref } from 'vue';
import type { Session, User } from '@supabase/supabase-js';
import {
  getActiveSession,
  onAuthSessionChange,
  signInWithEmail,
  signOutUser,
} from '@/static/services/authService';

const session = ref<Session | null>(null);
const user = ref<User | null>(null);
const isLoading = ref(true);
let initialized = false;
let unsubscribe: (() => void) | null = null;

export function useAuth() {
  async function initAuth() {
    if (initialized) return;
    initialized = true;
    isLoading.value = true;

    try {
      const currentSession = await getActiveSession();
      session.value = currentSession;
      user.value = currentSession?.user ?? null;

      unsubscribe = onAuthSessionChange((nextSession, nextUser) => {
        session.value = nextSession;
        user.value = nextUser;
      });
    } finally {
      isLoading.value = false;
    }
  }

  async function login(email: string, password: string) {
    isLoading.value = true;
    try {
      const nextSession = await signInWithEmail(email, password);
      session.value = nextSession;
      user.value = nextSession.user;
    } finally {
      isLoading.value = false;
    }
    if (session.value) {
      return true;
    }
    return false;
  }

  async function logout() {
    isLoading.value = true;
    try {
      await signOutUser();
      session.value = null;
      user.value = null;
    } finally {
      isLoading.value = false;
    }
  }

  onMounted(() => {
    void initAuth();
  });

  onUnmounted(() => {
    if (unsubscribe) {
      unsubscribe();
      unsubscribe = null;
      initialized = false;
    }
  });

  return {
    session,
    user,
    isLoading,
    login,
    logout,
  };
}
