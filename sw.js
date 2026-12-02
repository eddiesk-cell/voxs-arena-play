/*
 * Vox’s Arena service worker. TEMPLATE: scripts/pwa/vite-plugin.ts fills in VERSION and PRECACHE after
 * `vite build` and writes the result to dist/sw.js (the file you are reading is never served as is).
 *
 *  - install    precache the whole app shell (index.html, hashed JS / CSS, manifest) into the cache
 *               `va-shell-<VERSION>` in one go. If any file fails, the install fails and the previous worker
 *               (with its own complete cache) keeps serving. A missing file can never ship a half-offline app.
 *  - waiting    a new worker does NOT take over by itself. The page shows "New version - tap to reload" and
 *               posts { type: 'SKIP_WAITING' } when the player agrees (never in the middle of a match).
 *  - activate   delete the caches of older versions, claim the open pages.
 *  - fetch      same-origin GETs inside the scope: navigations to the app (any ?query) get the cached
 *               index.html, precached files come from the cache, the painted ground pictures are cached on first
 *               use (a phone loads the 2048 one, a desktop the 4096 one; offline before that, the tiled ground
 *               shows). Everything else (the server's /health and
 *               /rooms, other origins, WebSockets) goes straight to the network, untouched.
 *
 * Play vs AI therefore works offline after the first load; Play Online needs the network as before.
 */
'use strict';

const VERSION = '0.7.0-d7093fdb9f';
/** Files relative to the worker (hashed by Vite, so a cached copy can never be stale). */
const PRECACHE = ["assets/_kit-Jir5uahO.js","assets/_types-DnnnbEiF.js","assets/aim-js3sH64j.js","assets/art-C7dW1zWM.js","assets/atlas-xhGr5MFq.js","assets/attack-BfUZs9Yo.js","assets/attack-button-B5Bs9uIt.js","assets/attack-profiles-CqRq_8xN.js","assets/attack-timing-ChXMKbcx.js","assets/barlow-condensed-latin-800-normal-BKzMuPgK.woff2","assets/barlow-condensed-latin-900-normal-SFh9ViAc.woff2","assets/body-types-DXRDE2Fe.js","assets/camera-2dUO__ki.js","assets/camera-control-lprrpUVt.js","assets/collection-C9sqX7Fo.js","assets/combat-C74OXrtk.js","assets/common-Q219fraO.js","assets/controller-CeUAr5h1.js","assets/element-B4I6Dn00.js","assets/focus-strip-DAf6FhZX.js","assets/format-Ct6F1hQg.js","assets/fullscreen-BdpIDCbK.js","assets/game-BPqGsIoO.js","assets/game-audio-Ddhu90Z3.js","assets/game-match-CIn_ImzI.js","assets/game-voxel-heroes-CBjK-z7_.js","assets/glb-heroes-D44E6LEK.js","assets/glb-mounts-BKEhlFd8.js","assets/glb-showcase-CAVg7xQZ.js","assets/graph-DnM4Sy1P.js","assets/haptics-D8iTxJBb.js","assets/hero-gate-Bv_tkJ8B.js","assets/hero-tags-XWmqUlnz.js","assets/heroes-Bm03TFfP.js","assets/i18n-BnoiTMea.js","assets/icons-D5gLmMMs.js","assets/in-match-BMAucr6L.js","assets/index-C_GLUPji.js","assets/lanes-DYmA7v38.js","assets/loadout-BrgFugzr.js","assets/loadout-fmYdcgpm.js","assets/map-Be82-ROE.js","assets/mapdef-DHXVblgF.js","assets/maps-ydELbG11.js","assets/match-D71JIz1e.js","assets/match-comms-B2vPdpfv.js","assets/math-CNscVK4J.js","assets/minimap-CPEFdwG4.js","assets/noto-sans-lao-lao-900-normal-C_F07lBb.woff2","assets/panels-BwhFl12j.js","assets/portraits-Hzn1WJbL.js","assets/progression-B3ubBl94.js","assets/quality-C1CF7Z0u.js","assets/rim-DxIb6EFo.js","assets/rng-BQ8dLxqw.js","assets/rng-Bajq1aa5.js","assets/role-icons-KRrPullp.js","assets/roles-jaFwKRmq.js","assets/rolldown-runtime-DK3Fl9T5.js","assets/roster-Bs0HvoMr.js","assets/scale-7UYS9t-B.js","assets/session-DX1XX4PJ.js","assets/settings-Cos-UwdG.js","assets/settings-panel-7_pDnt2y.js","assets/shell-C0GAylWL.js","assets/sim-C5Ads7av.js","assets/skin-fx-Cr4_GtE-.js","assets/skins-BGtu0viI.js","assets/snapshot-CD5Lvy5Q.js","assets/store-BgxYacUf.js","assets/store-DRJ0tW8g.js","assets/style-DSoGM034.css","assets/team-B-a9pIkY.js","assets/themed-DOs2QZS0.js","assets/vendor-three-271-NCY_.js","assets/vfx-keys-1otHgFUn.js","assets/view-SCeQv8-0.js","chars/index.json","icons/favicon-32.png","index.html","manifest.webmanifest","ui/items.webp","video/landing-poster.webp"];

