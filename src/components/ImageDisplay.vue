<script setup lang="ts">
import { get_visual_signed_url } from '@/static/services/dbAPI';
import { ref } from 'vue';

interface Props {
  file_path: string;
}
const props = defineProps<Props>();

const image_url = ref<string>('');
const error_message = ref<string | null>(null);
try {
  image_url.value = await get_visual_signed_url(props.file_path);
} catch (error) {
  error_message.value = String(error);
}
</script>

<template>
  <div>
    <p v-if="error_message">{{ error_message }}</p>
    <q-img
      v-else-if="image_url"
      :src="image_url"
      alt="Aperçu"
      spinner-color="white"
      style="width: 100%"
    />
    <span v-else>Chargement...</span>
  </div>
</template>
