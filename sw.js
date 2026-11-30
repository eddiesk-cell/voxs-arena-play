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

const VERSION = '0.7.0-f33fb394aa';
/** Files relative to the worker (hashed by Vite, so a cached copy can never be stale). */
const PRECACHE = ["altar/altar-kit.glb","assets/account-kit-BHuI1Dun.js","assets/account-ui-CVrKH8IN.js","assets/app-By9iEgHM.js","assets/back-ByWCVNIP.wav","assets/barlow-condensed-latin-700-italic-DjyOzRJ7.woff2","assets/barlow-condensed-latin-700-normal-v1xN8_Wq.woff2","assets/barlow-condensed-latin-800-italic-Cnej2eWp.woff2","assets/barlow-condensed-latin-800-normal-BKzMuPgK.woff2","assets/barlow-condensed-latin-900-italic-BRE8F-lA.woff2","assets/barlow-condensed-latin-900-normal-SFh9ViAc.woff2","assets/bg-arena-ePjkquvy.jpg","assets/cache-Dh3X_Xig.js","assets/chakra-petch-latin-500-normal-BR1ody1F.woff2","assets/chakra-petch-latin-600-normal-DVQm9bgb.woff2","assets/chakra-petch-latin-700-normal-CnDBPjkL.woff2","assets/client-8R52j7qj.js","assets/codex-DSSolaTz.js","assets/confirm-DOdp5lrr.wav","assets/gallery-CciSCH_Y.js","assets/gallery-DA5KR8YF.js","assets/gallery-csKrkjy8.js","assets/game-audio-TJYWYfzs.js","assets/game-heroes-DnnnbEiF.js","assets/game-render-D0OgWjXF.js","assets/game-sim-IEuF8Jfb.js","assets/game-ui-u0a3O64M.js","assets/hello-BXzjBoPE.js","assets/hover-DNlHDlu9.wav","assets/index-DyBJ1NQE.js","assets/launch-BCmSroKw.js","assets/launch-DAlTTy_1.js","assets/launch-DHp9epTD.js","assets/leaderboards-CqklHTFH.js","assets/library-D75SaelO.js","assets/lobby-HXtY9ovg.js","assets/logo-voxs-arena-DdJgth6d.webp","assets/model-Bsin-J5A.js","assets/noto-sans-lao-lao-400-normal-CNKshTz3.woff2","assets/noto-sans-lao-lao-700-normal-nTQCf4Ae.woff2","assets/noto-sans-lao-lao-900-normal-C_F07lBb.woff2","assets/profile-tab-bFkDgH7k.js","assets/purchase-Bw2eN87T.wav","assets/qr-CawAR3Y1.js","assets/review-DFdVe3k0.js","assets/rolldown-runtime-DK3Fl9T5.js","assets/season-skin-vY457fj7.js","assets/skin-gallery-BFcmbYgA.js","assets/slash-jDPvp7af.wav","assets/start-DPq97xn5.js","assets/style-wNPqj3vi.css","assets/tape-Du8SJZGz.js","assets/vendor-three-ZEb-uvEZ.js","assets/vendor-three-ao-DaJ1oi8O.js","assets/vs-slam-C8iWeF2D.wav","assets/watch-driver-C634HH8V.js","audio/sfx/ally_ping.ogg","audio/sfx/arcane_cast.ogg","audio/sfx/arcane_impact.ogg","audio/sfx/arcane_impact_2.ogg","audio/sfx/arcane_impact_3.ogg","audio/sfx/arcane_travel.ogg","audio/sfx/beam.ogg","audio/sfx/blink.ogg","audio/sfx/block_1.ogg","audio/sfx/block_2.ogg","audio/sfx/block_3.ogg","audio/sfx/buff.ogg","audio/sfx/charge.ogg","audio/sfx/clash_1.ogg","audio/sfx/clash_2.ogg","audio/sfx/clash_3.ogg","audio/sfx/crit_sweetener_1.ogg","audio/sfx/crit_sweetener_2.ogg","audio/sfx/crit_sweetener_3.ogg","audio/sfx/crumble.ogg","audio/sfx/dash.ogg","audio/sfx/death_boss.ogg","audio/sfx/death_creep_1.ogg","audio/sfx/death_creep_2.ogg","audio/sfx/death_hero.ogg","audio/sfx/earth_cast.ogg","audio/sfx/earth_impact.ogg","audio/sfx/earth_impact_2.ogg","audio/sfx/earth_impact_3.ogg","audio/sfx/earth_travel.ogg","audio/sfx/explosion.ogg","audio/sfx/fire_cast.ogg","audio/sfx/fire_impact.ogg","audio/sfx/fire_impact_2.ogg","audio/sfx/fire_impact_3.ogg","audio/sfx/fire_travel.ogg","audio/sfx/footstep_grass_1.ogg","audio/sfx/footstep_grass_2.ogg","audio/sfx/footstep_grass_3.ogg","audio/sfx/footstep_stone_1.ogg","audio/sfx/footstep_stone_2.ogg","audio/sfx/footstep_stone_3.ogg","audio/sfx/footstep_water_1.ogg","audio/sfx/footstep_water_2.ogg","audio/sfx/footstep_water_3.ogg","audio/sfx/gold.ogg","audio/sfx/heal.ogg","audio/sfx/hit_arrow_1.ogg","audio/sfx/hit_arrow_2.ogg","audio/sfx/hit_arrow_3.ogg","audio/sfx/hit_bullet_1.ogg","audio/sfx/hit_bullet_2.ogg","audio/sfx/hit_bullet_3.ogg","audio/sfx/hit_creep_1.ogg","audio/sfx/hit_creep_2.ogg","audio/sfx/hit_creep_3.ogg","audio/sfx/hit_structure_1.ogg","audio/sfx/hit_structure_2.ogg","audio/sfx/hit_structure_3.ogg","audio/sfx/holy_cast.ogg","audio/sfx/holy_impact.ogg","audio/sfx/holy_impact_2.ogg","audio/sfx/holy_travel.ogg","audio/sfx/ice_cast.ogg","audio/sfx/ice_impact.ogg","audio/sfx/ice_impact_2.ogg","audio/sfx/ice_impact_3.ogg","audio/sfx/ice_travel.ogg","audio/sfx/kill_blow_1.ogg","audio/sfx/kill_blow_2.ogg","audio/sfx/kill_blow_3.ogg","audio/sfx/level_up.ogg","audio/sfx/lightning_cast.ogg","audio/sfx/lightning_impact.ogg","audio/sfx/lightning_impact_2.ogg","audio/sfx/lightning_impact_3.ogg","audio/sfx/lightning_travel.ogg","audio/sfx/meteor_fall.ogg","audio/sfx/nature_cast.ogg","audio/sfx/nature_impact.ogg","audio/sfx/nature_impact_2.ogg","audio/sfx/nature_travel.ogg","audio/sfx/poison_cast.ogg","audio/sfx/poison_impact.ogg","audio/sfx/poison_impact_2.ogg","audio/sfx/poison_travel.ogg","audio/sfx/portal.ogg","audio/sfx/recall.ogg","audio/sfx/recall_done.ogg","audio/sfx/respawn.ogg","audio/sfx/rock_rise.ogg","audio/sfx/shadow_cast.ogg","audio/sfx/shadow_impact.ogg","audio/sfx/shadow_impact_2.ogg","audio/sfx/shadow_impact_3.ogg","audio/sfx/shadow_travel.ogg","audio/sfx/shatter.ogg","audio/sfx/shield_cast.ogg","audio/sfx/shot_bow_1.ogg","audio/sfx/shot_bow_2.ogg","audio/sfx/shot_bow_3.ogg","audio/sfx/shot_cannon_1.ogg","audio/sfx/shot_cannon_2.ogg","audio/sfx/shot_cannon_3.ogg","audio/sfx/shot_pistol_1.ogg","audio/sfx/shot_pistol_2.ogg","audio/sfx/shot_pistol_3.ogg","audio/sfx/shot_rifle_1.ogg","audio/sfx/shot_rifle_2.ogg","audio/sfx/shot_rifle_3.ogg","audio/sfx/slash_hit_1.ogg","audio/sfx/slash_hit_2.ogg","audio/sfx/slash_hit_3.ogg","audio/sfx/slash_hit_4.ogg","audio/sfx/slash_whoosh_1.ogg","audio/sfx/slash_whoosh_2.ogg","audio/sfx/slash_whoosh_3.ogg","audio/sfx/smash_hit_1.ogg","audio/sfx/smash_hit_2.ogg","audio/sfx/smash_hit_3.ogg","audio/sfx/smash_hit_4.ogg","audio/sfx/smash_whoosh_1.ogg","audio/sfx/smash_whoosh_2.ogg","audio/sfx/smash_whoosh_3.ogg","audio/sfx/steel_cast.ogg","audio/sfx/steel_impact.ogg","audio/sfx/steel_impact_2.ogg","audio/sfx/steel_travel.ogg","audio/sfx/stinger_kill.ogg","audio/sfx/stinger_obj.ogg","audio/sfx/stun.ogg","audio/sfx/tower_destroyed.ogg","audio/sfx/tower_shot_1.ogg","audio/sfx/tower_shot_2.ogg","audio/sfx/tower_shot_3.ogg","audio/sfx/ui_buy.ogg","audio/sfx/ui_click.ogg","audio/sfx/ui_deny.ogg","audio/sfx/ui_open.ogg","audio/sfx/ui_sell.ogg","audio/sfx/ult_boom_1.ogg","audio/sfx/ult_boom_2.ogg","audio/sfx/ult_boom_3.ogg","audio/sfx/water_cast.ogg","audio/sfx/water_impact.ogg","audio/sfx/water_impact_2.ogg","audio/sfx/water_travel.ogg","audio/sfx/wind_cast.ogg","audio/sfx/wind_impact.ogg","audio/sfx/wind_impact_2.ogg","audio/sfx/wind_travel.ogg","chars/index.json","creeps/creeps.glb","creeps/jungle.glb","icons/favicon-32.png","index.html","manifest.webmanifest","models/verdant-kit.glb","mounts/frog.glb","mounts/ram.glb","portraits/aquilae-icon.webp","portraits/aquilae.webp","portraits/basaltine-icon.webp","portraits/basaltine.webp","portraits/brakka-icon.webp","portraits/brakka.webp","portraits/bram-icon.webp","portraits/bram.webp","portraits/calyx-icon.webp","portraits/calyx.webp","portraits/cipher9-icon.webp","portraits/cipher9.webp","portraits/cog-icon.webp","portraits/cog.webp","portraits/coralline-icon.webp","portraits/coralline.webp","portraits/dorrit-icon.webp","portraits/dorrit.webp","portraits/echoe-icon.webp","portraits/echoe.webp","portraits/fenna-icon.webp","portraits/fenna.webp","portraits/garrick-icon.webp","portraits/garrick.webp","portraits/goltrek-icon.webp","portraits/goltrek.webp","portraits/grumhold-icon.webp","portraits/grumhold.webp","portraits/halva-icon.webp","portraits/halva.webp","portraits/hessa-icon.webp","portraits/hessa.webp","portraits/hollin-icon.webp","portraits/hollin.webp","portraits/index.json","portraits/iselle-icon.webp","portraits/iselle.webp","portraits/isk-icon.webp","portraits/isk.webp","portraits/kaito-icon.webp","portraits/kaito.webp","portraits/kova-icon.webp","portraits/kova.webp","portraits/lumen-icon.webp","portraits/lumen.webp","portraits/lyre-icon.webp","portraits/lyre.webp","portraits/marrowgast-icon.webp","portraits/marrowgast.webp","portraits/mira-icon.webp","portraits/mira.webp","portraits/moraine-icon.webp","portraits/moraine.webp","portraits/morvessa-icon.webp","portraits/morvessa.webp","portraits/noctyra-icon.webp","portraits/noctyra.webp","portraits/oakenmaw-icon.webp","portraits/oakenmaw.webp","portraits/obo-icon.webp","portraits/obo.webp","portraits/odalric-icon.webp","portraits/odalric.webp","portraits/orrin-icon.webp","portraits/orrin.webp","portraits/pellia-icon.webp","portraits/pellia.webp","portraits/pip-icon.webp","portraits/pip.webp","portraits/pyrrhos-icon.webp","portraits/pyrrhos.webp","portraits/quillon-icon.webp","portraits/quillon.webp","portraits/rhosyn-icon.webp","portraits/rhosyn.webp","portraits/rin-icon.webp","portraits/rin.webp","portraits/sable-icon.webp","portraits/sable.webp","portraits/sereth-icon.webp","portraits/sereth.webp","portraits/skarn-icon.webp","portraits/skarn.webp","portraits/solenne-icon.webp","portraits/solenne.webp","portraits/sylvi-icon.webp","portraits/sylvi.webp","portraits/tamsin-icon.webp","portraits/tamsin.webp","portraits/taro-icon.webp","portraits/taro.webp","portraits/torvan-icon.webp","portraits/torvan.webp","portraits/tovah-icon.webp","portraits/tovah.webp","portraits/ulfhild-icon.webp","portraits/ulfhild.webp","portraits/vesper-icon.webp","portraits/vesper.webp","portraits/voltan-icon.webp","portraits/voltan.webp","portraits/ward7-icon.webp","portraits/ward7.webp","portraits/zahra-icon.webp","portraits/zahra.webp","ui/items.webp","video/landing-poster.jpg","video/landing-poster.webp","voices/announcer/ace_ally.ogg","voices/announcer/ace_enemy.ogg","voices/announcer/boss_ally.ogg","voices/announcer/boss_enemy.ogg","voices/announcer/boss_spawn.ogg","voices/announcer/core_ally_attack.ogg","voices/announcer/core_enemy_attack.ogg","voices/announcer/defeat.ogg","voices/announcer/first_blood_ally.ogg","voices/announcer/first_blood_enemy.ogg","voices/announcer/lo/ace_ally.m4a","voices/announcer/lo/ace_enemy.m4a","voices/announcer/lo/boss_ally.m4a","voices/announcer/lo/boss_ally_lord.m4a","voices/announcer/lo/boss_enemy.m4a","voices/announcer/lo/boss_enemy_lord.m4a","voices/announcer/lo/boss_spawn.m4a","voices/announcer/lo/boss_spawn_lord.m4a","voices/announcer/lo/core_ally_attack.m4a","voices/announcer/lo/core_enemy_attack.m4a","voices/announcer/lo/defeat.m4a","voices/announcer/lo/first_blood_ally.m4a","voices/announcer/lo/first_blood_enemy.m4a","voices/announcer/lo/minions.m4a","voices/announcer/lo/multi2_ally.m4a","voices/announcer/lo/multi2_enemy.m4a","voices/announcer/lo/multi3_ally.m4a","voices/announcer/lo/multi3_enemy.m4a","voices/announcer/lo/multi4_ally.m4a","voices/announcer/lo/multi4_enemy.m4a","voices/announcer/lo/multi5_ally.m4a","voices/announcer/lo/multi5_enemy.m4a","voices/announcer/lo/shutdown_ally.m4a","voices/announcer/lo/shutdown_enemy.m4a","voices/announcer/lo/spree3_ally.m4a","voices/announcer/lo/spree3_enemy.m4a","voices/announcer/lo/spree5_ally.m4a","voices/announcer/lo/spree5_enemy.m4a","voices/announcer/lo/spree7_ally.m4a","voices/announcer/lo/spree7_enemy.m4a","voices/announcer/lo/spree9_ally.m4a","voices/announcer/lo/spree9_enemy.m4a","voices/announcer/lo/super_ally.m4a","voices/announcer/lo/super_enemy.m4a","voices/announcer/lo/tower_ally_lost.m4a","voices/announcer/lo/tower_enemy_down.m4a","voices/announcer/lo/victory.m4a","voices/announcer/lo/welcome.m4a","voices/announcer/lo/wipeout_ally.m4a","voices/announcer/lo/wipeout_enemy.m4a","voices/announcer/minions.ogg","voices/announcer/multi2_ally.ogg","voices/announcer/multi2_enemy.ogg","voices/announcer/multi3_ally.ogg","voices/announcer/multi3_enemy.ogg","voices/announcer/multi4_ally.ogg","voices/announcer/multi4_enemy.ogg","voices/announcer/multi5_ally.ogg","voices/announcer/multi5_enemy.ogg","voices/announcer/shutdown_ally.ogg","voices/announcer/shutdown_enemy.ogg","voices/announcer/spree3_ally.ogg","voices/announcer/spree3_enemy.ogg","voices/announcer/spree5_ally.ogg","voices/announcer/spree5_enemy.ogg","voices/announcer/spree7_ally.ogg","voices/announcer/spree7_enemy.ogg","voices/announcer/spree9_ally.ogg","voices/announcer/spree9_enemy.ogg","voices/announcer/super_ally.ogg","voices/announcer/super_enemy.ogg","voices/announcer/tower_ally_lost.ogg","voices/announcer/tower_enemy_down.ogg","voices/announcer/victory.ogg","voices/announcer/welcome.ogg","voices/announcer/wipeout_ally.ogg","voices/announcer/wipeout_enemy.ogg","weapons/aquilae.glb","weapons/blunderbuss.glb","weapons/brakka-offhand.glb","weapons/brakka.glb","weapons/bram.glb","weapons/calyx.glb","weapons/cipher9.glb","weapons/cog.glb","weapons/coralline.glb","weapons/dorrit.glb","weapons/echoe.glb","weapons/fenna.glb","weapons/garrick.glb","weapons/goltrek.glb","weapons/halva.glb","weapons/hessa-offhand.glb","weapons/hessa.glb","weapons/hollin-offhand.glb","weapons/hollin.glb","weapons/iselle.glb","weapons/isk.glb","weapons/kaito.glb","weapons/katana.glb","weapons/lumen.glb","weapons/lyre.glb","weapons/marrowgast-offhand.glb","weapons/marrowgast.glb","weapons/mira.glb","weapons/morvessa.glb","weapons/noctyra.glb","weapons/obo.glb","weapons/odalric.glb","weapons/pellia.glb","weapons/pip.glb","weapons/pyrrhos.glb","weapons/quillon.glb","weapons/rhosyn.glb","weapons/rin.glb","weapons/sable.glb","weapons/sereth.glb","weapons/solenne.glb","weapons/sylvi.glb","weapons/tamsin.glb","weapons/taro.glb","weapons/torvan.glb","weapons/ulfhild.glb","weapons/vesper.glb","weapons/voltan.glb","weapons/zahra.glb"];

const CACHE_PREFIX = 'va-shell-';
const CACHE = CACHE_PREFIX + VERSION;
const SCOPE = self.registration.scope;
const SCOPE_PATH = new URL(SCOPE).pathname;
const INDEX_URL = new URL('index.html', SCOPE).href;
const KNOWN = new Set(PRECACHE);

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await Promise.all(
        PRECACHE.map(async (rel) => {
          const url = new URL(rel, SCOPE).href;
          // `reload` skips the HTTP cache: the cache must hold what the server has right now.
          const res = await fetch(new Request(url, { cache: 'reload' }));
          if (!res.ok) throw new Error('precache failed: ' + rel + ' (' + res.status + ')');
          await cache.put(url, res);
        }),
      );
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

  if (/^terrain\/.+\.webp$|^chars\/.+\.glb$|^audio\/music\/|^voices\/(?!announcer\/)|^video\/.+\.mp4$/.test(rel)) {
    if (req.headers && req.headers.get("range")) return; // Range streaming goes straight to network (Cache API rejects 206)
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
    return;
  }
  if (!KNOWN.has(rel)) return;
  event.respondWith(
    (async () => {
      const hit = await fromCache(url.origin + url.pathname);
      return hit || fetch(req);
    })(),
  );
});
