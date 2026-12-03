<!-- src/pages/LoginPage.vue -->
<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '@/composables/useAuth';
import { initNotifications } from '@/static/services/notificationService';

const router = useRouter();
const { login, isLoading } = useAuth();

const email = ref('');
const password = ref('');
const errorMessage = ref<string | null>(null);

async function onSubmit() {
  errorMessage.value = null;
  try {
    const is_logged_in = await login(email.value.trim(), password.value);
    if (is_logged_in) {
      void initNotifications();
    }

    await router.replace('/');
  } catch (err) {
    errorMessage.value = err instanceof Error ? err.message : 'Erreur de connexion';
  }
}
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <q-page class="flex flex-center q-pa-md">
      <q-card class="q-pa-md" style="width: 100%; max-width: 380px">
        <q-card-section>
          <div class="text-h6">Connexion</div>
        </q-card-section>

        <q-card-section>
          <q-form @submit.prevent="onSubmit" class="q-gutter-md">
            <q-input v-model="email" label="Email" type="email" outlined dense required />

            <q-input
              v-model="password"
              label="Mot de passe"
              type="password"
              outlined
              dense
              required
            />

            <div v-if="errorMessage" class="text-negative text-caption">
              {{ errorMessage }}
            </div>

            <q-btn
              label="Se connecter"
              type="submit"
              color="primary"
              class="full-width"
              :loading="isLoading"
            />
          </q-form>
        </q-card-section>
      </q-card>
    </q-page>
  </q-layout>
</template>
