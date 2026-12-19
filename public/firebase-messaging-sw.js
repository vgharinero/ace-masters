// Shows the push notifications that Firebase Cloud Messaging delivers while the app is in the background.
// It reads the raw FCM payload, so it does not need the Firebase SDK.

self.addEventListener('push', (event) => {
  const payload = event.data?.json() ?? {};
  const { title = 'Ace Masters', body, icon } = payload.notification ?? {};
  const link = payload.data?.link ?? payload.fcmOptions?.link ?? '/tournaments';

  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: icon ?? '/images/shared/icon-192.png',
      data: { link },
    }),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = new URL(event.notification.data?.link ?? '/tournaments', self.location.origin).href;

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windows) => {
      const open = windows.find((client) => client.url === url);
      return open ? open.focus() : self.clients.openWindow(url);
    }),
  );
});