const CACHE_PREFIX = 'va-shell-';
const CACHE = CACHE_PREFIX + VERSION;
const MEDIA_CACHE = 'va-media-v1';
const PRECACHE_CONCURRENCY = 4;
const HASHED_ASSET_RE = /^assets\/.+-[A-Za-z0-9_-]{6,}\./;
const MEDIA_RE = /^(?:terrain\/.+\.webp|chars\/.+\.glb|weapons\/.+\.glb|creeps\/.+\.glb|mounts\/.+\.glb|altar\/.+\.glb|models\/.+\.glb|audio\/(?:music|sfx)\/|voices\/|portraits\/|video\/.+\.(?:mp4|jpg))$/;
const SCOPE = self.registration.scope;
const SCOPE_PATH = new URL(SCOPE).pathname;
const INDEX_URL = new URL('index.html', SCOPE).href;
const KNOWN = new Set(PRECACHE);

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      let next = 0;
      const worker = async () => {
        while (next < PRECACHE.length) {
          const rel = PRECACHE[next++];
          const url = new URL(rel, SCOPE).href;
          // Content-hashed Vite assets reuse the browser HTTP cache; unhashed shell files revalidate.
          const req = HASHED_ASSET_RE.test(rel) ? new Request(url) : new Request(url, { cache: 'reload' });
          const res = await fetch(req);
          if (!res.ok) throw new Error('precache failed: ' + rel + ' (' + res.status + ')');
          await cache.put(url, res);
        }
      };
      const workers = [];
      const n = Math.min(PRECACHE_CONCURRENCY, PRECACHE.length);
      for (let i = 0; i < n; i++) workers.push(worker());
      await Promise.all(workers);
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith(CACHE_PREFIX) && key !== CACHE) await caches.delete(key);
      }
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (event) => {
  const d = event.data;
  const type = d && typeof d === 'object' ? d.type : d;
  if (type === 'SKIP_WAITING') self.skipWaiting();
  else if (type === 'GET_VERSION' && event.source) event.source.postMessage({ type: 'VERSION', version: VERSION });
  else if (type === 'CACHE_LOADED' && Array.isArray(d.urls)) {
    const task = (async () => {
      const cache = await caches.open(CACHE);
      const todo = [];
      for (const raw of d.urls) {
        if (typeof raw !== 'string') continue;
        const u = new URL(raw, SCOPE);
        if (u.origin !== self.location.origin || !u.pathname.startsWith(SCOPE_PATH)) continue;
        const rel = u.pathname.slice(SCOPE_PATH.length);
        if (!HASHED_ASSET_RE.test(rel)) continue;
        const key = u.origin + u.pathname;
        if (!(await fromCache(key))) todo.push(key);
      }
      let next = 0;
      const worker = async () => {
        while (next < todo.length) {
          const key = todo[next++];
          try {
            const res = await fetch(new Request(key));
            if (res.ok && res.status === 200) await cache.put(key, res);
          } catch {
            /* ignore offline / transient warm-up misses */
          }
        }
      };
      await Promise.all(Array.from({ length: Math.min(PRECACHE_CONCURRENCY, todo.length) }, worker));
    })();
    if (event.waitUntil) event.waitUntil(task);
  }
});

const OFFLINE_HTML =
  '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
  '<title>Vox’s Arena</title><body style="margin:0;background:#0b0f1a;color:#e8ecf5;font:16px system-ui,sans-serif;' +
  'display:flex;align-items:center;justify-content:center;height:100vh;text-align:center;padding:24px">' +
  '<div><b style="font-size:22px">Vox’s Arena</b><p>You are offline and the game has not been saved on this device yet.<br>' +
  'Connect once and reload: after that it plays without a network.</p></div>';

async function fromCache(url) {
  return caches.match(url, { cacheName: CACHE });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(SCOPE_PATH)) return;
  const rel = url.pathname.slice(SCOPE_PATH.length);

  if (req.mode === 'navigate') {
    // The app itself (any ?hero= / ?online= / ?room= query). Other paths (/health, /rooms) are not ours.
    if (rel !== '' && rel !== 'index.html') return;
    event.respondWith(
      (async () => {
        const hit = await fromCache(INDEX_URL);
        if (hit) return hit;
        try {
          return await fetch(req);
        } catch {
          return new Response(OFFLINE_HTML, { status: 503, headers: { 'content-type': 'text/html; charset=utf-8' } });
        }
      })(),
    );
    return;
  }

  if (MEDIA_RE.test(rel)) {
    if (req.headers && req.headers.get('range')) return; // Range streaming goes straight to network (Cache API rejects 206)
    event.respondWith(
      (async () => {
        const key = url.origin + url.pathname;
        const hit = await caches.match(key, { cacheName: MEDIA_CACHE });
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok && res.status === 200) await (await caches.open(MEDIA_CACHE)).put(key, res.clone());
        return res;
      })(),
    );
    return;
  }
  if (!KNOWN.has(rel) && !HASHED_ASSET_RE.test(rel)) return;
  event.respondWith(
    (async () => {
      const key = url.origin + url.pathname;
      const hit = await fromCache(key);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok && res.status === 200) await (await caches.open(CACHE)).put(key, res.clone());
      return res;
    })(),
  );
});
