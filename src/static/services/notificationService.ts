import { Capacitor } from '@capacitor/core';
import { PushNotifications } from '@capacitor/push-notifications';
import { getToken, onMessage } from 'firebase/messaging';
import { getWebMessaging } from './firebase';

export async function initNotifications() {
  if (Capacitor.isNativePlatform()) {
    // ==========================================
    // BRANCHE 1 : MOBILE (ANDROID / iOS)
    // ==========================================
    try {
      let permStatus = await PushNotifications.checkPermissions();
      if (permStatus.receive === 'prompt') {
        permStatus = await PushNotifications.requestPermissions();
      }

      if (permStatus.receive !== 'granted') {
        console.warn('Permission Push refusée sur mobile.');
        return;
      }

      await PushNotifications.addListener('registration', (token) => {
        console.log('✅ TOKEN FCM ANDROID :', token.value);
      });

      await PushNotifications.addListener('registrationError', (err) => {
        console.error('❌ Erreur registration Android :', err.error);
      });

      await PushNotifications.addListener('pushNotificationReceived', (notification) => {
        console.log('📩 NOTIF REÇUE (App ouverte) :', notification);
      });

      await PushNotifications.addListener('pushNotificationActionPerformed', (action) => {
        console.log('👆 CLIC SUR NOTIF :', action.notification);
      });

      await PushNotifications.register();
    } catch (err) {
      console.error('❌ Erreur globale Push Android :', err);
    }
  } else {
    // ==========================================
    // BRANCHE 2 : WEB Browser
    // ==========================================
    try {
      const messaging = await getWebMessaging();
      if (!messaging) return null;
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') return;

      const token = await getToken(messaging, {
        vapidKey: import.meta.env.QCLI_FIREBASE_VAPID_KEY,
      });
      console.log('✅ TOKEN FCM WEB :', token);

      onMessage(messaging, (payload) => {
        console.log('📩 MESSAGE WEB REÇU :', payload);
      });
    } catch (err) {
      console.error('❌ Erreur Push Web :', err);
    }
  }
}
