<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>
<script setup lang="ts">
import { onMounted } from 'vue';
// import { initNotifications } from './static/services/notificationService';
import { Device } from '@capacitor/device';

// onMounted(() => {
//   void initNotifications();
// });
onMounted(async () => {
  const info = await Device.getInfo();
  console.log('Device infos: ', info);
});
</script>
