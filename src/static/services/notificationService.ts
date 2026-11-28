import { Capacitor } from '@capacitor/core';
import { PushNotifications } from '@capacitor/push-notifications';
import { getToken, onMessage } from 'firebase/messaging';
import { getWebMessaging } from './firebase';
import {
  showNotifInfo,
  showNotifWarning,
  showNotifError,
} from '@/components/notification/notification';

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
        showNotifWarning('Cet appareil ne recevra pas de notification.');
        return;
      }

      await PushNotifications.addListener('registration', (token) => {
        console.log('TOKEN FCM ANDROID :', token.value);
      });

      await PushNotifications.addListener('registrationError', (err) => {
        showNotifError("Erreur durant l'enregistrement de cet appareil.");
        console.error('Erreur registration Android :', err.error);
      });

      await PushNotifications.addListener('pushNotificationReceived', (notification) => {
        if (notification.title && notification.body) {
          const text = `${notification.title}\n${notification.body}`;
          showNotifInfo(text);
        }
      });

      await PushNotifications.addListener('pushNotificationActionPerformed', (
        // action
      ) => {});

      await PushNotifications.register();
    } catch (err) {
      showNotifError('Erreur globale Push Android.');
      console.error('Erreur globale Push Android :', err);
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
      console.log('TOKEN FCM WEB :', token);

      onMessage(messaging, (payload) => {
        const { title, body } = payload.notification ?? {};
        const text = `${title}\n${body}`;
        showNotifInfo(text);
      });
    } catch (err) {
      showNotifError("Erreur durant l'enregistrement de cet appareil.");
      console.error('Erreur Push Web :', err);
    }
  }
}
