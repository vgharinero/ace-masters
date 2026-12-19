'use client';

import { getFirebaseClientApp } from '@firebase/client';
import { getMessaging, getToken, isSupported } from 'firebase/messaging';

export type NotificationsStatus = 'unsupported' | 'denied' | 'default' | 'granted';

const vapidKey = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;

export const getNotificationsStatus = async (): Promise<NotificationsStatus> => {
  if (!vapidKey || typeof window === 'undefined' || !('Notification' in window) || !(await isSupported())) return 'unsupported';

  return Notification.permission;
};

/** Asks for permission if needed and returns this browser's FCM token, or undefined if notifications are not possible. */
export const getNotificationsToken = async (): Promise<string | undefined> => {
  if ((await getNotificationsStatus()) === 'unsupported') return;
  if ((await Notification.requestPermission()) !== 'granted') return;

  const serviceWorkerRegistration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');

  return getToken(getMessaging(getFirebaseClientApp()), { vapidKey, serviceWorkerRegistration });
};
