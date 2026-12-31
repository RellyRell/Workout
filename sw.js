/*
  WORKOUT TRACKER: offline helper
  Copyright (c) 2026 Torrell Williams. All rights reserved.

  WHAT THIS FILE DOES
  Keeps a copy of the app's own files on your device so it opens without internet.
  It never sees your workouts, contacts no other website, and does nothing while the app is closed.

  UPDATES
  The app opens right away from the saved copy. If you're online, it also checks the app's own
  address for a newer copy and uses it the NEXT time you open the app.
*/
const STORE = "workout-tracker-files";                 // name of the saved copy on the device
const FILES = ["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "emoji/fire.webp"];
// The other moving emoji are saved the first time the app shows or loads them

// First visit: save a copy of every file
self.addEventListener("install", e => {
  e.waitUntil(caches.open(STORE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: "reload"})))).then(() => self.skipWaiting()));
});
// Take charge of the open page straight away
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

// Every time the app asks for one of its files
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  // Leave alone anything that isn't a file inside this app's own folder
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  const page = e.request.mode === "navigate";
  const name = page ? "./" : url.origin + url.pathname;
  e.respondWith((async () => {
    const store = await caches.open(STORE), saved = await store.match(name);
    // Get a fresh copy for next time
    const fresh = fetch(page ? "./" : e.request.url, {cache: "no-cache"}).then(async r => { if (r.ok) await store.put(name, r.clone()); return r; });
    if (!saved) return fresh;                          // nothing saved yet, so wait for the internet
    e.waitUntil(fresh.catch(() => {}));                // offline is fine: keep using the saved copy
    return saved;
  })());
});
