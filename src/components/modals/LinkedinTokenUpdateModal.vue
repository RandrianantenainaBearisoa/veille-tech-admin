<script lang="ts" setup>
import { LinkedinTokenUpdate } from '@/views';
import { useLinkedinTokenUpdateModalStore } from '@/stores/linkedin-token-update-modal-store';

const LinkedinTokenUpdateModal = useLinkedinTokenUpdateModalStore();
</script>

<template>
  <q-dialog v-model="LinkedinTokenUpdateModal.is_modal_shown" backdrop-filter="blur(4px)">
    <LinkedinTokenUpdate />
  </q-dialog>
</template>
