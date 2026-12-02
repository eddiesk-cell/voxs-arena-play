const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./trial-setup-B8rgL-ne.js","./rolldown-runtime-DK3Fl9T5.js","./index-yyrYTjPg.js","./heroes-CSCsVvCb.js","./ranks-B3q52Umr.js","./math-DQjWA0kg.js","./_kit-JpY3QEwG.js","./skins-BcG9JuD2.js","./settings-DflCBOyq.js","./portraits-jdU8BxW4.js","./vendor-three-Dsh2M4rJ.js","./glb-heroes-DNgxFOGr.js","./body-types-DXRDE2Fe.js","./attack-profiles-CqRq_8xN.js","./quality-C1CF7Z0u.js","./glb-mounts-CxkKgpp6.js","./skin-fx-oHhLY2Jo.js","./glb-showcase-2aaMTQLs.js","./trial-Bjz2HWj4.js","./i18n-CChu-sbO.js","./maps-Q6EvkSNn.js","./mapdef-Ci0UpMLU.js","./scale-C2AUHq8G.js","./fullscreen-BdpIDCbK.js","./store-exTj3ZvA.js","./atlas-xhGr5MFq.js","./rng-Bajq1aa5.js","./icons-D5gLmMMs.js","./roster-tO7GpKxU.js","./hero-gate-Bu-o3MCo.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,n,r,t as i}from"./index-yyrYTjPg.js";import{u as a}from"./ranks-B3q52Umr.js";import{D as o,Dt as s,Et as c,Kt as l,L as u,Q as d,Tt as f,at as p,f as m,l as h,nt as g,tt as _,ut as v,x as y,y as b,z as x}from"./vendor-three-Dsh2M4rJ.js";import{o as ee,t as S}from"./glb-heroes-DNgxFOGr.js";import{n as te,t as C}from"./heroes-CSCsVvCb.js";import{n as w}from"./game-audio-DYqLVty5.js";import{i as T}from"./maps-Q6EvkSNn.js";import{o as E,p as D,t as O}from"./skins-BcG9JuD2.js";import{n as k,t as ne}from"./settings-DflCBOyq.js";import{n as re}from"./roles-jaFwKRmq.js";import{r as ie,t as ae}from"./scale-C2AUHq8G.js";import{i as oe,n as se,o as ce}from"./store-exTj3ZvA.js";import{m as A}from"./collection-D3w5_L8M.js";import{o as j}from"./glb-mounts-CxkKgpp6.js";import{i as M,n as le,r as N,t as P}from"./glb-showcase-2aaMTQLs.js";import{r as F,s as I,t as ue}from"./portraits-jdU8BxW4.js";import{c as de}from"./team-Bq2XsWpz.js";import{l as fe,s as L}from"./trial-Bjz2HWj4.js";import{t as pe}from"./role-icons-BP1pkvJ3.js";import{a as R}from"./roster-tO7GpKxU.js";import{l as me,s as he}from"./common-a7ZPFoHl.js";import{a as z,c as B,r as V,t as ge}from"./art-CjcPfWPW.js";import{i as _e,r as ve}from"./match-C9bmxO8e.js";import{a as H,c as U,o as ye,r as W,s as be,t as G}from"./hero-gate-Bu-o3MCo.js";import{i as K,n as xe,r as Se}from"./title-BPrADUCr.js";import{r as q}from"./world-rj2-hpt-.js";import{n as J}from"./map-picker-B0WyqUYi.js";import{c as Ce,n as we,o as Te,s as Ee}from"./loadout-FM7Ob5cx.js";import{a as De}from"./draft-b8n26JM4.js";import{n as Oe}from"./entry--Yo7d6Vi.js";import{E as Y,s as ke}from"./loading-cards-DBDnwmYq.js";var Ae=class{canvas;art=new ge;title=t(`div`,`sp-title-host`);liveVoxel=null;liveGlb=null;liveHost=t(`div`,`sp-live`);toggle=t(`button`,`sp-3d`);heroId=``;skin;classic=null;offDrift=null;constructor(){B()?(this.canvas=t(`div`,`sp-viewer`),this.toggle.type=`button`,this.toggle.textContent=`3D`,this.toggle.title=`Rotate the live 3D model`,this.toggle.addEventListener(`click`,()=>this.setLive(!(this.liveVoxel||this.liveGlb))),this.liveHost.hidden=!0,this.canvas.append(this.art.el,this.title,this.liveHost,this.toggle),this.offDrift=Y(this.canvas,this.art.el,8),this.art.onFail=()=>{this.toggle.hidden=!0,this.title.hidden=!0,this.setLive(!0)}):(this.classic=new ue,this.canvas=this.classic.canvas)}disposeLive(){this.liveVoxel?.dispose(),this.liveVoxel=null,this.liveGlb&&(this.liveGlb.dispose(),this.liveGlb=null,M())}setLive(e){let t=!!(this.liveVoxel||this.liveGlb);e&&!t?this.mountLive():!e&&t&&this.disposeLive();let n=!!(this.liveVoxel||this.liveGlb);this.liveHost.hidden=!n,this.canvas.classList.toggle(`live`,n),this.toggle.textContent=n?`Art`:`3D`,this.toggle.title=n?`Back to the splash art`:`Rotate the live 3D model`}mountLive(){if(this.disposeLive(),ee&&te[this.heroId]){let e=te[this.heroId].colors.primary;this.liveGlb=new P(this.heroId,e),this.liveHost.append(this.liveGlb.el)}else this.liveVoxel=new ue,this.liveHost.append(this.liveVoxel.canvas),this.liveVoxel.setHero(this.heroId,this.skin)}setHero(e,t){if(this.classic)return this.classic.setHero(e,t);this.heroId=e,this.skin=t,this.canvas.parentElement?.classList.add(`has-splash`),this.art.set({heroId:e,skin:t,size:`large`},`now`),this.title.innerHTML=V(e,t),(this.liveVoxel||this.liveGlb)&&this.mountLive();let n=C.findIndex(t=>t.id===e);z([n+1,n-1,n+2,n-2].map(e=>C[e]).filter(e=>!!e).map(e=>({heroId:e.id,skin:A(e.id),size:`large`})))}dispose(){if(this.offDrift?.(),this.offDrift=null,this.classic)return this.classic.dispose();this.disposeLive(),this.art.dispose(),this.canvas.remove()}},je=[`all`,`tank`,`fighter`,`assassin`,`mage`,`marksman`,`support`],Me=`va.solo.pickTimer.v2`;function Ne(){if(typeof window<`u`&&typeof localStorage<`u`)try{localStorage.getItem(Me)===null&&(localStorage.setItem(Me,`1`),ce(e=>{e.prefs.pickTimer=!1}))}catch{}}function Pe(e,t){return e&&t}Ne();var Fe=45,X=15;function Ie(e,t){let n=se().heroes,r=null,i=0;for(let t of e){let e=n[t.id]?.games??0;e>i&&(i=e,r=t)}return r??t}function Le(t){let n=W(t);return n===`owned`?``:n===`rotation`?`<div class="va-gate-line free"><b>Free this week</b><small>Try it in any match until Monday. Buy it in the Shop to keep it - ${e(G(t))}.</small></div>`:`<div class="va-gate-line"><b>${e(G(t))}</b><small>${e(H(t))}</small></div>`}function Re(n,r){if(U(r))return;let i=t(`div`,`va-modal`);i.innerHTML=`<div class="va-modal-card va-panel"><div class="va-modal-head"><b>Locked hero</b></div><div class="va-scroll"><p>${e(H(r))}</p><p>Open the Shop from the home screen to buy heroes with battle points.</p></div><div class="va-modal-foot"><button class="va-btn primary" type="button">OK</button></div></div>`,n.appendChild(i),i.querySelector(`button`).addEventListener(`click`,()=>i.remove())}function ze(){let e=new URLSearchParams(location.search).get(`seed`);return e!==null&&Number.isFinite(Number(e))?Number(e):Math.floor(Math.random()*1e9)}function Be(e){let t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim());if(!t)return e;let n=t[1].length===3?t[1].replace(/./g,e=>e+e):t[1],r=parseInt(n.slice(0,2),16)/255,i=parseInt(n.slice(2,4),16)/255,a=parseInt(n.slice(4,6),16)/255,o=e=>e<=.03928?e/12.92:((e+.055)/1.055)**2.4,s=.2126*o(r)+.7152*o(i)+.0722*o(a);if(s>=.36)return e;let c=Math.min(.78,Math.max(0,(.46-s)/(1-s))**.55),l=(e,t)=>Math.round((e+(t-e)*c)*255).toString(16).padStart(2,`0`);return`#${l(r,.933)}${l(i,.957)}${l(a,1)}`}var Z=null;function Ve(){return Z||(Z=new h({antialias:!0,alpha:!0,powerPreference:`high-performance`}),Z.outputColorSpace=c,Z.toneMapping=4,Z.toneMappingExposure=1.18,Z.setClearColor(0,0)),Z}function He(){Z?.dispose(),Z=null}function Ue(e){let t=new u,n=new _(new b(1.12,64),new p({color:461850,roughness:.85,metalness:.18,transparent:!0,opacity:.94}));n.rotation.x=-Math.PI/2,n.position.y=.001;let r=new g({color:4114175,transparent:!0,opacity:.72,side:2}),i=new _(new f(1.09,1.135,72),r);i.rotation.x=-Math.PI/2,i.position.y=.004;let a=new g({color:e,transparent:!0,opacity:.05,side:2}),o=new _(new f(.66,.92,64),a);return o.rotation.x=-Math.PI/2,o.position.y=.003,t.add(n,i,o),{group:t,runeMat:a}}function We(e,t){let n=t&&t!=="default"?D(t):null,r=n?new y(n.ramp[2]).lerp(new y(n.accent),.35).lerp(new y(16777215),.22):null,i=/skin|face|eye|hair|mouth|teeth|brow|lip/i;e.traverse(e=>{let t=e;if(!t.isMesh||!t.material)return;let n=(Array.isArray(t.material)?t.material:[t.material]).map(e=>{let n=e;if(!n.isMeshStandardMaterial&&!e.isMeshPhysicalMaterial)return e;let a=n.userData.__hsSkinCloned?n:n.clone();a.userData.__hsSkinCloned||(a.userData.__hsSkinCloned=!0,a.userData.__origColor=n.color.clone(),a.userData.__origEmissive=n.emissive.clone(),a.userData.__origEmissiveI=n.emissiveIntensity);let o=a.userData.__origColor,s=a.userData.__origEmissive,c=a.userData.__origEmissiveI;return a.emissive.copy(s),a.emissiveIntensity=c,!r||i.test(a.name)||i.test(t.name)?a.color.copy(o):a.color.copy(o).lerp(r,.22),a.needsUpdate=!0,a});t.material=Array.isArray(t.material)?n:n[0]})}var Ge=class{heroId;headPad;shiftX;el=t(`div`,`cx-glb-stage`);scene=new s;turntable=new u;camera=new v(28,1,.1,40);hero=null;mount=null;riderHeight=0;raf=0;alive=!0;lastT=0;yaw=.24;targetYaw=.24;dragging=!1;dragX=0;ro=null;minY=0;maxY=1.9;footOffX=0;footOffZ=0;baseAccent;rimLight;runeMat;skinId;constructor(e,t,n=.28,r=0,i=O){this.heroId=e,this.headPad=n,this.shiftX=r,this.skinId=i||`default`,this.el.dataset.state=`loading`,this.el.title=`Drag to rotate 3D hero`,this.baseAccent=new y(t||`#f2b544`);let a=new x(16186367,6056068,1.6),s=new o(16774367,2.35);s.position.set(-2.6,5.4,4.8);let c=new o(11195647,.95);c.position.set(3.8,2.6,3),this.rimLight=new o(this.baseAccent.clone().lerp(new y(16770979),.45),1.65),this.rimLight.position.set(2.4,3.2,-4.2),this.scene.add(a,s,c,this.rimLight),this.scene.add(this.turntable);let l=Ue(this.baseAccent);this.runeMat=l.runeMat,this.turntable.add(l.group),this.updateSkinLighting(),this.el.addEventListener(`pointerdown`,e=>{e.button===0&&(this.dragging=!0,this.dragX=e.clientX,this.el.classList.add(`drag`),this.el.setPointerCapture(e.pointerId))}),this.el.addEventListener(`pointermove`,e=>{if(!this.dragging)return;let t=e.clientX-this.dragX;this.dragX=e.clientX,this.targetYaw+=t*.012});let u=()=>{this.dragging=!1,this.el.classList.remove(`drag`)};this.el.addEventListener(`pointerup`,u),this.el.addEventListener(`pointercancel`,u),this.init()}async init(){let e=await N(this.heroId);if(!this.alive||!e){this.el.dataset.state=`failed`;return}let t=Ve();t.domElement.parentElement!==this.el&&(t.domElement.className=`cx-glb-canvas`,this.el.append(t.domElement));let n=await j(this.heroId);if(!this.alive)return;this.mount=n?.mount??null,this.riderHeight=n?.riderHeight??1.85,this.hero=new S(e,this.heroId,this.riderHeight,!1),this.hero.viewerAnchor=!n,this.hero.mounted=!!n,n&&this.turntable.add(n.mount.root),We(this.hero.root,this.skinId),this.turntable.rotation.y=this.yaw,this.turntable.add(this.hero.root),this.hero.update(0,0,0,0,0,.24,``);let r=new l;this.mount?(this.mount.idle(0,0),this.mount.seat(this.hero,this.riderHeight)):this.hero.footMidpointLocal(r)&&(this.footOffX=-r.x,this.footOffZ=-r.z,this.hero.resetFootLocks(),this.hero.update(this.footOffX,0,this.footOffZ,0,0,.001,``)),this.hero.root.updateMatrixWorld(!0);let i=new m().setFromObject(this.hero.root);this.mount&&i.expandByObject(this.mount.root),Number.isFinite(i.min.y)&&Number.isFinite(i.max.y)&&i.max.y>i.min.y+.3&&(this.minY=Math.min(-.12,i.min.y),this.maxY=Math.max(1.85,i.max.y)),this.mount&&(this.minY-=.5);let a=()=>{let e=Math.max(100,this.el.clientWidth),n=Math.max(88,this.el.clientHeight);t.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),t.setSize(e,n,!1);let r=e/n;this.camera.aspect=r,this.camera.updateProjectionMatrix();let i=d.degToRad(this.camera.fov),a=(this.maxY-this.minY+this.headPad)*.56/Math.tan(i/2),o=r<.72?1.9/Math.max(.45,r):0,s=Math.max(4.4,a,o),c=(this.minY+this.maxY)*.5+.04,l=this.shiftX*Math.min(1.3,r*.55);this.camera.position.set(l,c+.32,s),this.camera.lookAt(l,c-.06,0)};a(),typeof ResizeObserver<`u`&&(this.ro=new ResizeObserver(a),this.ro.observe(this.el)),this.el.dataset.state=`ready`,this.lastT=performance.now();let o=e=>{if(!this.alive||!this.hero||t.domElement.parentElement!==this.el)return;let n=Math.min(.05,Math.max(.001,(e-this.lastT)/1e3));this.lastT=e,this.yaw+=(this.targetYaw-this.yaw)*Math.min(1,n*10),this.turntable.rotation.y=this.yaw,this.hero.update(this.footOffX,0,this.footOffZ,0,0,n,``),this.mount?.idle(e/1e3,n),this.mount?.seat(this.hero,this.riderHeight),t.render(this.scene,this.camera),this.raf=requestAnimationFrame(o)};t.render(this.scene,this.camera),this.raf=requestAnimationFrame(o)}updateSkinLighting(){let e=this.skinId&&this.skinId!=="default"?D(this.skinId):null,t=e?new y(e.accent):this.baseAccent;this.rimLight.color.copy(t).lerp(new y(16770979),e?.22:.45),this.rimLight.intensity=e?2.15:1.65,this.runeMat.color.copy(t),this.runeMat.opacity=e?.34:.22}setSkin(e){this.skinId=e||`default`,this.updateSkinLighting(),this.hero&&We(this.hero.root,this.skinId)}dispose(){this.alive=!1,cancelAnimationFrame(this.raf),this.ro?.disconnect(),this.ro=null,this.hero&&=(this.turntable.remove(this.hero.root),null),this.mount?.dispose(),this.mount=null,this.el.remove()}};function Ke(){if(document.getElementById(`va-hs-ux`))return;let e=document.createElement(`style`);e.id=`va-hs-ux`,e.textContent=`
    .va-select .cx-glb-stage { position: absolute; inset: 0; z-index: 1; pointer-events: auto; cursor: grab; touch-action: pan-y; }
    .va-select .cx-glb-stage.drag { cursor: grabbing; }
    .va-select .cx-glb-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }

    /* Desktop & Prepare: never truncate the lane helper subtitle mid-parenthesis. */
    .va-select .va-lanes .lane-head { flex-wrap: wrap; row-gap: 2px; column-gap: 8px; }
    .va-select .va-lanes .lane-head small { white-space: normal; overflow: visible; text-overflow: clip; line-height: 1.25; }

    /* Live painterly 3D GLB & Splash showcase inside Hero Select .viewbox (leaves room for Loadout + Skins above sticky footer) */
    .va-detail .viewbox,
    .va-detail .viewbox.has-splash,
    .va-detail .viewbox.has-glb {
      height: clamp(188px, 23.5vh, 216px) !important;
      max-height: clamp(188px, 23.5vh, 216px) !important;
    }
    .va-detail .viewbox.has-glb {
      border: 1px solid color-mix(in srgb, var(--accent, #f2b544) 42%, var(--edge));
      background:
        radial-gradient(ellipse 88% 82% at 66% 48%, color-mix(in srgb, var(--accent, #f2b544) 20%, #16223c), #090e1c 86%) !important;
    }
    .va-detail .viewbox .cx-glb-stage,
    .va-detail .viewbox .cx-glb-canvas,
    .va-detail .viewbox .sp-viewer,
    .va-detail .viewbox .sp-art,
    .va-detail .viewbox canvas {
      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
    }
    .va-detail .viewbox.has-splash {
      background: #080d18 !important;
    }
    .va-detail .viewbox .sp-art img,
    .va-detail .viewbox .sp-viewer img {
      -webkit-mask-image: radial-gradient(ellipse 72% 88% at 50% 48%, #000 56%, transparent 98%);
      mask-image: radial-gradient(ellipse 72% 88% at 50% 48%, #000 56%, transparent 98%);
    }
    .va-detail .viewbox .sp-title-host,
    .va-detail .viewbox .sp-title {
      position: relative;
      z-index: 4 !important;
    }
    .va-detail .viewbox.has-glb::after {
      content: '';
      position: absolute;
      left: 0; right: 0; bottom: 0;
      height: 44%;
      background: linear-gradient(to top, rgba(7, 11, 22, 0.92) 8%, rgba(7, 11, 22, 0.42) 58%, transparent);
      pointer-events: none;
      z-index: 2;
    }
    .va-detail .viewbox.has-glb + .nm,
    .va-detail .viewbox.has-glb + .nm + .ti { display: none; }
    .va-detail .va-glb-banner {
      position: absolute; left: 10px; right: auto; max-width: 56%; bottom: 8px; z-index: 3;
      pointer-events: none; display: flex; flex-direction: column; gap: 1px;
      text-shadow: 0 2px 6px rgba(0, 0, 0, 0.92);
    }
    .va-detail .va-glb-banner .g-role {
      font-size: max(10px, calc(11 * var(--u))); font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;
      color: #d6e2f8; display: flex; align-items: center; gap: 6px;
    }
    .va-detail .va-glb-banner .g-role b { font-weight: 900; }
    .va-detail .va-glb-banner .g-name {
      font-size: max(20px, calc(28 * var(--u))); font-weight: 900; line-height: 1.05; letter-spacing: 0.03em; text-transform: uppercase;
    }
    .va-detail .va-glb-banner .g-sub {
      font-size: max(11px, calc(12 * var(--u))); font-style: italic; color: #c7d4ee; line-height: 1.2;
    }
    .va-detail .va-glb-toggle {
      position: absolute; top: 8px; right: 8px; z-index: 5; pointer-events: auto; cursor: pointer;
      padding: 3px 9px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, 0.28);
      background: rgba(8, 13, 25, 0.78); color: #eaf1ff; font: 800 11px/1.3 system-ui, sans-serif;
      letter-spacing: 0.05em; text-transform: uppercase;
    }
    .va-detail .va-glb-toggle:hover { border-color: var(--gold); color: var(--gold); }

    /* Prepare for battle: live painterly 3D hero stage replacing the empty dark void */
    .va-sel-prep .pp-body {
      grid-template-columns: minmax(210px, 0.72fr) minmax(0, 1.55fr);
      overflow: hidden;
    }
    .va-sel-prep .pp-team { overflow-y: auto; align-content: start; }
    .va-sel-prep .pp-me {
      display: flex; flex-direction: column; min-height: 0; height: 100%;
      gap: max(6px, calc(10 * var(--u)));
    }
    .va-sel-prep .pp-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
    .va-sel-prep .pp-sub { font-size: var(--fs-s); color: var(--muted); text-transform: capitalize; }
    .va-sel-prep .pp-stage {
      position: relative; flex: 1 1 auto; min-height: 220px; border-radius: 12px; overflow: hidden;
      border: 1px solid color-mix(in srgb, var(--accent, #f2b544) 44%, var(--edge));
      background:
        radial-gradient(ellipse 72% 72% at 50% 62%, color-mix(in srgb, var(--accent, #f2b544) 24%, #1a2a4a), #080d1a 84%);
      box-shadow: inset 0 0 36px rgba(0, 0, 0, 0.45);
    }
    .va-sel-prep .pp-stage-tag {
      position: absolute; left: 12px; bottom: 10px; z-index: 3; pointer-events: none;
      font-size: 11px; color: rgba(235, 242, 255, 0.86); background: rgba(8, 13, 24, 0.68);
      border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 999px; padding: 3px 10px;
    }
    .va-sel-prep .pp-stage-tag span { color: var(--gold); font-weight: 700; }
    .va-sel-prep .pp-stage-fallback {
      position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
      pointer-events: none;
    }
    .va-sel-prep .pp-stage-fallback img {
      width: min(200px, 55%); aspect-ratio: 1; border-radius: 16px; object-fit: cover;
      border: 2px solid color-mix(in srgb, var(--accent, #f2b544) 55%, var(--edge));
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
    }

    /* Landscape phone (844x390 and similar short viewports): zero title slicing + Loadout bar always visible & tappable */
    @media (max-height: 500px) {
      .va-select { padding: 5px 8px; gap: 4px; }
      .va-select .va-sel-head { gap: 4px 6px; }
      .va-select .va-sel-head h1 { font-size: 15px; }
      .va-select .va-sel-head .roles { gap: 4px; }
      .va-select .va-sel-head .va-chip { padding: 3px 7px; font-size: 10px; min-height: 24px; }
      .va-detail-scroll { padding: 4px 7px; }
      .va-detail .viewbox,
      .va-detail .viewbox.has-splash,
      .va-detail .viewbox.has-glb {
        order: -4 !important;
        height: clamp(92px, 24vh, 100px) !important;
        margin: 0 0 2px !important;
      }
      .va-detail .lobar-slot { order: -3 !important; margin: 0; }
      .va-detail .va-skin-slot { order: -2 !important; }
      .va-detail .va-gate-line { order: -1 !important; margin: 2px 0; padding: 2px 6px; font-size: 9.5px; }
      .va-detail .va-glb-banner { left: 7px; right: auto; max-width: 56%; bottom: 4px; gap: 0; }
      .va-detail .va-glb-banner .g-role { font-size: 8.5px; }
      .va-detail .va-glb-banner .g-name { font-size: 14px; line-height: 1.02; }
      .va-detail .va-glb-banner .g-sub { display: none; }
      .va-detail .sp-title { padding: 6px 8px; padding-top: 22px; }
      .va-detail .va-glb-toggle { top: 4px; right: 4px; padding: 2px 7px; font-size: 9px; }
      .va-detail .viewbox > button:not(.va-glb-toggle):not(.sp-3d) { transform: scale(0.72); transform-origin: top left; top: 4px !important; left: 4px !important; }
      .va-detail .va-mastery-slot { display: none; }
      .va-detail .va-lobar { margin: 2px 0 2px; gap: 3px; flex-wrap: nowrap; }
      .va-detail .va-lobar .chip { padding: 2px 4px; font-size: 9px; min-height: 23px; gap: 2.5px; white-space: nowrap; flex: 0 1 auto; }
      .va-detail .va-lobar .chip .g { width: 12px; height: 12px; }
      .va-detail .va-lobar .chip.edit { margin-left: auto; flex: 0 0 auto; padding: 2px 6px; font-size: 9px; }
      .va-detail .va-skins { margin: 1px 0; padding: 2px 5px; }
      .va-detail .va-skins-head { margin-bottom: 2px; font-size: 9px; }
      .va-detail .va-skin-row { gap: 4px; padding-bottom: 0; }
      .va-detail .va-skinchip { min-width: 54px; padding: 2px 3px; gap: 1px; }
      .va-detail .va-skinchip .sw { width: 16px; height: 16px; }
      .va-detail .va-skinchip b { font-size: 8.5px; }
      .va-detail .va-skinchip i { font-size: 7.5px; }
      .va-detail .va-skininfo { display: none; }
      .va-detail .va-detail-foot { padding: 4px 7px; gap: 3px 5px; }
      .va-detail .va-detail-foot .va-lanes { gap: 2px; }
      .va-detail .va-detail-foot .va-lanes .lane-head b { font-size: 9px; }
      .va-detail .va-detail-foot .va-lanes .lane-row { margin-top: 8px; }
      .va-detail .va-detail-foot .va-lanes .lane-chip { padding: 2px 2px; min-height: 21px; font-size: 8.5px; overflow: visible; }
      .va-detail .va-detail-foot .va-lanes .lane-chip i { top: -8px; font-size: 7.5px; line-height: 9px; padding: 0 3px; }
      .va-detail .va-detail-foot .sides { display: inline-flex; flex: 0 0 auto; }
      .va-detail .va-detail-foot .sides .va-seg-btn { padding: 3px 6px; font-size: 9.5px; min-height: 24px; }
      .va-detail .va-detail-foot .lock { flex: 1 1 110px; min-width: 0; min-height: 26px; padding: 3px 12px !important; font-size: 9.5px !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .va-detail .va-detail-foot .tryh { flex: 1 1 0; min-height: 26px; padding: 3px 6px; font-size: 9.5px; }
      .va-detail .va-detail-foot.is-gated .sides { display: none; }

      /* Phone Prepare for battle: clean full-frame 3 zones (hides Choose your hero header + dual clock) */
      .va-sel-prep { top: calc(5px + var(--safe-t)); bottom: calc(5px + var(--safe-b)); }
      .va-sel-prep header { padding: 4px 10px; font-size: 14px; }
      .va-sel-prep footer { padding: 4px 10px; }
      .va-sel-prep footer .go { min-height: 32px; min-width: 140px; padding: 4px 16px; font-size: 13px; }
      .va-sel-prep .pp-body {
        grid-template-columns: 184px minmax(0, 1fr);
        gap: 8px; padding: 6px 8px; overflow: hidden;
      }
      .va-sel-prep .pp-team { gap: 3px; }
      .va-sel-prep .pp-team li { min-height: 36px; padding: 2px 5px; }
      .va-sel-prep .pp-me {
        display: grid;
        grid-template-columns: minmax(0, 1.08fr) minmax(170px, 0.92fr);
        grid-template-rows: auto auto 1fr;
        gap: 4px 8px; align-content: start; height: 100%; min-height: 0;
      }
      .va-sel-prep .pp-head { grid-column: 1; grid-row: 1; gap: 2px; }
      .va-sel-prep .pp-me .nm { font-size: 17px; line-height: 1.1; }
      .va-sel-prep .pp-sub { font-size: 10px; }
      .va-sel-prep .pp-me .va-lanes { grid-column: 1; grid-row: 2; }
      .va-sel-prep .pp-me .lo-slot { grid-column: 1; grid-row: 3; align-self: start; }
      .va-sel-prep .pp-me .va-lobar { margin: 2px 0 0; gap: 4px; }
      .va-sel-prep .pp-me .va-lobar .chip { padding: 3px 7px; font-size: 10px; min-height: 26px; }
      .va-sel-prep .pp-stage { grid-column: 2; grid-row: 1 / span 3; min-height: 0; height: 100%; }
      .va-sel-prep .pp-stage-tag { left: 6px; bottom: 5px; font-size: 9px; padding: 2px 7px; }
    }
  `,document.head.appendChild(e)}function Q(o,s,c,l={}){ie(o),ae(o),Ke();let u=t=>{ne(),t.difficulty=k().difficulty,t.mapId=J();let n=T(t.mapId),r;if(t.tutorial&&(t.heroId=q()),!t.online&&!t.tutorial&&!t.practice){t.seed??=ze(),n.rules?.randomHeroes&&!t.spectate&&!t.lineup&&(t.heroId=_e(t.seed,be(s.map(e=>e.id))));let i=Object.fromEntries(s.map(e=>[e.id,e])),a=t.spectate?void 0:t.loadout?.lane,o=t.lineup??ve(t.seed,s.map(e=>e.id),t.heroId,t.team,{map:n,heroes:i,lane:a}),c=t.team===0?0:5,l=de([...o.blue.map((e,t)=>({playerId:t,team:0,def:i[e]})),...o.red.map((e,t)=>({playerId:5+t,team:1,def:i[e]}))].map(e=>({...e,...e.playerId===c&&a?{wants:a}:{}})),n),u=(n,r,i)=>{let a=s.find(e=>e.id===n),o=a.combos??[],c=o[Math.floor(Math.random()*o.length)],u=t.spectate||i===t.team?l[i*5+r]:void 0;return{name:e(a.name),color:a.colors.primary,portrait:B()?``:F(n),me:!t.spectate&&i===t.team&&r===0,...c?{combo:{keys:e(L(a,c)),line:e(`${c.name}: ${L(a,c)} - ${c.tip}`)}}:{},...u?{lane:u}:{}}},d=s.find(e=>e.id===t.heroId)??s[0],f=ke({roster:s,ids:o,seed:t.seed,team:t.team,spectate:t.spectate,mapId:t.mapId,difficulty:t.difficulty,loadout:t.loadout??Te(d)},e=>F(e)),p=(e,t,n)=>{let r=(t===0?f.blue:f.red)[n]?.card;return r?{...e,card:r,...B()?{portrait:``}:{}}:e};r={blue:o.blue.map((e,t)=>p(u(e,t,0),0,t)),red:o.red.map((e,t)=>p(u(e,t,1),1,t))}}let i=s.find(e=>e.id===t.heroId)??s[0],a=performance.now(),l=i.combos??[],u=!t.spectate&&!t.tutorial?l[Math.floor(Math.random()*l.length)]:void 0,d=K(o,t.tutorial?`Tutorial`:t.practice?`Practice: ${i.name.split(`,`)[0]}`:t.spectate?`Bot match`:t.online?`Connecting...`:i.name,i.colors.primary,F(i.id),r,{splash:{heroId:i.id,mapId:t.mapId},...t.spectate?{}:{allyTeam:t.team},...u?{comboTip:`${e(u.name)}: <b>${e(L(i,u))}</b> - ${e(u.tip)}`}:{}});I(),d.whenReady().then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{try{c(t)}finally{window.setTimeout(()=>d.done(),Math.max(250,(r?1600:0)-(performance.now()-a)))}})))};l.practice?f(void 0,!0):l.start===`play`?xe()===`draft`&&!T(J()).rules?.randomHeroes?d():f():l.start===`spectate`?u({heroId:s[0].id,team:0,spectate:!0}):Se(o,{onPlay:()=>f(),onDraft:e=>d(e),onOnline:e=>f(e),onTutorial:()=>u({heroId:q(),team:0,spectate:!1,tutorial:!0}),onPractice:()=>f(void 0,!0),onSpectate:()=>u({heroId:s[0].id,team:0,spectate:!0})}),w().setScene(`menu`);function d(e){if(T(J()).rules?.randomHeroes){let e=t(`div`,`va-modal`);e.innerHTML=`<div class="va-modal-card va-panel"><div class="va-modal-head"><b>Draft pick</b></div><div class="va-scroll"><p>This arena deals random heroes, so there is nothing to draft. Choose another arena on the title screen, or use Play vs AI.</p></div><div class="va-modal-foot"><button class="va-btn primary" type="button">OK</button></div></div>`,o.appendChild(e),e.querySelector(`button`).addEventListener(`click`,()=>{e.remove(),Q(o,s,c)});return}let n=ze();w().setScene(`select`),De(o,s,n,e=>u({heroId:e.heroId,team:e.team,spectate:!1,seed:n,lineup:e.lineup,loadout:e.loadout}),()=>Q(o,s,c),e)}function f(d,f=!1){let p=t(`div`,`va-ui va-screen va-select hs-optb`),m=T(J()),h=f?`TRAINING GROUND`:m.name.toUpperCase();p.innerHTML=`
      <div class="hs-bg" aria-hidden="true"></div>
      <div class="hs-stage-wrap"><div class="hs-stage-box"></div></div>
      <header class="va-sel-head">
        <div class="hs-hd-left">
          <button class="va-btn small back" type="button">&lsaquo; BACK</button>
          <h1>${f?`PRACTICE`:`HERO SELECT`} &middot; ${e(h)}</h1>
          <span class="va-mapchip" hidden></span>
          <span class="va-metachip" hidden></span>
        </div>
        <div class="hs-hd-right">
          <div class="sides"><button class="va-seg-btn on" data-team="0" type="button">Blue</button><button class="va-seg-btn" data-team="1" type="button">Red</button></div>
          <button class="va-btn small rand" type="button">Random</button>
          <span class="va-sel-timer" hidden><button class="clk" type="button" title="Pick timer on / off">&#9201;</button><b class="n">45S</b></span>
        </div>
      </header>
      <aside class="va-sel-team" hidden><ol></ol></aside>
      <aside class="va-detail va-panel">
        <div class="va-detail-scroll va-scroll"></div>
        <div class="hs-insp-lanes"><div class="lane-slot"></div></div>
      </aside>
      <section class="hs-bottom-dock">
        <div class="hs-dock-bar">
          <div class="roles va-scroll" role="tablist" aria-label="Role filter"></div>
          <label class="hs-search" aria-label="Search heroes">
            <span class="hs-search-ic" aria-hidden="true">&#128269;</span>
            <input class="hs-search-input" type="search" placeholder="Search..." autocomplete="off" spellcheck="false" />
          </label>
          <div class="lobar-slot"></div>
          <div class="hs-dock-cta">
            <button class="va-btn big tryh" type="button" hidden>Try 1v1</button>
            <button class="va-btn primary big lock" type="button">LOCK IN</button>
          </div>
        </div>
        <div class="cards va-scroll"></div>
      </section>`,o.appendChild(p),w().setScene(`select`);let g=p.querySelector(`.cards`),_=p.querySelector(`.va-detail-scroll`),v=p.querySelector(`.hs-stage-wrap .hs-stage-box`),y=p.querySelector(`.roles`),b=p.querySelector(`.hs-search-input`),x=p.querySelector(`.lock`),S=p.querySelector(`.tryh`);S.addEventListener(`click`,()=>void i(()=>import(`./trial-setup-B8rgL-ne.js`).then(e=>e.o).then(e=>e.openTrialSetup(p,M.id)),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29]),import.meta.url)),p.querySelector(`.va-mapchip`).textContent=f?`Training Ground: dummies, DPS meter, cheats`:`${d?`Preferred map`:`Map`}: ${m.name}${m.rules?.randomHeroes&&!d?` (random heroes)`:``}`,f&&(p.querySelector(`.sides`).style.display=`none`);let te=p.querySelector(`.va-metachip`),C=()=>void(te.innerHTML=me());C();let D=new Ae,O=null,k=null,ne=0,ie=!1,ae=()=>{O?.dispose(),O=null,k?.dispose(),k=null,D.dispose(),He()},j=Object.fromEntries(s.map(e=>[e.id,e])),M=s.find(e=>e.id===`kaito`&&R(e.id))??s.find(e=>R(e.id))??s[0],N=0,P=f?null:Ce({def:()=>M,map:()=>m,label:d?`Your lane (if free)`:`Your lane`,onChange:()=>(Fe(),Y())});P?p.querySelector(`.lane-slot`).replaceWith(P.el):p.querySelector(`.hs-insp-lanes`).remove();let I=`all`,ue=``,z=1,B=!f&&!d,V=B?ze():0,ge=p.querySelector(`.va-sel-team`),H=p.querySelector(`.va-sel-timer`);ge.hidden=!B,H.hidden=!B,Ne();let U=Pe(B,se().prefs.pickTimer),K=45,xe=0,Se=()=>{H.classList.toggle(`off`,!U),H.classList.toggle(`low`,U&&K<=10),H.querySelector(`.n`).textContent=U?`${Math.max(0,Math.ceil(K))}S`:`OFF`},q=()=>window.clearInterval(xe),De=()=>{if(q(),!U)return Se();xe=window.setInterval(()=>{if(!p.isConnected)return q();if(K-=.25,Se(),K<=0){q();let e=s.filter(e=>R(e.id)),t=ye(M.id,e.map(e=>e.id));if(!t)return;let n=Ie(e,s.find(e=>e.id===t)??M);n!==M&&$(n),Ze()}},250),Se()};H.querySelector(`.clk`).addEventListener(`click`,()=>{U=!U,ce(e=>{e.prefs.pickTimer=U}),K=45,De()});let Y=()=>{if(!B)return;let t=P?.get(),n=ve(V,s.map(e=>e.id),M.id,N,{map:m,heroes:j,lane:t}),r=N===0?n.blue:n.red,i=N===0?0:5,a=[...n.blue.map((e,t)=>({playerId:t,team:0,def:j[e]})),...n.red.map((e,t)=>({playerId:5+t,team:1,def:j[e]}))],o=de(a.map(e=>e.playerId===i?{...e,wants:t}:e),m);ge.querySelector(`ol`).innerHTML=r.map((t,n)=>{let r=j[t]??M,a=F(t,n===0?A(t):void 0),s=o[i+n],c=s?re[s].name.replace(/ Lane$/i,``):``,l=n===0?`You${s?` &middot; ${re[s].name}`:``}`:`Ally ${n}${c?` &middot; ${c}`:``}`;return`<li class="${n===0?`me`:`bot`}"><span class="pic" ${a?`style="background-image:url(${a})"`:``}></span><span class="who"><b>${e(E(r.name).toUpperCase())}</b><small>${l}</small></span></li>`}).join(``)};p.querySelectorAll(`.sides .va-seg-btn`).forEach(e=>e.addEventListener(`click`,()=>{N=Number(e.dataset.team),p.querySelectorAll(`.sides .va-seg-btn`).forEach(t=>t.classList.toggle(`on`,t===e)),Y()}));let ke=(e,t)=>{let n=e.colors.primary,r=t||`default`,i=ee&&!ie;if(i&&O&&v.dataset.heroId===e.id&&v.classList.contains(`has-glb`)){O.setSkin(r);return}let a=++ne;O?.dispose(),O=null,v.dataset.heroId=e.id,v.classList.remove(`has-glb`,`has-splash`),v.innerHTML=``,i?(v.classList.add(`has-glb`),le(e.id).then(t=>{a===ne&&v.isConnected&&!p.classList.contains(`preparing`)&&(t?(O?.dispose(),O=new Ge(e.id,n,.14,0,r),v.prepend(O.el)):(ie=!0,ke(e,r)))})):(v.append(D.canvas),D.setHero(e.id,r))},Me=()=>{let t=M,n=t.colors.primary,r=[{key:`P`,name:t.passive.name,desc:t.passive.description},...t.skills.slice(0,3).map((e,t)=>({key:t===0?`Q`:t===1?`W`:`R`,name:e.name,desc:e.description}))];(z<0||z>=r.length)&&(z=1);let i=r[z]??r[0],a=fe(t),o=a?`${t.title} · ${a.name}`:`${t.title} · ${t.attackType}`,s=`${t.role.toUpperCase()}${t.secondaryRole?` · ${t.secondaryRole.toUpperCase()}`:` · ${t.attackType.toUpperCase()}`}`;_.innerHTML=`
        <div class="hs-insp-top">
          <div class="hs-insp-title">
            <span class="hs-role-pill">${e(s)}</span>
            <div class="nm">${e(t.name.toUpperCase())}</div>
          </div>
          <span class="hs-codex-slot"></span>
        </div>
        <div class="ti">${e(o)}</div>
        ${Le(t.id)}
        <div class="hs-sk-bar" role="tablist" aria-label="Hero skills">
          ${r.map((t,n)=>`<button class="hs-sk-btn${n===z?` on`:``}" type="button" role="tab" aria-selected="${n===z?`true`:`false`}" data-sk-idx="${n}"><b class="k">${t.key}</b><small>${e(t.name)}</small></button>`).join(``)}
        </div>
        <div class="hs-sk-desc"><b class="sk-hd">${e(i.key)} &middot; ${e(i.name)}:</b> ${e(i.desc)}</div>
        <div class="va-skin-slot"></div>`,_.querySelector(`.hs-codex-slot`).append(Oe(t.id,p,!0));let c=_.querySelector(`.hs-sk-desc`);_.querySelectorAll(`.hs-sk-btn`).forEach(t=>{t.addEventListener(`click`,()=>{let n=Number(t.dataset.skIdx),i=r[n];i&&(z=n,_.querySelectorAll(`.hs-sk-btn`).forEach((e,t)=>{let r=t===n;e.classList.toggle(`on`,r),e.setAttribute(`aria-selected`,r?`true`:`false`)}),c.innerHTML=`<b class="sk-hd">${e(i.key)} &middot; ${e(i.name)}:</b> ${e(i.desc)}`)})}),Fe(),P?.refresh();let l=Ee(_.querySelector(`.va-skin-slot`),t,{onPreview:e=>ke(t,e),onChange:()=>{C(),qe(t.id),Y()}});ke(t,l.previewed());let u=!f&&!d&&!!T(J()).rules?.randomHeroes,m=!u&&!R(t.id);S.hidden=!m,S.textContent=`Try 1v1`,x.classList.toggle(`gate-shop`,m),x.innerHTML=m?`<span>${W(t.id)===`starter`?`CLAIM IN SHOP`:`UNLOCK · ${e(G(t.id))}`}</span>`:f?`<span>PRACTICE ${e(E(t.name).toUpperCase())}</span><i aria-hidden="true">&#9656;</i>`:u?`<span>START RANDOM</span><i aria-hidden="true">&#9656;</i>`:`<span>LOCK IN ${e(E(t.name).toUpperCase())}</span><i aria-hidden="true">&#9656;</i>`,x.style.setProperty(`--accent`,n),_.scrollTop=0};function Fe(){let e=p.querySelector(`.lobar-slot`);e&&(e.innerHTML=``,e.append(we(p,()=>M,()=>P?.refresh())))}let X=new Map;for(let n of s){let i=t(`button`,`va-card`);i.type=`button`,i.dataset.hero=n.id,i.style.setProperty(`--c1`,n.colors.primary),i.style.setProperty(`--c2`,n.colors.secondary),i.innerHTML=`<div class="pic"><span class="glyph">${r[n.role]??``}</span>${he(se().heroes[n.id]?.mastery??0)}</div><div class="nm">${e(E(n.name).toUpperCase())}</div><span class="gate"></span>`;let o=fe(n);i.title=o?`${n.name.split(`,`)[0]} - Combo ${L(n,o)}: ${o.tip}`:n.name,a(n)&&i.classList.add(`four`),i.addEventListener(`click`,()=>{$(n),w().pickHero(n.id)}),g.appendChild(i),X.set(n.id,i)}let Z=e=>{let t=X.get(e);if(!t)return;let n=W(e),r=n===`rotation`;t.classList.toggle(`gated`,!r&&n!==`owned`);let i=t.querySelector(`.gate`);i.className=`gate${n===`owned`?``:r?` free`:` locked`}`,i.textContent=G(e)};for(let e of s)Z(e.id);let Ve=()=>{let e=ue.trim().toLowerCase();for(let t of s){let n=I===`all`||t.role===I,r=!e||t.name.toLowerCase().includes(e)||t.title.toLowerCase().includes(e)||t.role.includes(e);X.get(t.id).hidden=!(n&&r)}};b.addEventListener(`input`,()=>{ue=b.value,Ve()});let Ue=W(M.id),We=oe(()=>{if(!p.isConnected)return We();for(let e of s)Z(e.id);C();let e=W(M.id);e!==Ue&&(Ue=e,Me())}),Ke=s.map(e=>e.id),qe=e=>{let t=F(e,A(e)),n=X.get(e)?.querySelector(`.pic`);t&&n&&(n.style.backgroundImage=`url(${t})`),t&&n&&n.classList.add(`img`)},Je=()=>{if(!p.isConnected)return;let e=performance.now();for(;Ke.length&&performance.now()-e<10;)qe(Ke.shift());Ke.length&&requestAnimationFrame(Je)};requestAnimationFrame(Je);function $(e){M=e,Ue=W(e.id),X.forEach((t,n)=>t.classList.toggle(`sel`,n===e.id)),Me(),Y()}let Ye=s.filter(e=>R(e.id)).length;for(let e of je){let r=e===`all`?`ALL (${Ye})`:e.toUpperCase(),i=t(`button`,`va-chip${e===`all`?` on`:``}`,r);i.type=`button`,e!==`all`&&i.style.setProperty(`--c`,n[e]),i.addEventListener(`click`,()=>{I=e,y.querySelectorAll(`.va-chip`).forEach(e=>e.classList.toggle(`on`,e===i)),Ve()}),y.appendChild(i)}p.querySelector(`.back`).addEventListener(`click`,()=>{q(),ae(),p.remove(),f&&l.practice?location.assign(location.pathname):Q(o,s,c)}),p.querySelector(`.rand`).addEventListener(`click`,()=>{let e=s.filter(e=>I===`all`||e.role===I).filter(e=>R(e.id)),t=e.length?e:s.filter(e=>R(e.id)),n=t[Math.floor(Math.random()*t.length)];n&&($(n),w().pickHero(n.id),X.get(n.id)?.scrollIntoView({block:`nearest`,inline:`center`}))});let Xe=!1;function Ze(){if(Xe)return;if((f||d||!T(J()).rules?.randomHeroes)&&!R(M.id))return Re(p,M.id);Xe=!0,q();let e=M;if(w().pickHero(e.id),Pe(B,U))return Qe(e);ae(),p.remove(),u({heroId:e.id,team:f?0:N,spectate:!1,loadout:Te(e),...B?{seed:V}:{},...d?{online:d}:{},...f?{practice:!0}:{}})}x.addEventListener(`click`,Ze);function Qe(r){O?.dispose(),O=null;let i=t(`div`,`va-sel-prep va-panel`),a=T(J()),o=a.rules?.randomHeroes?s.find(e=>e.id===_e(V,be(s.map(e=>e.id))))??r:r,c=Be(o.colors.primary);H.hidden=!0,p.querySelector(`.va-sel-head`)?.setAttribute(`hidden`,``),i.innerHTML=`
        <header><div class="pp-head-left"><b>Prepare for battle</b><span class="pp-meta">${e(a.name)}</span></div><span class="va-sel-timer"><b class="n">15</b></span></header>
        <div class="pp-body">
          <ol class="pp-team"></ol>
          <div class="pp-me">
            <div class="pp-head">
              <div class="nm" style="color:${c}">${e(o.name.split(`,`)[0])}${o===r?``:` <small>(dealt by the arena)</small>`}</div>
              <div class="pp-sub"><span style="color:${n[o.role]}">${o.role}</span> &middot; ${e(o.title)} &middot; ${o.attackType}</div>
            </div>
            <div class="lane-slot"></div>
            <div class="lo-slot"></div>
            <div class="pp-stage" style="--accent:${o.colors.primary}">
              <div class="pp-stage-tag">${e(o.name)} &middot; <span>Drag to rotate</span></div>
            </div>
          </div>
        </div>
        <footer><button class="va-btn primary big go" type="button">Battle!</button></footer>`,p.append(i),p.classList.add(`preparing`);let l=i.querySelector(`.pp-stage`),d=()=>{let n=F(o.id,A(o.id));if(!n)return;let r=t(`div`,`pp-stage-fallback`);r.innerHTML=`<img src="${n}" alt="${e(o.name)}">`,l.prepend(r)};ee?le(o.id).then(e=>{if(l.isConnected){if(!e)return d();k?.dispose(),k=new Ge(o.id,o.colors.primary,.34,0,A(o.id)),l.prepend(k.el)}}):d();let f=Object.fromEntries(s.map(e=>[e.id,e])),m=Ce({def:()=>o,map:()=>a,label:`Your lane`,onChange:()=>(g(),h())});i.querySelector(`.lane-slot`).replaceWith(m.el);let h=()=>{let e=i.querySelector(`.lo-slot`);e.innerHTML=``,e.append(we(p,()=>o,()=>m.refresh()))};function g(){let t=m.get(),n=ve(V,s.map(e=>e.id),o.id,N,{map:a,heroes:f,lane:t}),r=N===0?n.blue:n.red,c=N===0?0:5,l=[...n.blue.map((e,t)=>({playerId:t,team:0,def:f[e]})),...n.red.map((e,t)=>({playerId:5+t,team:1,def:f[e]}))],u=de(l.map(e=>e.playerId===c?{...e,wants:t}:e),a);i.querySelector(`.pp-team`).innerHTML=r.map((t,n)=>{let r=f[t],i=F(t,n===0?A(t):void 0),a=u[c+n];return`<li class="${n===0?`me`:`bot`}"><span class="pic" ${i?`style="background-image:url(${i})"`:``}></span>${pe(a)}<span class="who"><b style="color:${Be(r.colors.primary)}">${e(r.name.split(`,`)[0])}</b><small>${n===0?`You`:`Bot`}${a?` &middot; ${re[a].name}`:``}</small></span></li>`}).join(``)}g(),h();let _=15,v=i.querySelector(`.va-sel-timer .n`),y=window.setInterval(()=>{if(!p.isConnected)return window.clearInterval(y);_-=.25,v.textContent=String(Math.max(0,Math.ceil(_))),v.parentElement.classList.toggle(`low`,_<=5),_<=0&&x()},250),b=!1,x=()=>{b||(b=!0,window.clearInterval(y),ae(),p.remove(),u({heroId:r.id,team:N,spectate:!1,loadout:Te(o),seed:V}))};i.querySelector(`.go`).addEventListener(`click`,x)}$(M),De()}}export{Fe as PICK_SECONDS,X as PREPARE_SECONDS,Ne as initSoloPickTimerDefault,Ie as mostPlayedHero,Pe as shouldShowSoloPrepare,Q as showHeroSelect};