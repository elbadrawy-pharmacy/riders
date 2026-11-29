// التطبيق اتنقل لـ https://elbadrawy-riders.github.io — الـ service worker القديم بيشيل نفسه
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.registration.unregister().then(() => self.clients.matchAll()).then(cs => cs.forEach(c => c.navigate('https://elbadrawy-riders.github.io/')))));
