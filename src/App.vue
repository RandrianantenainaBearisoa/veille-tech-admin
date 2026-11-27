<template>
  <router-view />
</template>
<script setup lang="ts">
import { onMounted } from 'vue';
import { initNotifications } from './static/services/notificationService';
import { Device } from '@capacitor/device';

onMounted(() => {
  void initNotifications();
});
onMounted(async () => {
  const info = await Device.getInfo();
  console.log('Device infos: ', info);
});
</script>
