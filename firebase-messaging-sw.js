/* يستقبل الإشعارات والصفحة مسدودة */
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json().data || {}; } catch (err) {}
  e.waitUntil(self.registration.showNotification(d.title || 'إشعار جديد', {body: d.body || '', dir: 'rtl', lang: 'ar', vibrate: [200, 100, 200]}));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({type: 'window', includeUncontrolled: true}).then(list => {
    const w = list.find(c => c.url.startsWith(self.registration.scope));
    return w ? w.focus() : clients.openWindow(self.registration.scope);
  }));
});
