<script lang="ts" setup>
import { useLinkedinTokenUpdateModalStore } from '@/stores/linkedin-token-update-modal-store';
import { LinkedinTokenUpdateModal } from '@/components';

const LinkedinTokenUpdateModalStore = useLinkedinTokenUpdateModalStore();
</script>

<template>
  <div>
    <LinkedinTokenUpdateModal />
    <q-card
      class="my-card text-white"
      style="background-color: var(--q-primary); width: 250px; margin: 10px; cursor: pointer"
      @click="LinkedinTokenUpdateModalStore.show"
    >
      <q-card-section>
        <div class="text-h6">Mise à jours de token de Linkedin</div>
        <div class="text-subtitle2">
          <u> À faire tout les 55 jours </u>
        </div>
      </q-card-section>
    </q-card>
  </div>
</template>
