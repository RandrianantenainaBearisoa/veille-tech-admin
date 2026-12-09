import { Capacitor } from '@capacitor/core';
import { PushNotifications } from '@capacitor/push-notifications';
import { getToken, onMessage } from 'firebase/messaging';
import { getWebMessaging } from './firebase';
import {
  showNotifWarning,
  showNotifError,
  showNotifSimple,
} from '@/components/notification/notification';
import { device_register } from './deviceRegister';

export async function initNotifications() {
  if (Capacitor.isNativePlatform()) {
    // ==========================================
    // BRANCHE 1 : MOBILE (ANDROID / iOS)
    // ==========================================
    try {
      let permStatus = await PushNotifications.checkPermissions();

      if (permStatus.receive !== 'granted') {
        if (permStatus.receive === 'prompt') {
          permStatus = await PushNotifications.requestPermissions();
        }

        if (permStatus.receive !== 'granted') {
          showNotifWarning('Cet appareil ne recevra pas de notification.');
          return;
        }

        await PushNotifications.removeAllListeners(); // avoid doublons

        await PushNotifications.addListener('registration', (token) => {
          void device_register(token.value);
        });

        await PushNotifications.addListener('registrationError', (err) => {
          showNotifError("Erreur durant l'enregistrement de cet appareil.");
          console.error('Erreur registration Android :', err.error);
        });

        await PushNotifications.addListener('pushNotificationReceived', (notification) => {
          if (notification.title && notification.body) {
            showNotifSimple(notification.title, notification.body);
          }
        });

        await PushNotifications.addListener('pushNotificationActionPerformed', (
          // action
        ) => {});
      }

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
      // console.log('TOKEN FCM WEB :', token);

      void device_register(token);

      onMessage(messaging, (payload) => {
        const { title, body } = payload.notification ?? {};
        showNotifSimple(title ?? 'Notification', body ?? 'Vous êtes notifié!');
      });
    } catch (err) {
      showNotifError("Erreur durant l'enregistrement de cet appareil.");
      console.error('Erreur Push Web :', err);
    }
  }
}
