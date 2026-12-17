/* SBL Open House 2027 - service worker
   ทำหน้าที่เดียว: ทำให้ติดตั้งเป็นแอปได้ (installable)
   ไม่เก็บแคชหน้าใด ๆ เพื่อให้ผู้ใช้ได้ข้อมูลล่าสุดจากระบบเสมอ */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { return; });
