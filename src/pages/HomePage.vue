<template>
  Home
  <q-btn color="primary" class="full-width" label="Déconnecter" icon="publish" @click="logout()" />
</template>

<script lang="ts" setup>
import { signOutUser } from '@/static/services/authService';

const logout = async () => {
  await signOutUser();
};
</script>
