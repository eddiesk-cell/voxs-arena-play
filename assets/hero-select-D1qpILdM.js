const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./trial-setup-COKIN_Vq.js","./rolldown-runtime-DK3Fl9T5.js","./index-CedrMMyj.js","./heroes-BqpV5pfu.js","./math-Bx3pA50h.js","./_kit-BiNRcGH3.js","./skins-BGtu0viI.js","./settings-Cos-UwdG.js","./portraits-DoBFCgKY.js","./vendor-three-271-NCY_.js","./glb-heroes-4zdrIQ4J.js","./body-types-DXRDE2Fe.js","./attack-profiles-CqRq_8xN.js","./quality-C1CF7Z0u.js","./glb-mounts-Crcjf4Me.js","./skin-fx-Cr4_GtE-.js","./glb-showcase-DzbE7wAj.js","./art-DbCVMplC.js","./element-B4I6Dn00.js","./scale-7UYS9t-B.js","./fullscreen-BdpIDCbK.js","./store-BgxYacUf.js","./atlas-xhGr5MFq.js","./rng-Bajq1aa5.js","./icons-D5gLmMMs.js","./role-icons-BdCSZfng.js","./mapdef-YfUTGJkG.js","./combat-C0dm6a1p.js","./map-Bf7jEi2t.js","./attack-timing-BunG8fOz.js","./roles-jaFwKRmq.js","./loadout-Dr-EFmS_.js","./hero-tags-XWmqUlnz.js","./roster-OzF9Us7V.js","./hero-gate-CPHKQIYK.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,n,r,t as i}from"./index-CedrMMyj.js";import{d as a,f as o,ft as s,h as c}from"./math-Bx3pA50h.js";import{C as l,D as u,Et as d,L as f,Q as p,Rt as m,Tt as h,Wt as g,at as _,f as v,g as y,l as b,nt as x,tt as S,ut as C,wt as w,x as T,z as E}from"./vendor-three-271-NCY_.js";import{n as D,t as O}from"./glb-heroes-4zdrIQ4J.js";import{n as k,t as A}from"./heroes-BqpV5pfu.js";import{n as j}from"./game-audio-Ds9BN1Ql.js";import{i as M}from"./maps-BNgD0lKy.js";import{o as ee,p as N,t as te}from"./skins-BGtu0viI.js";import{n as P,t as F}from"./settings-Cos-UwdG.js";import{n as ne}from"./roles-jaFwKRmq.js";import{r as I,t as re}from"./scale-7UYS9t-B.js";import{i as ie,n as ae,o as oe}from"./store-BgxYacUf.js";import{m as L}from"./collection-C9sqX7Fo.js";import{o as R}from"./glb-mounts-Crcjf4Me.js";import{i as z,n as se,r as B,t as ce}from"./glb-showcase-DzbE7wAj.js";import{r as V,s as H,t as U}from"./portraits-DoBFCgKY.js";import{t as le}from"./role-icons-BdCSZfng.js";import{S as W,_ as G,a as ue,c as K,r as de,t as fe,y as pe}from"./art-DbCVMplC.js";import{i as q}from"./roster-OzF9Us7V.js";import{c as me,l as he,s as ge}from"./common-r0ESUMXN.js";import{c as _e}from"./team-Czw5iBl0.js";import{i as ve,r as ye}from"./match-D7n-ojsN.js";import{n as be,r as xe}from"./_types-DnnnbEiF.js";import{a as J,c as Se,o as Ce,r as Y,s as we,t as Te}from"./hero-gate-CPHKQIYK.js";import{i as Ee,n as De,r as Oe}from"./title-Bt6xF24t.js";import{r as ke}from"./world-CVQ_i_KP.js";import{t as X}from"./map-picker-HlTp6mAa.js";import{c as Ae,n as je,o as Me,s as Ne}from"./loadout-eQikjhpi.js";import{a as Pe}from"./draft-DK0aOTT-.js";import{n as Fe}from"./entry-KbolWGQF.js";import{E as Z,s as Ie}from"./loading-cards-_1FndVTu.js";var Le=class{canvas;art=new fe;title=t(`div`,`sp-title-host`);liveVoxel=null;liveGlb=null;liveHost=t(`div`,`sp-live`);toggle=t(`button`,`sp-3d`);heroId=``;skin;classic=null;offDrift=null;constructor(){K()?(this.canvas=t(`div`,`sp-viewer`),this.toggle.type=`button`,this.toggle.textContent=`3D`,this.toggle.title=`Rotate the live 3D model`,this.toggle.addEventListener(`click`,()=>this.setLive(!(this.liveVoxel||this.liveGlb))),this.liveHost.hidden=!0,this.canvas.append(this.art.el,this.title,this.liveHost,this.toggle),this.offDrift=Z(this.canvas,this.art.el,8),this.art.onFail=()=>{this.toggle.hidden=!0,this.title.hidden=!0,this.setLive(!0)}):(this.classic=new U,this.canvas=this.classic.canvas)}disposeLive(){this.liveVoxel?.dispose(),this.liveVoxel=null,this.liveGlb&&(this.liveGlb.dispose(),this.liveGlb=null,z())}setLive(e){let t=!!(this.liveVoxel||this.liveGlb);e&&!t?this.mountLive():!e&&t&&this.disposeLive();let n=!!(this.liveVoxel||this.liveGlb);this.liveHost.hidden=!n,this.canvas.classList.toggle(`live`,n),this.toggle.textContent=n?`Art`:`3D`,this.toggle.title=n?`Back to the splash art`:`Rotate the live 3D model`}mountLive(){if(this.disposeLive(),O&&k[this.heroId]){let e=k[this.heroId].colors.primary;this.liveGlb=new ce(this.heroId,e),this.liveHost.append(this.liveGlb.el)}else this.liveVoxel=new U,this.liveHost.append(this.liveVoxel.canvas),this.liveVoxel.setHero(this.heroId,this.skin)}setHero(e,t){if(this.classic)return this.classic.setHero(e,t);this.heroId=e,this.skin=t,this.canvas.parentElement?.classList.add(`has-splash`),this.art.set({heroId:e,skin:t,size:`large`},`now`),this.title.innerHTML=de(e,t),(this.liveVoxel||this.liveGlb)&&this.mountLive();let n=A.findIndex(t=>t.id===e);ue([n+1,n-1,n+2,n-2].map(e=>A[e]).filter(e=>!!e).map(e=>({heroId:e.id,skin:L(e.id),size:`large`})))}dispose(){if(this.offDrift?.(),this.offDrift=null,this.classic)return this.classic.dispose();this.disposeLive(),this.art.dispose(),this.canvas.remove()}},Re=[`all`,`tank`,`fighter`,`assassin`,`mage`,`marksman`,`support`],ze={none:`Instant`,direction:`Aimed line`,point:`Aimed area`,unit:`Target`},Be=`va.solo.pickTimer.v2`;function Ve(){if(typeof window<`u`&&typeof localStorage<`u`)try{localStorage.getItem(Be)===null&&(localStorage.setItem(Be,`1`),oe(e=>{e.prefs.pickTimer=!1}))}catch{}}function He(e,t){return e&&t}Ve();var Ue=45,We=15;function Ge(e,t){let n=ae().heroes,r=null,i=0;for(let t of e){let e=n[t.id]?.games??0;e>i&&(i=e,r=t)}return r??t}function Q(e,t,n){return`<div class="stat"><span>${e}</span><div class="va-bar"><div style="width:${Math.max(4,Math.min(100,t*100))}%;background:${n}"></div></div></div>`}function Ke(t,n,r,i,a=``){return`<div class="sk"><div class="ic" style="color:${t.color}">${e(t.glyph)}</div><div><b>${e(n)}: ${e(r)}</b>${a?`<span class="meta">${a}</span>`:``}<div class="ds">${e(i)}</div></div></div>`}function qe(e,t){let n=t===3?Math.max(1,e.cooldown.length):o(t),r=c(e.cooldown,n).map(e=>a(Math.round(e*10)/10)).join(`/`),i=c(e.manaCost,n).map(a).join(`/`);return e.kind?`${e.kind===`form`?`Form swap`:`Stance swap`} &middot; CD ${r}s &middot; levels up by itself`:`${ze[e.targeting]??``} &middot; CD ${r}s &middot; ${i} mana${e.charge?` &middot; hold to charge`:``}${e.recast?` &middot; press again`:``}`}function Je(e){return(s(e)?[0,1,3,2]:[0,1,2]).map(t=>{let n=e.skills[t];if(!n)return``;let r=t===2?`Ultimate (${W(e,2,!0)})`:`Skill ${W(e,t)}`;return Ke(n.icon,r,n.name,n.description+(n.tip?` Tip: ${n.tip}`:``),qe(n,t))}).join(``)}function Ye(t){let n=pe(t);if(!n)return``;let r=(t.combos?.length??0)-1;return`<div class="va-combo-tip"><b>Combo: ${e(n.name)}</b><span class="seq">${e(G(t,n))}</span><small>${e(n.tip)}${r>0?` (+${r} more in the in-match Hero guide)`:``}</small></div>`}function Xe(t){let n=Y(t);return n===`owned`?``:n===`rotation`?`<div class="va-gate-line free"><b>Free this week</b><small>Try it in any match until Monday. Buy it in the Shop to keep it - ${e(Te(t))}.</small></div>`:`<div class="va-gate-line"><b>${e(Te(t))}</b><small>${e(J(t))}</small></div>`}function Ze(n,r){if(Se(r))return;let i=t(`div`,`va-modal`);i.innerHTML=`<div class="va-modal-card va-panel"><div class="va-modal-head"><b>Locked hero</b></div><div class="va-scroll"><p>${e(J(r))}</p><p>Open the Shop from the home screen to buy heroes with battle points.</p></div><div class="va-modal-foot"><button class="va-btn primary" type="button">OK</button></div></div>`,n.appendChild(i),i.querySelector(`button`).addEventListener(`click`,()=>i.remove())}function Qe(){let e=new URLSearchParams(location.search).get(`seed`);return e!==null&&Number.isFinite(Number(e))?Number(e):Math.floor(Math.random()*1e9)}function $e(e){let t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim());if(!t)return e;let n=t[1].length===3?t[1].replace(/./g,e=>e+e):t[1],r=parseInt(n.slice(0,2),16)/255,i=parseInt(n.slice(2,4),16)/255,a=parseInt(n.slice(4,6),16)/255,o=e=>e<=.03928?e/12.92:((e+.055)/1.055)**2.4,s=.2126*o(r)+.7152*o(i)+.0722*o(a);if(s>=.36)return e;let c=Math.min(.78,Math.max(0,(.46-s)/(1-s))**.55),l=(e,t)=>Math.round((e+(t-e)*c)*255).toString(16).padStart(2,`0`);return`#${l(r,.933)}${l(i,.957)}${l(a,1)}`}var $=null;function et(){return $||($=new b({antialias:!0,alpha:!0,powerPreference:`high-performance`}),$.outputColorSpace=h,$.toneMapping=4,$.toneMappingExposure=1.18,$.setClearColor(0,0)),$}function tt(){$?.dispose(),$=null}var nt=null;function rt(){if(nt)return nt;let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=245.76,r=t.createRadialGradient(230.4,217.6,n*.05,256,256,n);r.addColorStop(0,`#8e826e`),r.addColorStop(.42,`#6d6458`),r.addColorStop(.76,`#4a4849`),r.addColorStop(1,`#2b2e36`),t.fillStyle=r,t.fillRect(0,0,512,512);let i=1337,a=()=>(i=i*16807%2147483647,(i-1)/2147483646);for(let e=0;e<360;e++){let e=a()*Math.PI*2,r=Math.sqrt(a())*n*.96;t.fillStyle=a()>.5?`rgba(218, 204, 174, ${(.03+a()*.06).toFixed(3)})`:`rgba(20, 22, 28, ${(.04+a()*.08).toFixed(3)})`,t.beginPath(),t.arc(256+Math.cos(e)*r,256+Math.sin(e)*r,4+a()*20,0,Math.PI*2),t.fill()}t.strokeStyle=`rgba(20, 22, 28, 0.56)`,t.lineWidth=3;for(let e=0;e<12;e++){let r=e*Math.PI*2/12;t.beginPath(),t.moveTo(256+Math.cos(r)*n*.34,256+Math.sin(r)*n*.34),t.lineTo(256+Math.cos(r)*n*.94,256+Math.sin(r)*n*.94),t.stroke()}for(let[e,r,i]of[[n*.34,`rgba(26, 26, 30, 0.6)`,4],[n*.66,`rgba(26, 26, 30, 0.5)`,3.5],[n*.84,`rgba(222, 178, 88, 0.68)`,3.5],[n*.89,`rgba(22, 20, 24, 0.65)`,3]])t.strokeStyle=r,t.lineWidth=i,t.beginPath(),t.arc(256,256,e,0,Math.PI*2),t.stroke();t.fillStyle=`rgba(238, 202, 118, 0.72)`;for(let e=0;e<24;e++){let r=e*Math.PI*2/24,i=n*.75;t.save(),t.translate(256+Math.cos(r)*i,256+Math.sin(r)*i),t.rotate(r+Math.PI/2),e%3==0?(t.beginPath(),t.moveTo(0,-8),t.lineTo(4.5,0),t.lineTo(0,8),t.lineTo(-4.5,0),t.closePath(),t.fill()):t.fillRect(-1.8,-5.5,3.6,11),t.restore()}let o=t.createRadialGradient(256,256,n*.02,256,256,n*.46);o.addColorStop(0,`rgba(10, 12, 18, 0.56)`),o.addColorStop(.55,`rgba(12, 15, 22, 0.22)`),o.addColorStop(1,`rgba(12, 15, 22, 0)`),t.fillStyle=o,t.beginPath(),t.arc(256,256,n*.46,0,Math.PI*2),t.fill();let s=new y(e);return s.colorSpace=h,s.anisotropy=4,nt=s,s}function it(e){let t=new f,n=rt(),r=new _({color:4539206,roughness:.88,metalness:.08}),i=new _({map:n,roughness:.84,metalness:.1}),a=new S(new l(.92,1.04,.11,32),[r,i,r]);a.position.y=-.055;let o=new S(new l(1.06,1.18,.09,32),new _({color:3355707,roughness:.92,metalness:.06}));o.position.y=-.15;let s=new S(new m(.93,.018,10,48),new _({color:11043394,roughness:.48,metalness:.62}));s.rotation.x=Math.PI/2,s.position.y=.002;let c=new x({color:e,transparent:!0,opacity:.22,side:2}),u=new S(new w(.62,.82,48),c);return u.rotation.x=-Math.PI/2,u.position.y=.004,t.add(a,o,s,u),{group:t,runeMat:c}}function at(e,t){let n=t&&t!=="default"?N(t):null,r=n?new T(n.ramp[2]).lerp(new T(n.accent),.35).lerp(new T(16777215),.22):null,i=/skin|face|eye|hair|mouth|teeth|brow|lip/i;e.traverse(e=>{let t=e;if(!t.isMesh||!t.material)return;let n=(Array.isArray(t.material)?t.material:[t.material]).map(e=>{let n=e;if(!n.isMeshStandardMaterial&&!e.isMeshPhysicalMaterial)return e;let a=n.userData.__hsSkinCloned?n:n.clone();a.userData.__hsSkinCloned||(a.userData.__hsSkinCloned=!0,a.userData.__origColor=n.color.clone(),a.userData.__origEmissive=n.emissive.clone(),a.userData.__origEmissiveI=n.emissiveIntensity);let o=a.userData.__origColor,s=a.userData.__origEmissive,c=a.userData.__origEmissiveI;return a.emissive.copy(s),a.emissiveIntensity=c,!r||i.test(a.name)||i.test(t.name)?a.color.copy(o):a.color.copy(o).lerp(r,.22),a.needsUpdate=!0,a});t.material=Array.isArray(t.material)?n:n[0]})}var ot=class{heroId;headPad;shiftX;el=t(`div`,`cx-glb-stage`);scene=new d;turntable=new f;camera=new C(28,1,.1,40);hero=null;mount=null;riderHeight=0;raf=0;alive=!0;lastT=0;yaw=.24;targetYaw=.24;dragging=!1;dragX=0;ro=null;minY=0;maxY=1.9;footOffX=0;footOffZ=0;baseAccent;rimLight;runeMat;skinId;constructor(e,t,n=.28,r=0,i=te){this.heroId=e,this.headPad=n,this.shiftX=r,this.skinId=i||`default`,this.el.dataset.state=`loading`,this.el.title=`Drag to rotate 3D hero`,this.baseAccent=new T(t||`#f2b544`);let a=new E(16186367,6056068,1.6),o=new u(16774367,2.35);o.position.set(-2.6,5.4,4.8);let s=new u(11195647,.95);s.position.set(3.8,2.6,3),this.rimLight=new u(this.baseAccent.clone().lerp(new T(16770979),.45),1.65),this.rimLight.position.set(2.4,3.2,-4.2),this.scene.add(a,o,s,this.rimLight),this.scene.add(this.turntable);let c=it(this.baseAccent);this.runeMat=c.runeMat,this.turntable.add(c.group),this.updateSkinLighting(),this.el.addEventListener(`pointerdown`,e=>{e.button===0&&(this.dragging=!0,this.dragX=e.clientX,this.el.classList.add(`drag`),this.el.setPointerCapture(e.pointerId))}),this.el.addEventListener(`pointermove`,e=>{if(!this.dragging)return;let t=e.clientX-this.dragX;this.dragX=e.clientX,this.targetYaw+=t*.012});let l=()=>{this.dragging=!1,this.el.classList.remove(`drag`)};this.el.addEventListener(`pointerup`,l),this.el.addEventListener(`pointercancel`,l),this.init()}async init(){let e=await B(this.heroId);if(!this.alive||!e){this.el.dataset.state=`failed`;return}let t=et();t.domElement.parentElement!==this.el&&(t.domElement.className=`cx-glb-canvas`,this.el.append(t.domElement));let n=await R(this.heroId);if(!this.alive)return;this.mount=n?.mount??null,this.riderHeight=n?.riderHeight??1.85,this.hero=new D(e,this.heroId,this.riderHeight,!1),this.hero.viewerAnchor=!n,this.hero.mounted=!!n,n&&this.turntable.add(n.mount.root),at(this.hero.root,this.skinId),this.turntable.rotation.y=this.yaw,this.turntable.add(this.hero.root),this.hero.update(0,0,0,0,0,.24,``);let r=new g;this.mount?(this.mount.idle(0,0),this.mount.seat(this.hero,this.riderHeight)):this.hero.footMidpointLocal(r)&&(this.footOffX=-r.x,this.footOffZ=-r.z,this.hero.resetFootLocks(),this.hero.update(this.footOffX,0,this.footOffZ,0,0,.001,``)),this.hero.root.updateMatrixWorld(!0);let i=new v().setFromObject(this.hero.root);this.mount&&i.expandByObject(this.mount.root),Number.isFinite(i.min.y)&&Number.isFinite(i.max.y)&&i.max.y>i.min.y+.3&&(this.minY=Math.min(-.12,i.min.y),this.maxY=Math.max(1.85,i.max.y)),this.mount&&(this.minY-=.5);let a=()=>{let e=Math.max(100,this.el.clientWidth),n=Math.max(88,this.el.clientHeight);t.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),t.setSize(e,n,!1);let r=e/n;this.camera.aspect=r,this.camera.updateProjectionMatrix();let i=p.degToRad(this.camera.fov),a=(this.maxY-this.minY+this.headPad)*.56/Math.tan(i/2),o=r<.72?1.9/Math.max(.45,r):0,s=Math.max(4.4,a,o),c=(this.minY+this.maxY)*.5+.04,l=this.shiftX*Math.min(1.3,r*.55);this.camera.position.set(l,c+.32,s),this.camera.lookAt(l,c-.06,0)};a(),typeof ResizeObserver<`u`&&(this.ro=new ResizeObserver(a),this.ro.observe(this.el)),this.el.dataset.state=`ready`,this.lastT=performance.now();let o=e=>{if(!this.alive||!this.hero||t.domElement.parentElement!==this.el)return;let n=Math.min(.05,Math.max(.001,(e-this.lastT)/1e3));this.lastT=e,this.yaw+=(this.targetYaw-this.yaw)*Math.min(1,n*10),this.turntable.rotation.y=this.yaw,this.hero.update(this.footOffX,0,this.footOffZ,0,0,n,``),this.mount?.idle(e/1e3,n),this.mount?.seat(this.hero,this.riderHeight),t.render(this.scene,this.camera),this.raf=requestAnimationFrame(o)};t.render(this.scene,this.camera),this.raf=requestAnimationFrame(o)}updateSkinLighting(){let e=this.skinId&&this.skinId!=="default"?N(this.skinId):null,t=e?new T(e.accent):this.baseAccent;this.rimLight.color.copy(t).lerp(new T(16770979),e?.22:.45),this.rimLight.intensity=e?2.15:1.65,this.runeMat.color.copy(t),this.runeMat.opacity=e?.34:.22}setSkin(e){this.skinId=e||`default`,this.updateSkinLighting(),this.hero&&at(this.hero.root,this.skinId)}dispose(){this.alive=!1,cancelAnimationFrame(this.raf),this.ro?.disconnect(),this.ro=null,this.hero&&=(this.turntable.remove(this.hero.root),null),this.mount?.dispose(),this.mount=null,this.el.remove()}};function st(){if(document.getElementById(`va-hs-ux`))return;let e=document.createElement(`style`);e.id=`va-hs-ux`,e.textContent=`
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
  `,document.head.appendChild(e)}function ct(a,o,c,l={}){I(a),re(a),st();let u=t=>{F(),t.difficulty=P().difficulty,t.mapId=X();let n=M(t.mapId),r;if(t.tutorial&&(t.heroId=ke()),!t.online&&!t.tutorial&&!t.practice){t.seed??=Qe(),n.rules?.randomHeroes&&!t.spectate&&!t.lineup&&(t.heroId=ve(t.seed,we(o.map(e=>e.id))));let i=Object.fromEntries(o.map(e=>[e.id,e])),a=t.spectate?void 0:t.loadout?.lane,s=t.lineup??ye(t.seed,o.map(e=>e.id),t.heroId,t.team,{map:n,heroes:i,lane:a}),c=t.team===0?0:5,l=_e([...s.blue.map((e,t)=>({playerId:t,team:0,def:i[e]})),...s.red.map((e,t)=>({playerId:5+t,team:1,def:i[e]}))].map(e=>({...e,...e.playerId===c&&a?{wants:a}:{}})),n),u=(n,r,i)=>{let a=o.find(e=>e.id===n),s=a.combos??[],c=s[Math.floor(Math.random()*s.length)],u=t.spectate||i===t.team?l[i*5+r]:void 0;return{name:e(a.name),color:a.colors.primary,portrait:K()?``:V(n),me:!t.spectate&&i===t.team&&r===0,...c?{combo:{keys:e(G(a,c)),line:e(`${c.name}: ${G(a,c)} - ${c.tip}`)}}:{},...u?{lane:u}:{}}},d=o.find(e=>e.id===t.heroId)??o[0],f=Ie({roster:o,ids:s,seed:t.seed,team:t.team,spectate:t.spectate,mapId:t.mapId,difficulty:t.difficulty,loadout:t.loadout??Me(d)},e=>V(e)),p=(e,t,n)=>{let r=(t===0?f.blue:f.red)[n]?.card;return r?{...e,card:r,...K()?{portrait:``}:{}}:e};r={blue:s.blue.map((e,t)=>p(u(e,t,0),0,t)),red:s.red.map((e,t)=>p(u(e,t,1),1,t))}}let i=o.find(e=>e.id===t.heroId)??o[0],s=performance.now(),l=i.combos??[],u=!t.spectate&&!t.tutorial?l[Math.floor(Math.random()*l.length)]:void 0,d=Ee(a,t.tutorial?`Tutorial`:t.practice?`Practice: ${i.name.split(`,`)[0]}`:t.spectate?`Bot match`:t.online?`Connecting...`:i.name,i.colors.primary,V(i.id),r,{splash:{heroId:i.id,mapId:t.mapId},...t.spectate?{}:{allyTeam:t.team},...u?{comboTip:`${e(u.name)}: <b>${e(G(i,u))}</b> - ${e(u.tip)}`}:{}});H(),d.whenReady().then(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{try{c(t)}finally{window.setTimeout(()=>d.done(),Math.max(250,(r?1600:0)-(performance.now()-s)))}})))};l.practice?f(void 0,!0):l.start===`play`?De()===`draft`&&!M(X()).rules?.randomHeroes?d():f():l.start===`spectate`?u({heroId:o[0].id,team:0,spectate:!0}):Oe(a,{onPlay:()=>f(),onDraft:e=>d(e),onOnline:e=>f(e),onTutorial:()=>u({heroId:ke(),team:0,spectate:!1,tutorial:!0}),onPractice:()=>f(void 0,!0),onSpectate:()=>u({heroId:o[0].id,team:0,spectate:!0})}),j().setScene(`menu`);function d(e){if(M(X()).rules?.randomHeroes){let e=t(`div`,`va-modal`);e.innerHTML=`<div class="va-modal-card va-panel"><div class="va-modal-head"><b>Draft pick</b></div><div class="va-scroll"><p>This arena deals random heroes, so there is nothing to draft. Choose another arena on the title screen, or use Play vs AI.</p></div><div class="va-modal-foot"><button class="va-btn primary" type="button">OK</button></div></div>`,a.appendChild(e),e.querySelector(`button`).addEventListener(`click`,()=>{e.remove(),ct(a,o,c)});return}let n=Qe();j().setScene(`select`),Pe(a,o,n,e=>u({heroId:e.heroId,team:e.team,spectate:!1,seed:n,lineup:e.lineup,loadout:e.loadout}),()=>ct(a,o,c),e)}function f(d,f=!1){let p=t(`div`,`va-ui va-screen va-select`);p.innerHTML=`
      <div class="va-voxbg" aria-hidden="true"></div>
      <header class="va-sel-head">
        <button class="va-btn small back" type="button">&lsaquo; Back</button>
        <h1>${f?`Practice: pick a hero`:`Choose your hero`}</h1>
        <span class="va-mapchip"></span>
        <span class="va-metachip"></span>
        <span class="va-sel-timer" hidden><b class="n">45</b><button class="clk" type="button" title="Pick timer on / off">&#9201;</button></span>
        <div class="roles va-scroll"></div>
        <button class="va-btn small rand" type="button">Random</button>
      </header>
      <div class="va-sel-body">
        <aside class="va-sel-team va-panel" hidden><h3>Your team</h3><ol></ol></aside>
        <div class="cards va-scroll"></div>
        <aside class="va-detail va-panel">
          <div class="va-detail-scroll va-scroll"></div>
          <div class="va-detail-foot">
            <div class="lane-slot"></div>
            <div class="sides"><button class="va-seg-btn on" data-team="0" type="button">Blue side</button><button class="va-seg-btn" data-team="1" type="button">Red side</button></div>
            <button class="va-btn big tryh" type="button" hidden>Try 1v1 vs AI</button>
            <button class="va-btn primary big lock" type="button">Lock in</button>
          </div>
        </aside>
      </div>`,a.appendChild(p),j().setScene(`select`);let m=p.querySelector(`.cards`),h=p.querySelector(`.va-detail-scroll`),g=p.querySelector(`.roles`),_=p.querySelector(`.lock`),v=p.querySelector(`.tryh`);v.addEventListener(`click`,()=>void i(()=>import(`./trial-setup-COKIN_Vq.js`).then(e=>e.o).then(e=>e.openTrialSetup(p,k.id)),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34]),import.meta.url));let y=M(X());p.querySelector(`.va-mapchip`).textContent=f?`Training Ground: dummies, DPS meter, cheats`:`${d?`Preferred map`:`Map`}: ${y.name}${y.rules?.randomHeroes&&!d?` (random heroes)`:``}`,f&&(p.querySelector(`.sides`).style.display=`none`);let b=p.querySelector(`.va-metachip`),x=()=>void(b.innerHTML=he());x();let S=new Le,C=null,w=null,T=0,E=!1,D=()=>{C?.dispose(),C=null,w?.dispose(),w=null,S.dispose(),tt()},k=o.find(e=>q(e.id))??o[0],A=0,N=f?null:Ae({def:()=>k,map:()=>y,label:d?`Your lane (if free)`:`Your lane`,onChange:()=>(fe(),ue())});N?p.querySelector(`.lane-slot`).replaceWith(N.el):p.querySelector(`.lane-slot`).remove();let P=`all`,F=!f&&!d,I=F?Qe():0,re=p.querySelector(`.va-sel-team`),R=p.querySelector(`.va-sel-timer`);re.hidden=!F,R.hidden=!F,Ve();let z=He(F,ae().prefs.pickTimer),B=45,ce=0,H=()=>{R.classList.toggle(`off`,!z),R.classList.toggle(`low`,z&&B<=10),R.querySelector(`.n`).textContent=z?String(Math.max(0,Math.ceil(B))):`Off`},U=()=>window.clearInterval(ce),W=()=>{if(U(),!z)return H();ce=window.setInterval(()=>{if(!p.isConnected)return U();if(B-=.25,H(),B<=0){U();let e=o.filter(e=>q(e.id)),t=Ce(k.id,e.map(e=>e.id));if(!t)return;let n=Ge(e,o.find(e=>e.id===t)??k);n!==k&&Z(n),ze()}},250),H()};R.querySelector(`.clk`).addEventListener(`click`,()=>{z=!z,oe(e=>{e.prefs.pickTimer=z}),B=45,W()});let ue=()=>{if(!F)return;let t=N?.get(),n=V(k.id,L(k.id)),r=`<li class="me"><span class="pic" ${n?`style="background-image:url(${n})"`:``}></span>${le(t)}<span class="who"><b style="color:${$e(k.colors.primary)}">${e(k.name.split(`,`)[0])}</b><small>You${t?` &middot; ${ne[t].name}`:``}</small></span></li>`,i=[1,2,3,4].map(e=>`<li class="bot"><span class="pic"></span><span class="who"><b>Ally ${e}</b><small>Picking...</small></span></li>`).join(``);re.querySelector(`ol`).innerHTML=r+i};p.querySelectorAll(`.sides .va-seg-btn`).forEach(e=>e.addEventListener(`click`,()=>{A=Number(e.dataset.team),p.querySelectorAll(`.sides .va-seg-btn`).forEach(t=>t.classList.toggle(`on`,t===e))}));let de=()=>{let i=k,a=i.stats.base,o=i.colors.primary,s=$e(o);h.innerHTML=`
        <div class="viewbox" style="--accent:${o};background:radial-gradient(circle at 50% 70%, ${i.colors.secondary}aa, transparent 70%)"></div>
        <div class="nm" style="color:${s}">${e(i.name)}</div>
        <div class="ti">${e(i.title)} &middot; <span style="color:${n[i.role]}">${i.role}</span> &middot; ${i.attackType}</div>
        ${Xe(i.id)}
        <div class="va-mastery-slot">${me(i.id)}</div>
        <div class="lobar-slot"></div>
        <div class="va-skin-slot"></div>
        <p class="ds lore">${e(i.lore)}</p>
        <div class="stats">
          ${Q(`Durability`,(a.maxHp+a.armor*25)/3800,`#6dff8a`)}
          ${Q(`Attack`,a.physAtk/135,`#ff9a3a`)}
          ${Q(`Magic`,Math.max(a.magPower??0,10)/45,`#7fe0ff`)}
          ${Q(`Mobility`,(a.moveSpeed-4.2)/1.4,`#ffd24a`)}
          ${Q(`Range`,a.attackRange/7,`#c77bff`)}
        </div>
        ${i.aloft?`<div class="va-trait" style="margin:6px 0 8px;padding:7px 10px;border-radius:8px;background:rgba(127,224,255,0.12);border:1px solid rgba(127,224,255,0.38);font-size:12px;line-height:1.38;color:#dff6ff;"><b style="color:#7fe0ff;">Trait &middot; ${xe}</b> &mdash; ${e(be)}</div>`:``}
        ${Ye(i)}
        ${Ke(i.passive.icon,`Passive`,i.passive.name,i.passive.description)}
        ${Je(i)}`;let c=h.querySelector(`.viewbox`),l=Fe(i.id,p,!0),u=++T,m=te,g=a=>{m=a||`default`;let d=O&&!E;if(d&&C&&c.classList.contains(`has-glb`)){C.setSkin(m);return}if(C?.dispose(),C=null,c.classList.remove(`has-glb`,`has-splash`),c.innerHTML=``,!d){if(c.append(S.canvas,l),S.setHero(i.id,m),O){let e=t(`button`,`va-glb-toggle`,`3D`);e.type=`button`,e.title=`Switch to live painterly 3D hero`,e.addEventListener(`click`,()=>{E=!1,g(m)}),c.append(e)}return}c.classList.add(`has-glb`);let f=t(`div`,`va-glb-banner`);if(f.innerHTML=`<span class="g-role"><b style="color:${n[i.role]}">${r[i.role]??``} ${i.role}</b> &middot; ${e(i.attackType)}</span><span class="g-name" style="color:${s}">${e(i.name.split(`,`)[0])}</span><span class="g-sub">${e(i.title)}</span>`,c.append(f,l),K()){let e=t(`button`,`va-glb-toggle`,`Art`);e.type=`button`,e.title=`Switch to splash art`,e.addEventListener(`click`,()=>{E=!0,g(m)}),c.append(e)}se(i.id).then(e=>{u===T&&c.isConnected&&!p.classList.contains(`preparing`)&&(e?(C?.dispose(),C=new ot(i.id,o,.24,-.72,m),c.prepend(C.el)):(E=!0,g(m)))})};fe(),N?.refresh(),g(Ne(h.querySelector(`.va-skin-slot`),i,{onPreview:e=>g(e),onChange:()=>{x(),ke(i.id)}}).previewed());let y=!f&&!d&&!!M(X()).rules?.randomHeroes,b=!y&&!q(i.id);p.querySelector(`.va-detail-foot`)?.classList.toggle(`is-gated`,b),v.hidden=!b,v.textContent=`Try 1v1 vs AI`,_.classList.toggle(`gate-shop`,b),_.textContent=b?Y(i.id)===`starter`?`Claim in Shop`:`Unlock in Shop · ${Te(i.id)}`:f?`Practice · ${ee(i.name)}`:y?`Start (random hero)`:`Lock in ${i.name.split(`,`)[0]}`,_.style.setProperty(`--accent`,o),h.scrollTop=0};function fe(){let e=h.querySelector(`.lobar-slot`);e&&(e.innerHTML=``,e.append(je(p,()=>k,()=>N?.refresh())))}let J=new Map;for(let i of o){let a=t(`button`,`va-card`);a.type=`button`,a.dataset.hero=i.id,a.style.setProperty(`--c1`,i.colors.primary),a.style.setProperty(`--c2`,i.colors.secondary),a.innerHTML=`<div class="pic"><span class="glyph">${r[i.role]??``}</span>${ge(ae().heroes[i.id]?.mastery??0)}</div><div class="nm">${e(i.name.split(`,`)[0])}</div><div class="role" style="color:${n[i.role]}">${i.role}</div><span class="gate"></span>`;let o=pe(i);a.title=o?`${i.name.split(`,`)[0]} - Combo ${G(i,o)}: ${o.tip}`:i.name,s(i)&&a.classList.add(`four`),a.addEventListener(`click`,()=>{Z(i),j().pickHero(i.id)}),m.appendChild(a),J.set(i.id,a)}let Se=e=>{let t=J.get(e);if(!t)return;let n=Y(e),r=n===`rotation`;t.classList.toggle(`gated`,!r&&n!==`owned`);let i=t.querySelector(`.gate`);i.className=`gate${n===`owned`?``:r?` free`:` locked`}`,i.textContent=Te(e)};for(let e of o)Se(e.id);let Ee=Y(k.id),De=ie(()=>{if(!p.isConnected)return De();for(let e of o)Se(e.id);x();let e=Y(k.id);e!==Ee&&(Ee=e,de())}),Oe=o.map(e=>e.id),ke=e=>{let t=V(e,L(e)),n=J.get(e)?.querySelector(`.pic`);t&&n&&(n.style.backgroundImage=`url(${t})`),t&&n&&n.classList.add(`img`)},Pe=()=>{if(!p.isConnected)return;let e=performance.now();for(;Oe.length&&performance.now()-e<10;)ke(Oe.shift());Oe.length&&requestAnimationFrame(Pe)};requestAnimationFrame(Pe);function Z(e){k=e,Ee=Y(e.id),J.forEach((t,n)=>t.classList.toggle(`sel`,n===e.id)),de(),ue()}for(let e of Re){let i=t(`button`,`va-chip${e===`all`?` on`:``}`,e===`all`?`All`:`${r[e]??``} ${e}`);i.type=`button`,e!==`all`&&i.style.setProperty(`--c`,n[e]),i.addEventListener(`click`,()=>{P=e,g.querySelectorAll(`.va-chip`).forEach(e=>e.classList.toggle(`on`,e===i));for(let e of o)J.get(e.id).style.display=P===`all`||e.role===P?``:`none`}),g.appendChild(i)}p.querySelector(`.back`).addEventListener(`click`,()=>{U(),D(),p.remove(),f&&l.practice?location.assign(location.pathname):ct(a,o,c)}),p.querySelector(`.rand`).addEventListener(`click`,()=>{let e=o.filter(e=>P===`all`||e.role===P).filter(e=>q(e.id)),t=e.length?e:o.filter(e=>q(e.id)),n=t[Math.floor(Math.random()*t.length)];n&&(Z(n),j().pickHero(n.id),J.get(n.id)?.scrollIntoView({block:`nearest`}))});let Ie=!1;function ze(){if(Ie)return;if((f||d||!M(X()).rules?.randomHeroes)&&!q(k.id))return Ze(p,k.id);Ie=!0,U();let e=k;if(j().pickHero(e.id),He(F,z))return Be(e);D(),p.remove(),u({heroId:e.id,team:f?0:A,spectate:!1,loadout:Me(e),...F?{seed:I}:{},...d?{online:d}:{},...f?{practice:!0}:{}})}_.addEventListener(`click`,ze);function Be(r){C?.dispose(),C=null;let i=t(`div`,`va-sel-prep va-panel`),a=M(X()),s=a.rules?.randomHeroes?o.find(e=>e.id===ve(I,we(o.map(e=>e.id))))??r:r,c=$e(s.colors.primary);R.hidden=!0,p.querySelector(`.va-sel-head`)?.setAttribute(`hidden`,``),i.innerHTML=`
        <header><div class="pp-head-left"><b>Prepare for battle</b><span class="pp-meta">${e(a.name)}</span></div><span class="va-sel-timer"><b class="n">15</b></span></header>
        <div class="pp-body">
          <ol class="pp-team"></ol>
          <div class="pp-me">
            <div class="pp-head">
              <div class="nm" style="color:${c}">${e(s.name.split(`,`)[0])}${s===r?``:` <small>(dealt by the arena)</small>`}</div>
              <div class="pp-sub"><span style="color:${n[s.role]}">${s.role}</span> &middot; ${e(s.title)} &middot; ${s.attackType}</div>
            </div>
            <div class="lane-slot"></div>
            <div class="lo-slot"></div>
            <div class="pp-stage" style="--accent:${s.colors.primary}">
              <div class="pp-stage-tag">${e(s.name)} &middot; <span>Drag to rotate</span></div>
            </div>
          </div>
        </div>
        <footer><button class="va-btn primary big go" type="button">Battle!</button></footer>`,p.append(i),p.classList.add(`preparing`);let l=i.querySelector(`.pp-stage`),d=()=>{let n=V(s.id,L(s.id));if(!n)return;let r=t(`div`,`pp-stage-fallback`);r.innerHTML=`<img src="${n}" alt="${e(s.name)}">`,l.prepend(r)};O?se(s.id).then(e=>{if(l.isConnected){if(!e)return d();w?.dispose(),w=new ot(s.id,s.colors.primary,.34,0,L(s.id)),l.prepend(w.el)}}):d();let f=Object.fromEntries(o.map(e=>[e.id,e])),m=Ae({def:()=>s,map:()=>a,label:`Your lane`,onChange:()=>(g(),h())});i.querySelector(`.lane-slot`).replaceWith(m.el);let h=()=>{let e=i.querySelector(`.lo-slot`);e.innerHTML=``,e.append(je(p,()=>s,()=>m.refresh()))};function g(){let t=m.get(),n=ye(I,o.map(e=>e.id),s.id,A,{map:a,heroes:f,lane:t}),r=A===0?n.blue:n.red,c=A===0?0:5,l=[...n.blue.map((e,t)=>({playerId:t,team:0,def:f[e]})),...n.red.map((e,t)=>({playerId:5+t,team:1,def:f[e]}))],u=_e(l.map(e=>e.playerId===c?{...e,wants:t}:e),a);i.querySelector(`.pp-team`).innerHTML=r.map((t,n)=>{let r=f[t],i=V(t,n===0?L(t):void 0),a=u[c+n];return`<li class="${n===0?`me`:`bot`}"><span class="pic" ${i?`style="background-image:url(${i})"`:``}></span>${le(a)}<span class="who"><b style="color:${$e(r.colors.primary)}">${e(r.name.split(`,`)[0])}</b><small>${n===0?`You`:`Bot`}${a?` &middot; ${ne[a].name}`:``}</small></span></li>`}).join(``)}g(),h();let _=15,v=i.querySelector(`.va-sel-timer .n`),y=window.setInterval(()=>{if(!p.isConnected)return window.clearInterval(y);_-=.25,v.textContent=String(Math.max(0,Math.ceil(_))),v.parentElement.classList.toggle(`low`,_<=5),_<=0&&x()},250),b=!1,x=()=>{b||(b=!0,window.clearInterval(y),D(),p.remove(),u({heroId:r.id,team:A,spectate:!1,loadout:Me(s),seed:I}))};i.querySelector(`.go`).addEventListener(`click`,x)}Z(k),W()}}export{Ue as PICK_SECONDS,We as PREPARE_SECONDS,Ve as initSoloPickTimerDefault,Ge as mostPlayedHero,He as shouldShowSoloPrepare,ct as showHeroSelect};