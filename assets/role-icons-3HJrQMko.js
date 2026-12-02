import{a as e,i as t}from"./index-CXyxlZ7B.js";import"./math-Bx3pA50h.js";import{a as n}from"./mapdef-YfUTGJkG.js";import{n as r}from"./heroes-BqpV5pfu.js";import{A as i,At as a,D as o,Dt as s,E as c,Et as l,M as u,Mt as d,O as f,Ot as p,j as m,jt as h,k as g}from"./combat-C0dm6a1p.js";import{n as _}from"./roles-jaFwKRmq.js";import{i as v}from"./loadout-Dr-EFmS_.js";import{i as ee,l as te,r as y}from"./atlas-xhGr5MFq.js";import{t as ne}from"./rng-Bajq1aa5.js";import"./icons-D5gLmMMs.js";import{n as b,r as x}from"./hero-tags-XWmqUlnz.js";var S=(e,t)=>{try{let n=localStorage.getItem(e);return n===null?t:JSON.parse(n)}catch{return t}},C=(e,t)=>{try{localStorage.setItem(e,JSON.stringify(t))}catch{}},re={marksman:`swiftstride_greaves`,assassin:`haste_sabatons`,fighter:`ironshod_boots`,tank:`ironshod_boots`,mage:`arcane_treads`,support:`mystic_sandals`},ie={marksman:[[`tempest_fang`,`bloodthorn_cleaver`,`starpiercer_bow`,`sundering_roar`,`wardsilk_mantle`],[`starpiercer_bow`,`gnawing_recurve`,`rending_halberd`,`zephyr_talon`,`bastion_plate`],[`tempest_fang`,`zephyr_talon`,`bloodthorn_cleaver`,`quickbrand_scimitar`,`aegis_of_dawn`]],assassin:[[`nightglass_kris`,`riftfang_glaive`,`sundering_roar`,`doomtide_greatblade`,`aegis_of_dawn`],[`galecut_saber`,`tempest_fang`,`bloodthorn_cleaver`,`sundering_roar`,`wardsilk_mantle`],[`riftfang_glaive`,`nightglass_kris`,`quickbrand_scimitar`,`bastion_plate`,`phoenix_ember_helm`]],fighter:[[`galecut_saber`,`ironreaver_axe`,`bloodthorn_cleaver`,`bastion_plate`,`aegis_of_dawn`],[`ironreaver_axe`,`quickbrand_scimitar`,`rending_halberd`,`thornmail_of_brine`,`phoenix_ember_helm`],[`bloodthorn_cleaver`,`sundering_roar`,`galecut_saber`,`wardsilk_mantle`,`bastion_plate`]],tank:[[`cinderhide_helm`,`bastion_plate`,`wardsilk_mantle`,`thornmail_of_brine`,`phoenix_ember_helm`],[`oathkeeper_aegis`,`rimeheart_bulwark`,`aegis_of_dawn`,`bastion_plate`,`stormcoil_girdle`],[`sunward_locket`,`thornmail_of_brine`,`wardsilk_mantle`,`cinderhide_helm`,`phoenix_ember_helm`]],mage:[[`hexfire_orb`,`sages_lantern`,`voidheart_codex`,`starfall_diadem`,`wardsilk_mantle`],[`hexfire_orb`,`gloomveil_scepter`,`voidheart_codex`,`hoarfrost_crown`,`starfall_diadem`],[`sages_lantern`,`witherbloom_wand`,`hoarfrost_crown`,`voidheart_codex`,`aegis_of_dawn`]],support:[[`chronoglass_pendant`,`dawnspring_censer`,`sunward_locket`,`aegis_of_dawn`,`wardsilk_mantle`],[`thornroot_staff`,`chronoglass_pendant`,`oathkeeper_aegis`,`bastion_plate`,`aegis_of_dawn`],[`sages_lantern`,`witherbloom_wand`,`dawnspring_censer`,`sunward_locket`,`phoenix_ember_helm`]]},ae={marksman:[`iron_shard`],assassin:[`iron_shard`],fighter:[`iron_shard`],tank:[`vigor_crystal`,`scout_ward`],mage:[`azure_bead`],support:[`trail_boots`,`scout_ward`]},oe={marksman:`elixir_fury`,assassin:`elixir_fury`,fighter:`elixir_fury`,tank:`elixir_stone`,mage:`elixir_arcana`,support:`elixir_stone`},se={marksman:[`Crit Volley`,`On-hit Shred`,`Safe Carry`],assassin:[`Lethal Strike`,`Crit Dive`,`Slippery Hunter`],fighter:[`Cooldown Bruiser`,`Sustain Duelist`,`Glass Brawler`],tank:[`Frontline Wall`,`Team Anchor`,`Counter Tank`],mage:[`Burst Mage`,`Battle Mage`,`Control Mage`],support:[`Enchanter`,`Guardian`,`Sustain Aura`]},ce=[`Default - works in most games`,`vs tanky frontlines`,`vs heavy burst or dive`],w=e=>!!l[e],T=e=>{let t=l[e];return!!t&&t.kind===`equipment`&&!a(t)&&h(t)};function le(e){let t=e.role,n=(e.recommendedItems??[]).filter(w),r=n.find(e=>d(l[e])),i=[];return ie[t].forEach((e,a)=>{let o=a===0?[...n.filter(T),...e]:e,s=[];for(let e of o)T(e)&&!s.includes(e)&&s.length<5&&s.push(e);let c=(a===0?r:void 0)??re[t];i.push({id:[`A`,`B`,`C`][a],name:se[t][a],style:`damage`,when:ce[a],pick:{},lane:t===`support`||t===`tank`?`roam`:t===`mage`?`mid`:t===`marksman`?`gold`:t===`assassin`?`jungle`:`exp`,start:ae[t].filter(w),order:[s[0],c,...s.slice(1)].filter(e=>!!e&&w(e)),late:[oe[t]].filter(w)})}),i}function E(e){let t=x(e.id);return t.length?t:le(e)}function D(e){let t=S(`va.itemsets.v1.${e}`,[]),n=Array.isArray(t)?t:[],r=[];for(let e=0;e<3;e++){let t=n[e],i=v(t?{source:`custom`,start:t.start,order:t.order,late:t.late??[]}:null);r.push(i&&t?{name:typeof t.name==`string`?t.name.slice(0,24):`Custom ${e+1}`,start:i.start,order:i.order,late:i.late??[]}:null)}return r}function O(e,t,n){let r=D(e);r[t]=n,C(`va.itemsets.v1.${e}`,r)}function k(e){let t=E(e).map(e=>({key:e.id,label:`Set ${e.id}`,name:e.name,when:e.when,start:e.start,order:e.order,late:e.late,custom:!1}));return D(e.id).forEach((e,n)=>{e&&t.push({key:`custom:${n}`,label:`Custom ${n+1}`,name:e.name,when:`Your own build`,start:e.start,order:e.order,late:e.late,custom:!0})}),t}function A(e){let t=S(`va.itemset.pick.v1.${e}`,`A`);return typeof t==`string`?t:`A`}function j(e,t){C(`va.itemset.pick.v1.${e}`,t)}function M(e){let t=k(e),n=A(e.id);return t.find(e=>e.key===n)??t[0]}function N(e){let t=M(e);if(!t)return;let n=t.custom?{source:`custom`,start:t.start,order:t.order,late:t.late}:{source:`rec`,recId:t.key,start:t.start,order:t.order,late:t.late};return v(n)??void 0}function P(e){let t=e=>!e.startsWith(`sell:`)&&w(e);return{start:e.start.filter(t),order:e.order.filter(t),late:(e.late??[]).filter(t)}}function F(e){let t=[],n=null;for(let r of e){let e=l[r];e&&(e.kind===`equipment`?t.push(e):(e.kind===`enchant`||e.kind===`roamBlessing`)&&!n&&(n=e))}return{equip:t.slice(0,6),rune:n}}function ue(e){return e.reduce((e,t)=>e+(l[t]?.cost??0),0)}function I(){return S(`va.autobuy.v1`,!0)!==!1}function L(e){C(`va.autobuy.v1`,e)}function R(){return{boots:s.filter(e=>d(e)),runes:s.filter(e=>e.kind===`enchant`||e.kind===`roamBlessing`),finals:s.filter(e=>e.kind===`equipment`&&!a(e)&&e.tier===3),start:s.filter(e=>e.kind===`equipment`&&e.tier===1||e.kind===`pouch`),late:s.filter(e=>e.kind===`elixir`)}}function z(e,t,r,i){if(t.dead||n(e.rules).shopAnywhere||r?.training?.flags[i]?.shopAnywhere)return!0;let a=e.fountains[t.team];return Math.hypot(t.x-a.x,t.z-a.z)<=9}function B(e,t){let n=l[t];if(!n||n.cost<=0)return 1;let{price:r}=m(e,t);return Math.max(0,Math.min(1,(n.cost-r+e.gold)/n.cost))}var V=class{send;buyer;lastCheck=-1;wait=null;listeners=new Set;constructor(e,t){this.send=t,this.buyer=new c(e),this.buyer.auto=I()}get auto(){return this.buyer.auto}setAuto(e){if(this.buyer.auto!==e){this.buyer.auto=e,L(e);for(let e of this.listeners)e()}}onChange(e){this.listeners.add(e)}get plan(){return this.buyer.plan}setPlan(e){this.buyer.plan=e;for(let e of this.listeners)e()}noteManual(e){this.buyer.noteManual(e)}preview(e,t){return g(e,this.buyer.plan,{timeSec:t/30,tick:t})}tick(e,t,n){let r=Math.floor(t/10)*10;if(r<=this.lastCheck)return;if(this.lastCheck=r,this.wait){if(e.gold===this.wait.gold&&e.items.join()===this.wait.items&&t<this.wait.until)return;this.wait=null}let i=this.buyer.update(e,r,n);i?.itemId&&(this.wait={gold:e.gold,items:e.items.join(),until:t+45},this.send(i.itemId))}},H={cols:9,rows:9,ids:`iron_shard.swift_charm.lucky_flint.rustfang_blade.quickdraw_crossbow.rogue_star.bloodied_mallet.whetstone_edge.tempest_fang.starpiercer_bow.gnawing_recurve.zephyr_talon.sundering_roar.doomtide_greatblade.rending_halberd.bloodthorn_cleaver.galecut_saber.ironreaver_axe.nightglass_kris.riftfang_glaive.quickbrand_scimitar.breach_banner.spark_tome.azure_bead.ember_wand.sages_tome.starfall_diadem.voidheart_codex.sages_lantern.witherbloom_wand.gloomveil_scepter.thornroot_staff.hoarfrost_crown.hexfire_orb.chronoglass_pendant.vigor_crystal.hide_jerkin.ward_cloth.oakbark_vest.spellward_cloak.vital_heartstone.cinder_heart.bastion_plate.wardsilk_mantle.aegis_of_dawn.thornmail_of_brine.rimeheart_bulwark.cinderhide_helm.phoenix_ember_helm.stormcoil_girdle.sunward_locket.dawnspring_censer.oathkeeper_aegis.trail_boots.swiftstride_greaves.arcane_treads.ironshod_boots.mystic_sandals.haste_sabatons.pathfinder_boots.rocketstride.warhorn.frostquake.echo_step.shade_veil.rime_fang.cinder_fang.crimson_fang.rally_blessing.mercy_blessing.ruin_blessing.lookout_blessing.spring_flask.scout_ward.sweeper_dust.elixir_fury.elixir_arcana.elixir_stone`.split(`.`)},U=new Map,de=`./ui/items.webp`,W=new Map(H.ids.map((e,t)=>[e,`${t%H.cols*100/(H.cols-1)}% ${Math.floor(t/H.cols)*100/Math.max(1,H.rows-1)}%`]));function G(e,t=`ha-item`,n=64){let r=l[e];if(!r)return``;let i=`${e}@${n}`,a=U.get(i);a||(a=y(te(r),n).toDataURL(),U.set(i,a));let o=e===`mercy_blessing`?void 0:W.get(e);return o?`<span class="${t} ia" style="background-image:url(${de}),url(${a});background-size:${H.cols*100}% ${H.rows*100}%,100% 100%;background-position:${o},0 0"></span>`:`<img class="${t}" src="${a}" alt="" draggable="false">`}function fe(e,t,n,r=64){let i=`m:${e}:${t}@${r}`,a=U.get(i);return a||(a=y({id:`ui:${e}`,motif:e,element:t,kind:`passive`,tier:`util`,color:`#ffd24a`,color2:`#1a2238`,seed:ne(e)},r).toDataURL(),U.set(i,a)),`<img class="${n}" src="${a}" alt="" draggable="false">`}function pe(e,t=`sh-art`,n=64){let r=`${ee(e)}@${n}`,i=U.get(r);return i||(i=y(e,n).toDataURL(),U.set(r,i)),`<img class="${t}" src="${i}" alt="" draggable="false">`}var K=e=>b(e).heal,me=[`tempest_fang`,`starpiercer_bow`,`gnawing_recurve`],he={H:`Enemy healing`,B:`Enemy burst magic`,C:`Enemy crit carry`,T:`Enemy tanks`,X:`Heavy enemy CC`,D:`Enemy divers`,S:`Enemy stealth`},ge={marksman:{H:[`rending_halberd`],B:[`quickbrand_scimitar`],C:[`bloodthorn_cleaver`,`zephyr_talon`],T:[`sundering_roar`,`gnawing_recurve`],X:[`boots:mystic_sandals`,`quickbrand_scimitar`],D:[`zephyr_talon`]},fighter:{H:[`rending_halberd`],B:[`wardsilk_mantle`,`boots:mystic_sandals`],C:[`thornmail_of_brine`],T:[`sundering_roar`],X:[`boots:mystic_sandals`,`quickbrand_scimitar`],D:[`bastion_plate`]},assassin:{H:[`rending_halberd`],B:[`quickbrand_scimitar`],C:[`bloodthorn_cleaver`],T:[`sundering_roar`],X:[`boots:mystic_sandals`]},mage:{H:[`witherbloom_wand`],B:[`wardsilk_mantle`],C:[`bastion_plate`],T:[`voidheart_codex`],X:[`boots:mystic_sandals`],D:[`hoarfrost_crown`]},support:{H:[`witherbloom_wand`],B:[`wardsilk_mantle`],C:[`rimeheart_bulwark`],T:[`oathkeeper_aegis`],X:[`boots:mystic_sandals`],D:[`sunward_locket`]},tank:{H:[`rimeheart_bulwark`],B:[`wardsilk_mantle`],C:[`thornmail_of_brine`],T:[`cinderhide_helm`],X:[`boots:mystic_sandals`],D:[`rimeheart_bulwark`]}},_e=(e,t)=>(t[e.hero.defId]?.name??e.name).split(`,`)[0];function ve(e,t,n){let r=e.units.filter(e=>e.kind===`hero`&&e.team!==t&&e.hero),i=[],a=(e,t,r,a)=>{r>=a&&t.length&&i.push({threat:e,heroes:t.map(e=>_e(e,n)),score:r/a})},o=e=>e.hero.defId,s=e=>n[o(e)]?.role,c=r.filter(e=>K(o(e))>0||e.stats.lifesteal>=.15||e.stats.spellVamp>=.12);a(`H`,c,c.reduce((e,t)=>e+(K(o(t))===2?2:1),0),3);let l=r.filter(e=>s(e)===`mage`||s(e)===`assassin`&&(n[o(e)]?.stats.base.magPower??0)>0||e.stats.magPower>=300);a(`B`,l,r.some(e=>e.stats.magPower>=300)?2:l.length,2);let u=r.filter(e=>e.stats.critChance>=.35||e.hero.items.some(e=>!!e&&me.includes(e)));a(`C`,u,u.length,1);let d=r.filter(e=>e.stats.armor>=90||e.stats.maxHp>=5e3||s(e)===`tank`);a(`T`,d,d.length,2);let f=r.filter(e=>(n[o(e)]?.skills??[]).some(e=>e.ai?.use===`cc`||e.ai?.use===`engage`));a(`X`,f,f.reduce((e,t)=>e+(n[o(t)]?.skills??[]).filter(e=>e.ai?.use===`cc`||e.ai?.use===`engage`).length,0),6);let p=r.filter(e=>s(e)===`assassin`&&!e.dead);a(`D`,p,p.length,2);let m=r.filter(e=>b(o(e)).stealth);return a(`S`,m,m.length,1),i.sort((e,t)=>t.score-e.score)}function q(e,t,n,r,i,o){let s=t.hero,c=r.order.filter(e=>l[e]?.kind===`equipment`),u=c.filter(e=>!a(l[e])&&!f(s,e)).slice(-2),d=c.find(e=>a(l[e])&&!f(s,e)),p=new Set,m=[];for(let a of ve(e,t.team,i)){if(m.length>=2)break;if(!o.has(a.threat))for(let e of ge[n.role][a.threat]??[]){let t=e.startsWith(`boots:`),n=t?e.slice(6):e;if(!l[n]||r.order.includes(n)||s.items.includes(n))continue;let i=t?d:u.find(e=>!p.has(e));if(i){p.add(i),m.push({threat:a.threat,label:`${he[a.threat]} (${a.heroes.slice(0,2).join(`, `)})`,from:i,to:n});break}}}return m}function ye(e,t){return{...e,order:e.order.map(e=>e===t.from?t.to:e)}}var J={physAtk:`Physical Attack`,magPower:`Magic Power`,armor:`Armor`,magRes:`Magic Resist`,maxHp:`Max HP`,maxMana:`Max Mana`,attackSpeed:`Attack Speed`,moveSpeed:`Move Speed`,critChance:`Crit Chance`,critDamage:`Crit Damage`,lifesteal:`Lifesteal`,spellVamp:`Spell Vamp`,cdr:`Cooldown Reduction`,armorPen:`Armor Pen`,armorPenPct:`Armor Pen`,magicPen:`Magic Pen`,magicPenPct:`Magic Pen`,hpRegen:`HP Regen`,manaRegen:`Mana Regen`,attackRange:`Attack Range`,tenacity:`Tenacity`,healShieldPower:`Heal & Shield Power`},be=new Set([`critChance`,`lifesteal`,`spellVamp`,`cdr`,`armorPenPct`,`magicPenPct`,`critDamage`,`tenacity`,`healShieldPower`]);function Y(e){let t=[];for(let[n,r]of Object.entries(e.stats))t.push(`+${be.has(n)?Math.round(r*100)+`%`:r} ${J[n]??n}`);for(let[n,r]of Object.entries(e.mul??{}))t.push(`+${Math.round(r*100)}% ${J[n]??n}`);return t}function xe(e){return Y(e).join(`, `)+(e.passive?` | ${e.passive.name}: ${e.passive.description}`:``)+(e.active?` | Active ${e.active.name}: ${e.active.description}`:``)}var Se=[[`set`,`Build`,`star`,`holy`],[`attack`,`Attack`,`blade`,`physical`],[`magic`,`Magic`,`orb`,`arcane`],[`defense`,`Defense`,`shield`,`earth`],[`movement`,`Movement`,`boot`,`wind`],[`jungle`,`Jungle`,`claw`,`nature`],[`roam`,`Roam`,`wing`,`holy`],[`consumable`,`Items`,`potion`,`water`]],X=e=>Number.isFinite(e)?e.toLocaleString(`en-US`):`-`;function Z(e,t=`#ffd24a`){let n=15.5,r=2*Math.PI*n;return`<svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="${n}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="3"/><circle cx="18" cy="18" r="${n}" fill="none" stroke="${t}" stroke-width="3" stroke-linecap="round" stroke-dasharray="${(r*Math.max(0,Math.min(1,e))).toFixed(1)} ${r.toFixed(1)}" transform="rotate(-90 18 18)"/></svg>`}function Ce(e,t){let n=[],r=e.items.includes(t),i=(t,a,o)=>{let s=o?r:!1;if(!o){let r=-1;if(!a)for(let i=0;i<6&&r<0;i++)!n[i]&&e.items[i]===t&&(r=i);r>=0&&(n[r]=!0),s=a||r>=0}let c=a||s,u=(l[t]?.from??[]).map(e=>i(e,c,!1));return{id:t,owned:s,covered:a,children:u}};return i(t,!1,!0)}var we=`
/* Scoped in-match shop polish: single-row top build strip, phone non-clipping, visual recipe tree */
.va-shop .sh-top {
  display: flex;
  align-items: center;
  gap: max(6px, calc(10 * var(--u)));
  padding: max(5px, calc(7 * var(--u))) max(8px, calc(10 * var(--u)));
}
.va-shop .sh-gold {
  min-width: max(76px, calc(96 * var(--u)));
  padding: max(4px, calc(5 * var(--u))) max(8px, calc(10 * var(--u)));
  border-radius: calc(8 * var(--u));
  background: rgba(8, 13, 26, 0.72);
  border: 1px solid rgba(255, 214, 140, 0.24);
  align-items: center;
  text-align: center;
}
/* Override starter-choice's unscoped .st-row 5-column grid from src/meta/ui/shop.css */
.va-shop .sh-set {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: max(8px, calc(12 * var(--u)));
}
.va-shop .sh-set .st-row {
  display: flex !important;
  flex-wrap: nowrap !important;
  align-items: center;
  gap: max(4px, calc(6 * var(--u)));
  flex: 1 1 auto;
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
}
.va-shop .sh-set .st {
  width: clamp(36px, calc(46 * var(--u)), 50px);
  height: clamp(36px, calc(46 * var(--u)), 50px);
}
.va-shop .sh-set .st-ctl {
  flex-direction: row;
  align-items: center;
  gap: max(5px, calc(7 * var(--u)));
}
.va-shop .sh-set .st-pick {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: max(148px, calc(195 * var(--u)));
  white-space: nowrap;
  padding: max(4px, calc(5 * var(--u))) max(9px, calc(11 * var(--u)));
  line-height: 1.15;
}
.va-shop .sh-acts-bar {
  display: flex;
  align-items: stretch;
  gap: 5px;
}
.va-shop .sh-acts-bar .buy {
  flex: 1 1 auto;
  min-width: 0;
}
.va-shop .sh-acts-bar .sh-sec {
  flex: 0 0 auto;
  padding-left: 10px;
  padding-right: 10px;
  min-height: 0;
}
.va-shop .sh-x {
  align-self: center;
}
/* Keep up to 2 counter-build suggestion banners on ONE horizontal row so they never push BUILT FROM off-screen */
.va-shop .sh-swaps.has {
  display: flex !important;
  flex-direction: row !important;
  flex-wrap: nowrap !important;
  align-items: center;
  gap: 6px;
  padding: 3px 8px;
}
.va-shop .sh-swaps .sw {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
  overflow: hidden;
}
.va-shop .sh-swaps .sw > span,
.va-shop .sh-swaps .sw > div {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.va-shop .sh-swaps .sw .va-btn {
  flex: 0 0 auto;
}

/* Compact inline stat chips in detail pane so full passive + recipe tree fit cleanly */
.va-shop .sh-detail {
  padding: max(6px, calc(8 * var(--u))) max(8px, calc(10 * var(--u)));
}
.va-shop .sh-detail .sh-dhead {
  gap: max(7px, calc(9 * var(--u)));
}
.va-shop .sh-detail ul.sh-stats {
  list-style: none;
  padding: 0;
  margin: 3px 0 4px;
  display: flex;
  flex-wrap: wrap;
  gap: 3px 5px;
}
.va-shop .sh-detail ul.sh-stats li {
  background: rgba(30, 48, 86, 0.55);
  border: 1px solid rgba(130, 175, 255, 0.22);
  border-radius: 4px;
  padding: 1px 6px;
  font-size: max(10px, calc(11 * var(--u)));
  color: #d8e7ff;
  line-height: 1.25;
}
.va-shop .sh-detail .pas {
  margin-top: 3px;
  line-height: 1.32;
  font-size: max(10px, calc(11 * var(--u)));
}

/* Interactive LoL/MLBB visual branching recipe tree */
.va-shop .sh-rt {
  margin-top: 5px;
  padding-top: 5px;
  border-top: 1px solid rgba(255, 214, 140, 0.16);
}
.va-shop .sh-rt-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-bottom: 3px;
}
.va-shop .sh-rt-head small {
  color: var(--muted);
  font-size: max(9px, calc(10 * var(--u)));
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.va-shop .sh-rt-combine {
  font-size: max(9.5px, calc(10.5 * var(--u)));
  font-weight: 800;
  color: #ffe299;
  background: rgba(242, 181, 68, 0.14);
  border: 1px solid rgba(242, 181, 68, 0.4);
  border-radius: 4px;
  padding: 1px 6px;
}
.va-shop .rt-tree {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}
.va-shop .rt-subtree {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}
.va-shop .rt-node {
  position: relative;
  cursor: pointer;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  min-width: 56px;
  max-width: 90px;
  padding: 2px 4px;
  border-radius: 6px;
  border: 1px solid rgba(130, 165, 230, 0.35);
  background: linear-gradient(180deg, rgba(24, 36, 66, 0.92), rgba(11, 17, 33, 0.95));
  color: #e8f0ff;
  touch-action: manipulation;
  transition: border-color 0.12s, transform 0.1s, box-shadow 0.12s;
}
.va-shop .rt-node:hover {
  border-color: #ffd24a;
  box-shadow: 0 0 8px rgba(255, 210, 74, 0.3);
}
.va-shop .rt-node.rt-own {
  border-color: #46c478;
  background: linear-gradient(180deg, rgba(18, 52, 34, 0.92), rgba(10, 28, 19, 0.95));
}
.va-shop .rt-node.rt-afford:not(.rt-own) {
  border-color: #ffd24a;
  box-shadow: 0 0 6px rgba(255, 210, 74, 0.25);
}
.va-shop .rt-node.rt-sel {
  outline: 2px solid #fff;
  outline-offset: 1px;
}
.va-shop .rt-ic {
  position: relative;
  width: 20px;
  height: 20px;
  padding: 1.5px;
  border-radius: 5px;
  background: linear-gradient(var(--tier, #9ab4e8), var(--tier2, #384e7a));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0;
}
.va-shop .rt-ic .sh-art {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 4px;
}
.va-shop .rt-chk {
  position: absolute;
  right: -4px;
  top: -4px;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: #2bb663;
  color: #06180d;
  font-size: 8.5px;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.7);
}
.va-shop .rt-nm {
  font-size: 9px;
  font-weight: 700;
  line-height: 1.15;
  text-align: center;
  max-width: 82px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.va-shop .rt-pr {
  font-size: 9px;
  font-weight: 800;
  line-height: 1.1;
  color: #ffd24a;
}
.va-shop .rt-node.rt-own .rt-pr {
  color: #8dffb0;
}
.va-shop .rt-node.rt-poor .rt-pr {
  color: #ff9a94;
}

/* Branching connector lines */
.va-shop .rt-children {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 6px;
  padding-top: 9px;
  position: relative;
}
.va-shop .rt-children::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  width: 1.5px;
  height: 5px;
  background: rgba(242, 181, 68, 0.55);
  transform: translateX(-50%);
}
.va-shop .rt-children.rt-top::before {
  height: 4px;
}
.va-shop .rt-branch {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 5px;
}
.va-shop .rt-branch::before {
  content: '';
  position: absolute;
  top: -4px;
  left: 50%;
  width: 1.5px;
  height: 9px;
  background: rgba(242, 181, 68, 0.55);
  transform: translateX(-50%);
}
.va-shop .rt-branch::after {
  content: '';
  position: absolute;
  top: -4px;
  left: -3px;
  right: -3px;
  height: 1.5px;
  background: rgba(242, 181, 68, 0.55);
}
.va-shop .rt-branch:first-child::after {
  left: 50%;
}
.va-shop .rt-branch:last-child::after {
  right: 50%;
}
.va-shop .rt-branch:only-child::after {
  display: none;
}

/* Builds into icon chips */
.va-shop .rt-into {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 4px;
}
.va-shop .rt-into-btn {
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 7px 3px 4px;
  border-radius: 6px;
  border: 1px solid rgba(130, 165, 230, 0.32);
  background: rgba(18, 28, 52, 0.88);
  color: #dce8ff;
  font-size: 10px;
  font-weight: 700;
  touch-action: manipulation;
}
.va-shop .rt-into-btn:hover {
  border-color: #ffd24a;
}
.va-shop .rt-into-btn img {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  object-fit: contain;
}
.va-shop .rt-into-btn span {
  color: #ffd24a;
  font-weight: 800;
}

/* ---- Compact 844x390 phone landscape: zero clipping on rail and detail pane ---- */
@media (max-height: 460px), (max-width: 900px) {
  .va-shopwrap {
    padding-top: 2px;
    padding-bottom: 2px;
  }
  .va-shop .sh-top {
    padding: 2px 6px;
    gap: 5px;
  }
  .va-shop .sh-gold {
    min-width: 66px;
    padding: 1px 6px;
  }
  .va-shop .sh-gold b {
    font-size: 12.5px;
  }
  .va-shop .sh-gold small {
    font-size: 8px;
  }
  .va-shop .sh-set {
    gap: 5px;
  }
  .va-shop .sh-set .st {
    width: 30px;
    height: 30px;
    border-radius: 7px;
  }
  .va-shop .sh-set .st .ic {
    inset: 2px;
  }
  .va-shop .sh-set .st-ctl {
    gap: 2px;
  }
  .va-shop .sh-set .st-pick {
    max-width: 118px;
    padding: 1px 6px;
    font-size: 9.5px;
    min-height: 18px;
    line-height: 1.15;
  }
  .va-shop .sh-auto .va-seg-btn {
    padding: 1px 6px;
    font-size: 9px;
    min-height: 17px;
    line-height: 1.1;
  }
  .va-shop .sh-x {
    min-width: 28px;
    min-height: 28px;
    padding: 2px 6px;
  }
  /* Keep up to 2 counter-build suggestion banners on ONE compact horizontal row so they never push BUILT FROM off-screen */
  .va-shop .sh-swaps.has {
    display: flex !important;
    flex-direction: row !important;
    flex-wrap: nowrap !important;
    align-items: center;
    gap: 4px;
    padding: 1px 6px;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .va-shop .sh-swaps .sw {
    flex: 1 1 0;
    min-width: 0;
    padding: 1px 3px 1px 7px;
    font-size: 9px;
    gap: 4px;
    white-space: nowrap;
  }
  .va-shop .sh-swaps .sw > span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
  }
  .va-shop .sh-swaps .sw .va-btn {
    flex: 0 0 auto;
    min-height: 17px;
    padding: 0 5px;
    font-size: 9px;
    line-height: 1;
  }
  /* Fit all 7 category tabs cleanly in 844x390 height without slicing Roam or hiding Items */
  .va-shop .sh-rail {
    width: 58px;
    padding: 3px 3px;
    gap: 2px;
    justify-content: space-between;
  }
  .va-shop .sh-rail .rl {
    flex: 1 1 0;
    min-height: 0 !important;
    padding: 2px 1px !important;
    gap: 1px;
    font-size: 8.5px;
    line-height: 1.05;
  }
  .va-shop .sh-rail .rl .rl-art {
    width: 18px !important;
    height: 18px !important;
  }
  .va-shop .sh-side {
    width: clamp(252px, 38.5%, 336px);
    padding: 3px 5px;
    gap: 3px;
  }
  .va-shop .sh-inv {
    gap: 3px;
  }
  .va-shop .sh-inv .slot {
    aspect-ratio: auto;
    height: 20px;
  }
  .va-shop .sh-detail {
    padding: 3px 6px;
    font-size: 9.5px;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
  .va-shop .sh-detail .dh {
    gap: 5px;
    margin-bottom: 1px;
  }
  .va-shop .sh-detail .dh .ic {
    width: 22px !important;
    height: 22px !important;
    border-radius: 6px;
  }
  .va-shop .sh-detail .dh b {
    font-size: 10.5px;
    line-height: 1.1;
  }
  .va-shop .sh-detail .dh .cost {
    font-size: 9.5px;
    line-height: 1.1;
  }
  .va-shop .sh-detail ul.sh-stats {
    margin: 1px 0;
    gap: 2px 3px;
  }
  .va-shop .sh-detail ul.sh-stats li {
    font-size: 8.5px;
    padding: 0 4px;
    line-height: 1.15;
  }
  .va-shop .sh-detail .pas {
    font-size: 8.5px;
    line-height: 1.15;
    margin-top: 1px;
  }
  .va-shop .sh-rt {
    margin-top: 2px;
    padding-top: 2px;
  }
  .va-shop .sh-rt-head {
    margin-bottom: 1px;
  }
  .va-shop .sh-rt-head small,
  .va-shop .sh-rt-combine {
    font-size: 8px;
  }
  .va-shop .rt-node {
    min-width: 44px;
    max-width: 82px;
    padding: 1.5px 3px;
    gap: 0.5px;
    border-radius: 6px;
  }
  .va-shop .rt-ic {
    width: 15px;
    height: 15px;
    border-radius: 4px;
  }
  .va-shop .rt-chk {
    width: 10px;
    height: 10px;
    font-size: 7px;
    right: -3px;
    top: -3px;
  }
  .va-shop .rt-nm,
  .va-shop .rt-pr {
    font-size: 8px;
    line-height: 1.05;
  }
  .va-shop .rt-children {
    gap: 3px;
    padding-top: 4px;
  }
  .va-shop .rt-children::before {
    height: 4px;
  }
  .va-shop .rt-branch {
    padding-top: 3px;
  }
  .va-shop .rt-branch::before {
    top: -3px;
    height: 6px;
  }
  .va-shop .rt-branch::after {
    top: -3px;
  }
  .va-shop .sh-acts {
    gap: 1px;
  }
  .va-shop .sh-acts .why {
    font-size: 8.5px;
    line-height: 1.05;
  }
  .va-shop .sh-acts .buy,
  .va-shop .sh-acts .sh-sec {
    min-height: 26px !important;
    padding-top: 2px !important;
    padding-bottom: 2px !important;
    font-size: 10.5px;
  }
}
/* ---- Floating translucent in-match shop (scoped strictly to .va-shopwrap so menu Shop is untouched) ---- */
.va-hud:has(> .va-shopwrap.open) > .va-trial-banner {
  opacity: 0 !important;
  pointer-events: none !important;
}
.va-shopwrap {
  z-index: 32 !important;
  background: rgba(4, 8, 16, 0.10) !important;
  display: none;
  align-items: flex-start !important;
  justify-content: flex-end !important;
  padding: calc(74px + var(--safe-t)) calc(18px + var(--safe-r)) calc(120px + var(--safe-b)) calc(18px + var(--safe-l)) !important;
}
.va-shopwrap > .va-shop {
  position: relative !important;
  inset: auto !important;
  width: min(890px, 61.8vw) !important;
  height: min(550px, 61.1vh) !important;
  max-width: 100% !important;
  max-height: 100% !important;
  z-index: 1 !important;
  padding: 0 !important;
  display: flex !important;
  flex-direction: column !important;
  align-items: stretch !important;
  justify-content: flex-start !important;
  border-radius: 14px !important;
  border: 1.5px solid rgba(242, 198, 108, 0.68) !important;
  /* Single translucent glass layer (clear theme.css solid #080a12 background-color so the fight shows through) */
  background-color: transparent !important;
  background-image: linear-gradient(180deg, rgba(12, 20, 38, 0.54), rgba(6, 10, 22, 0.62)) !important;
  backdrop-filter: blur(3px) saturate(1.12) !important;
  -webkit-backdrop-filter: blur(3px) saturate(1.12) !important;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 228, 165, 0.24) !important;
  overflow: hidden !important;
}
.va-shopwrap > .va-shop .sh-top {
  background: rgba(6, 10, 22, 0.34);
  padding: 6px 10px;
  gap: 8px;
}
.va-shopwrap > .va-shop .sh-gold {
  min-width: 82px;
  padding: 3px 8px;
  background: rgba(8, 13, 26, 0.56);
}
.va-shopwrap > .va-shop .sh-set .st {
  width: 36px;
  height: 36px;
}
.va-shopwrap > .va-shop .sh-set .st-pick {
  max-width: 158px;
  padding: 3px 9px;
  font-size: 10.5px;
  line-height: 1.1;
}
.va-shopwrap > .va-shop .sh-rail {
  width: 74px;
  padding: 6px 5px;
  gap: 4px;
  background: rgba(6, 10, 22, 0.24);
}
.va-shopwrap > .va-shop .sh-rail .rl {
  min-height: 50px;
  padding: 4px 2px;
  background: rgba(12, 20, 38, 0.52);
  border-color: rgba(125, 162, 230, 0.28);
  font-size: 10px;
  color: #edf4ff;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.92);
}
.va-shopwrap > .va-shop .sh-rail .rl.on {
  background: rgba(34, 50, 88, 0.80);
  border-color: rgba(255, 214, 120, 0.85);
}
.va-shopwrap > .va-shop .sh-grid {
  padding: 7px 8px;
  gap: 6px;
  grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
  align-content: start;
}
.va-shopwrap > .va-shop .sh-grid .it {
  min-height: 86px;
  padding: 5px 4px;
  background: rgba(12, 19, 36, 0.58);
  border-color: rgba(120, 158, 228, 0.36);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.92);
}
.va-shopwrap > .va-shop .sh-grid .it.sel {
  background: rgba(26, 40, 74, 0.80);
  border-color: var(--gold);
}
.va-shopwrap > .va-shop .sh-grid .it .nm {
  font-size: 10.5px;
  color: #f6f9ff;
}
.va-shopwrap > .va-shop .sh-side {
  width: clamp(244px, 34%, 306px);
  padding: 6px 8px;
  gap: 5px;
  background: rgba(6, 10, 22, 0.22);
}
.va-shopwrap > .va-shop .sh-inv .slot {
  background: rgba(8, 12, 24, 0.58);
  border-color: rgba(120, 158, 228, 0.36);
}
.va-shopwrap > .va-shop .sh-detail {
  background: rgba(8, 13, 26, 0.54);
  border: 1px solid rgba(130, 168, 235, 0.26);
  padding: 7px 9px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.92);
}
.va-shopwrap > .va-shop .sh-detail .pas {
  color: #e4edff;
}
.va-shopwrap > .va-shop .rt-node {
  background: rgba(12, 20, 38, 0.76);
}
.va-shopwrap > .va-shop .sh-acts .buy {
  min-height: 44px;
}
.va-shopwrap > .va-shop .sh-x {
  min-width: 38px;
  min-height: 38px;
}

@media (max-height: 460px), (max-width: 900px) {
  .va-shopwrap {
    align-items: center !important;
    justify-content: flex-end !important;
    padding: calc(14px + var(--safe-t)) calc(8px + var(--safe-r)) calc(14px + var(--safe-b)) calc(8px + var(--safe-l)) !important;
  }
  .va-shopwrap > .va-shop {
    width: min(636px, 75.5vw) !important;
    height: min(334px, 85.6vh) !important;
    border-radius: 11px !important;
  }
  .va-shopwrap > .va-shop .sh-top {
    padding: 3px 6px;
    gap: 5px;
    min-height: 48px;
  }
  .va-shopwrap > .va-shop .sh-x {
    min-width: 44px !important;
    min-height: 44px !important;
    padding: 0 !important;
    font-size: 16px;
  }
  .va-shopwrap > .va-shop .sh-set .st {
    width: 32px;
    height: 32px;
  }
  .va-shopwrap > .va-shop .sh-set .st-pick {
    max-width: 112px;
    padding: 2px 6px;
    font-size: 9px;
    line-height: 1.08;
  }
  .va-shopwrap > .va-shop .sh-rail {
    width: 60px !important;
    padding: 3px 3px;
    gap: 3px;
    justify-content: flex-start !important;
    overflow-y: auto !important;
  }
  .va-shopwrap > .va-shop .sh-rail .rl {
    flex: 0 0 44px !important;
    min-height: 44px !important;
    padding: 2px 2px !important;
    font-size: 8.5px;
  }
  .va-shopwrap > .va-shop .sh-grid {
    padding: 4px 5px;
    gap: 4px;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
  }
  .va-shopwrap > .va-shop .sh-grid .it {
    min-height: 64px !important;
    padding: 3px 3px;
  }
  .va-shopwrap > .va-shop .sh-grid .it .nm {
    font-size: 9.5px;
  }
  .va-shopwrap > .va-shop .sh-side {
    width: clamp(216px, 37%, 242px) !important;
    padding: 4px 5px;
    gap: 3px;
  }
  .va-shopwrap > .va-shop .sh-inv .slot {
    height: 22px;
  }
  .va-shopwrap > .va-shop .sh-acts .buy,
  .va-shopwrap > .va-shop .sh-acts .sh-sec {
    min-height: 44px !important;
    padding-top: 4px !important;
    padding-bottom: 4px !important;
    font-size: 11.5px;
  }
}
`;function Te(){if(typeof document>`u`||document.getElementById(`va-shop-polish`))return;let e=document.createElement(`style`);e.id=`va-shop-polish`,e.textContent=we,document.head.appendChild(e)}var Ee=class{def;map;input;sfx;auto;playerId;el=t(`div`,`va-shopwrap`);open=!1;tab=`set`;parts=!1;selItem=null;selSlot=-1;sellArmed=!1;me=null;snap=null;dismissed=new Set;keys={};box;constructor(e,t,n,r,i,a){this.def=e,this.map=t,this.input=n,this.sfx=r,this.auto=i,this.playerId=a,Te(),this.el.style.display=`none`,this.el.innerHTML=`<div class="va-shop va-panel">
      <div class="sh-top"><div class="sh-gold"></div><div class="sh-set"></div><button class="sh-x va-btn small" data-act="close" type="button" aria-label="Close shop">&#10005;</button></div>
      <div class="sh-swaps"></div>
      <div class="sh-body">
        <nav class="sh-rail va-scroll"></nav>
        <div class="sh-grid va-scroll"></div>
        <div class="sh-side"><div class="sh-inv"></div><div class="sh-detail va-scroll"></div><div class="sh-acts"></div></div>
      </div>
    </div>`;let o=e=>this.el.querySelector(e);this.box={top:o(`.sh-set`),swaps:o(`.sh-swaps`),rail:o(`.sh-rail`),grid:o(`.sh-grid`),inv:o(`.sh-inv`),detail:o(`.sh-detail`),acts:o(`.sh-acts`),gold:o(`.sh-gold`)},this.el.addEventListener(`pointerdown`,e=>{e.stopPropagation(),e.target===this.el&&this.setOpen(!1)}),this.el.addEventListener(`click`,e=>this.onClick(e)),i.onChange(()=>this.refresh())}setOpen(e){e!==this.open&&(this.open=e,this.el.style.display=e?`flex`:`none`,this.el.classList.toggle(`open`,e),this.sellArmed=!1,this.keys={},this.sfx.ui(`open`),e&&this.refresh())}toggle(){this.setOpen(!this.open)}openOn(e){this.selItem=e,this.selSlot=-1,this.tab=`set`,this.open?this.refresh():this.setOpen(!0)}canShop(e){return z(this.map,e,this.snap,this.playerId)}tick(){return this.snap?.tick??0}t(){return{timeSec:this.tick()/30}}blocker(e,t){let n=e.hero;if(!this.canShop(e))return`Return to your fountain, or wait until you respawn`;let r=o(n,t,this.t());if(r.ok)return null;if(r.code===`gold`)return`Need ${X(Math.ceil(r.price-n.gold))} more gold`;if(r.code===`full`)return`Inventory full - sell something`;if(r.code===`boots`)return`You already own boots`;if(r.code===`requires`){let e=l[t];if(e?.kind===`enchant`)return`Needs upgraded boots`;if(e?.kind===`roamBlessing`)return`Needs boots`;if(e?.kind===`jungleBlessing`)return`Needs the Chomp battle spell`}return r.message.charAt(0).toUpperCase()+r.message.slice(1)}buyTarget(e,t){return this.canShop(e)?i(e.hero,t,this.t()):null}buy(e){let t=this.me;if(!t)return;let n=this.buyTarget(t,e);n?(this.input?.buy(n),this.sfx.ui(`buy`)):(this.input?.ui.toast?.(this.blocker(t,e)??`Cannot buy that now`),this.sfx.ui(`deny`))}onClick(e){let t=e.target.closest(`[data-act]`);if(!t)return;let n=t.dataset.act,i=t.dataset.v??``,a=this.me;switch(n!==`sell`&&(this.sellArmed=!1),n){case`close`:this.setOpen(!1);break;case`tab`:this.tab=i;break;case`parts`:this.parts=!this.parts;break;case`item`:this.selItem===i&&this.selSlot<0?this.buy(i):(this.selItem=i,this.selSlot=-1,this.sfx.ui(`click`));break;case`slot`:{let e=Number(i),t=a?.hero,n=e<6?t?.items[e]:t?.pouch?.[e-6]?.id;n&&(this.selItem=n,this.selSlot=e,this.sfx.ui(`click`));break}case`buy`:this.selItem&&this.buy(this.selItem);break;case`sell`:if(this.selSlot<0||!a)break;this.canShop(a)?this.sellArmed?(this.input?.sell(this.selSlot),this.sfx.ui(`sell`),this.selSlot=-1,this.sellArmed=!1):this.sellArmed=!0:(this.input?.ui.toast?.(`You can only sell in your fountain`),this.sfx.ui(`deny`));break;case`undo`:this.input?.undo(),this.sfx.ui(`click`);break;case`auto`:this.auto.setAuto(i===`1`),this.sfx.ui(`click`);break;case`set`:{let e=k(this.def),t=M(this.def),n=e[(e.findIndex(e=>e.key===t?.key)+1)%e.length];n&&(j(this.def.id,n.key),this.auto.setPlan(P(n)),this.input?.ui.toast?.(`Build: ${n.label} - ${n.name}`)),this.sfx.ui(`click`);break}case`swap`:case`dismiss`:{if(!a||!this.snap)break;let e=q(this.snap,a,this.def,this.auto.plan,r,this.dismissed).find(e=>e.threat===i);if(!e)break;n===`swap`&&(this.auto.setPlan(ye(this.auto.plan,e)),this.input?.ui.toast?.(`Build: ${l[e.from]?.name??e.from} -> ${l[e.to]?.name??e.to}`)),this.dismissed.add(e.threat),this.sfx.ui(`click`);break}}this.keys={},this.refresh()}update(e,t){this.me=e,this.snap=t,this.open&&this.refresh()}refresh(){let e=this.me;if(!this.open||!e?.hero)return;let t=e.hero,n=this.canShop(e),r=this.tick(),i=`${t.gold}|${t.items.join()}|${t.enchant}|${t.roam?.id}|${t.jungle?.id}|${(t.pouch??[]).map(e=>e?`${e.id}${e.charges}`:``).join()}|${n}`,a=this.auto.plan,o=a.order.join()+`|`+this.auto.auto,s=this.auto.preview(t,r);this.section(`gold`,`${t.gold}|${n}`,()=>`<b>${X(t.gold)}</b><small class="state ${n?`ok`:`no`}">${n?`Shop open`:`Return to base`}</small>`),this.section(`top`,`${i}|${o}|${s.target}|${this.selItem}`,()=>this.renderSetRow(e,s.target)),this.section(`swaps`,`${i}|${o}|${[...this.dismissed].join()}|${Math.floor(r/150)}`,()=>this.renderSwaps(e)),this.section(`rail`,`${this.tab}|${t.spell}`,()=>this.renderRail(e)),this.section(`grid`,`${i}|${this.tab}|${this.parts}|${this.selItem}|${this.selSlot}|${o}`,()=>this.renderGrid(e)),this.selItem||=s.target??a.order[0]??null,this.section(`inv`,`${i}|${this.selSlot}`,()=>this.renderInv(e)),this.section(`detail`,`${i}|${this.selItem}`,()=>this.renderDetail(e));let c=Math.max(0,(t.undoUntil??0)-r);this.section(`acts`,`${i}|${this.selItem}|${this.selSlot}|${this.sellArmed}|${Math.ceil(c/30)}|${Math.floor(r/30)}`,()=>this.renderActs(e,n,c))}section(e,t,n){this.keys[e]!==t&&(this.keys[e]=t,this.box[e].innerHTML=n())}renderSetRow(t,n){let r=t.hero,i=M(this.def),{equip:a,rune:o}=F(this.auto.plan.order),s=t=>{let i=f(r,t.id),a=!i&&t.id===n,o=i?1:B(r,t.id),s=i?`own`:a?`next`:``;return`<button data-t="${t.tier}" class="st ${s}${this.selItem===t.id?` sel`:``}" data-act="item" data-v="${t.id}" type="button" title="${e(t.name)}">
        ${i?``:Z(o,a?`#ffd24a`:`#7fb0ff`)}<span class="ic">${G(t.id,`sh-art`,128)}</span>
        ${i?`<i class="ok">&#10003;</i>`:a?`<i class="star">&#9733;</i>`:``}</button>`};return`<div class="st-row">${a.map(s).join(``)}${o?`<span class="st-rune">${s(o)}</span>`:``}</div>
      <div class="st-ctl">
        <button class="va-chip on st-pick" data-act="set" type="button" title="Switch build">${e(i?.label??`Set A`)} <b>${e(i?.name??``)}</b> &#8635;</button>
        <div class="va-seg sh-auto" title="AUTO buys your build for you; MANUAL leaves it to you">
          <button class="va-seg-btn${this.auto.auto?` on`:``}" data-act="auto" data-v="1" type="button">AUTO</button><button class="va-seg-btn${this.auto.auto?``:` on`}" data-act="auto" data-v="0" type="button">MANUAL</button>
        </div>
      </div>`}renderSwaps(t){if(!this.snap)return``;let n=q(this.snap,t,this.def,this.auto.plan,r,this.dismissed);return this.box.swaps.classList.toggle(`has`,n.length>0),n.map(t=>{let n=l[t.from],r=l[t.to];return`<div class="sw"><span>${e(t.label)}: swap <b>${e(n?.name??t.from)}</b> &rarr; <b>${r?G(r.id,`sh-mini`):``} ${e(r?.name??t.to)}</b></span>
          <button class="va-btn small primary" data-act="swap" data-v="${t.threat}" type="button">Apply</button><button class="va-btn small ghost" data-act="dismiss" data-v="${t.threat}" type="button">&#10005;</button></div>`}).join(``)}renderRail(e){let t=e.hero.spell===`chomp`;return Se.filter(([e])=>e!==`jungle`||t).map(([e,t,n,r])=>`<button class="rl${this.tab===e?` on`:``}" data-act="tab" data-v="${e}" type="button">${fe(n,r,`rl-art`)}${t}</button>`).join(``)}listFor(){if(this.tab===`set`){let e=[...this.auto.plan.order,...this.auto.plan.start,...this.auto.plan.late??[]];return[...new Set(e)].map(e=>l[e]).filter(e=>!!e)}return s.filter(e=>e.category===this.tab?e.kind!==`equipment`||a(e)?!0:this.parts||h(e)&&e.tier===3:!1)}renderGrid(t){let n=t.hero,r=this.listFor();return(this.tab===`set`?`<div class="gh">Your build in order - tap an item, tap again to buy (or let AUTO do it)</div>`:`<div class="gh"><span>${this.tab===`jungle`?`Chomp blessings (free, need the Chomp spell)`:this.tab===`roam`?`Roam blessings (free, on your boots)`:`Final items`}</span>${[`attack`,`magic`,`defense`,`movement`].includes(this.tab)?`<button class="va-chip${this.parts?` on`:``}" data-act="parts" type="button">Parts</button>`:``}</div>`)+`<div class="tiles">${r.map(t=>{let r=t.kind===`equipment`?n.items.includes(t.id):f(n,t.id)&&t.kind!==`elixir`,i=m(n,t.id).price,a=n.gold>=i,o=this.auto.plan.order.includes(t.id);return`<button data-t="${t.tier}" class="it${this.selItem===t.id?` sel`:``}${a?``:` poor`}${r?` own`:``}${o?` plan`:``}" data-act="item" data-v="${t.id}" type="button">
        <span class="ic">${G(t.id,`sh-art`,128)}</span>
        <span class="nm">${e(t.name)}</span>
        <span class="cost">${r?`&#10003;`:i===0?`Free`:`${i<t.cost?`<s>${t.cost}</s> `:``}${i}`}</span>
        ${t.active?`<i class="act" title="Has an active">A</i>`:``}</button>`}).join(``)}</div>`}renderInv(t){let n=t.hero,r=[];for(let t=0;t<8;t++){let i=t>=6,o=i?n.pouch?.[t-6]:null,s=i?o?.id:n.items[t],c=s?l[s]:void 0,u=!i&&c&&a(c)?l[n.enchant??n.roam?.id??``]:void 0;r.push(`<button data-t="${c?.tier??``}" class="slot${i?` pouch`:``}${this.selSlot===t?` sel`:``}" data-act="slot" data-v="${t}" type="button" title="${c?e(c.name):i?`Pouch`:`Empty`}">${c?G(c.id,`sh-art`,96):``}${u?`<i class="rune" style="color:${u.icon.color}">${e(u.icon.glyph)}</i>`:``}${o?`<i class="n">${o.charges}</i>`:``}</button>`)}return r.join(``)}renderRecipeTree(t,n){if(!n.from?.length)return``;let r=Ce(t,n.id),i=n.from.reduce((e,t)=>e+(l[t]?.cost??0),0),a=Math.max(0,n.cost-i),o=(n,r)=>{let i=l[n.id];if(!i)return``;let a=m(t,i.id).price,s=!n.owned&&t.gold>=a,c=!n.owned&&t.gold<a,u=[`rt-node`,r?`rt-root`:``,n.owned?`rt-own`:``,s?`rt-afford`:``,c?`rt-poor`:``,this.selItem===i.id&&!r?`rt-sel`:``].filter(Boolean).join(` `),d=n.owned?`Owned`:a===0?`Free`:`${X(a)}g`,f=`<button data-t="${i.tier}" class="${u}" data-act="item" data-v="${i.id}" type="button" title="${e(i.name)} (${d})">
        <span class="rt-ic">${G(i.id,`sh-art`,64)}${n.owned?`<i class="rt-chk">&#10003;</i>`:``}</span>
        <span class="rt-nm">${e(i.name)}</span>
        <span class="rt-pr">${d}</span>
      </button>`;return n.children.length?`<div class="rt-subtree">${f}<div class="rt-children">${n.children.map(e=>`<div class="rt-branch">${o(e,!1)}</div>`).join(``)}</div></div>`:f};return`<div class="sh-rt">
      <div class="sh-rt-head">
        <small>Built from</small>
        <span class="sh-rt-combine">${a>0?`Combine +${X(a)}g`:`Free combine`}</span>
      </div>
      <div class="rt-tree"><div class="rt-children rt-top">${r.children.map(e=>`<div class="rt-branch">${o(e,!1)}</div>`).join(``)}</div></div>
    </div>`}renderDetail(t){let n=t.hero,r=this.selItem?l[this.selItem]:void 0;if(!r)return`<div class="hint">Pick an item.</div>`;let i=m(n,r.id).price,a=p(r.id).filter(e=>e.tier===3||h(e)).slice(0,4),o={enchant:`Boots rune: attaches to upgraded boots (no slot). Its active fires from the boots slot.`,roamBlessing:`Roam blessing: attaches to any boots (no slot). Grows with Thriving gold.`,jungleBlessing:`Chomp blessing: upgrades your Chomp spell. Grows with jungle hunts.`,pouch:`Pouch item: uses a pouch slot, has charges.`,elixir:`Elixir: a timed buff (one at a time, cannot be sold).`},s=Y(r);return`<div class="dh"><span class="ic">${G(r.id,`sh-art`,128)}</span><div><b>${e(r.name)}</b>
        <div class="cost">${i<r.cost?`<s>${X(r.cost)}</s> `:``}${i===0?`Free`:`${X(i)} gold`}</div></div></div>
      ${o[r.kind]?`<div class="note">${o[r.kind]}</div>`:``}
      ${s.length?`<ul class="sh-stats">${s.map(t=>`<li>${e(t)}</li>`).join(``)}</ul>`:``}
      ${r.passive?`<div class="pas"><b>${e(r.passive.name)}</b> ${e(r.passive.description)}</div>`:``}
      ${r.active?`<div class="pas act"><b>Active - ${e(r.active.name)}</b> ${e(r.active.description)} <small>(${r.active.cooldown}s)</small></div>`:``}
      ${this.renderRecipeTree(n,r)}
      ${a.length?`<div class="sh-rt"><div class="sh-rt-head"><small>Builds into</small></div><div class="rt-into">${a.map(t=>{let r=m(n,t.id).price;return`<button class="rt-into-btn" data-act="item" data-v="${t.id}" type="button">${G(t.id,`sh-art`,64)}${e(t.name)} <span>${X(r)}g</span></button>`}).join(``)}</div></div>`:``}`}renderActs(t,n,r){let i=t.hero,a=this.selItem?l[this.selItem]:void 0,o=a?this.buyTarget(t,a.id):null,s=a&&!o?this.blocker(t,a.id):null,c=o?m(i,o).price:0,d=a?m(i,a.id).price:0,f=a?o?o===a.id?`Buy ${c===0?`(free)`:X(c)}`:`Buy part: ${e(l[o].name)} ${X(c)}`:`Buy ${X(d)}`:`Buy`,p=this.selSlot>=0?u(i,this.selSlot):0;return`${s?`<div class="why">${e(s)}</div>`:``}
      <div class="sh-acts-bar">
        <button class="va-btn primary big buy" data-act="buy" type="button" ${o?``:`disabled`}>${f}</button>
        ${this.selSlot>=0?`<button class="va-btn sh-sec${this.sellArmed?` danger`:``}" data-act="sell" type="button" ${n?``:`disabled`}>${this.sellArmed?`Tap: +${p}`:`Sell +${p}`}</button>`:``}
        ${r>0?`<button class="va-btn sh-sec" data-act="undo" type="button">Undo <small>${Math.ceil(r/30)}s</small></button>`:``}
      </div>`}},Q=`#1b1406`,De={gold:e=>`<circle cx="12" cy="12" r="9.2" fill="${e}" stroke="${Q}" stroke-width="2"/><circle cx="12" cy="12" r="5.6" fill="none" stroke="${Q}" stroke-opacity=".55" stroke-width="1.6"/><path d="M12 8.6l2.3 3.4-2.3 3.4-2.3-3.4z" fill="${Q}" fill-opacity=".7"/>`,exp:e=>`<path d="M12 2.2l2.6 3v10.2h-5.2V5.2z" fill="${e}" stroke="${Q}" stroke-width="1.8" stroke-linejoin="round"/><path d="M6.4 15.4h11.2v2.6H6.4z" fill="${e}" stroke="${Q}" stroke-width="1.8" stroke-linejoin="round"/><path d="M10.6 18h2.8v3.8h-2.8z" fill="${e}" stroke="${Q}" stroke-width="1.6"/><path d="M12 5.6v8.6" stroke="${Q}" stroke-opacity=".45" stroke-width="1.2"/>`,mid:e=>`<path d="M12 1.8l2.7 7.5 7.5 2.7-7.5 2.7L12 22.2l-2.7-7.5L1.8 12l7.5-2.7z" fill="${e}" stroke="${Q}" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.1" fill="${Q}" fill-opacity=".6"/>`,jungle:e=>`<path d="M4 20.5C3.6 11 9.5 4.2 20.4 3.4c.6 10.4-6 17-16.4 17.1z" fill="${e}" stroke="${Q}" stroke-width="1.9" stroke-linejoin="round"/><path d="M4.6 19.8L15.6 8.6M8.6 15.6l-.4-4.2M11.6 12.6l3.9.2" stroke="${Q}" stroke-opacity=".6" stroke-width="1.5" stroke-linecap="round" fill="none"/>`,roam:e=>`<path d="M12 2.4l8 3v6.2c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V5.4z" fill="${e}" stroke="${Q}" stroke-width="1.9" stroke-linejoin="round"/><path d="M12 7.4v8.8M7.6 11.8h8.8" stroke="${Q}" stroke-opacity=".65" stroke-width="2.2" stroke-linecap="round"/>`};function $(e,t=18,n=`va-role-ic`){let r=_[e];return`<svg class="${n}" viewBox="0 0 24 24" width="${t}" height="${t}" aria-label="${r.name}" role="img">${De[e](r.color)}</svg>`}function Oe(e,t=``){if(!e)return``;let n=_[e];return`<span class="va-role-badge ${t}" title="${n.name}" style="--rc:${n.color}">${$(e,16)}</span>`}function ke(e,t=!1){if(!e)return``;let n=_[e];return`<span class="va-role-tag" style="--rc:${n.color}">${$(e,14)}<b>${t?n.short:n.name}</b></span>`}export{F as C,L as S,ue as T,A as _,Y as a,j as b,G as c,B as d,z as f,M as g,R as h,Ee as i,pe as l,D as m,$ as n,xe as o,I as p,ke as r,Z as s,Oe as t,V as u,P as v,k as w,N as x,O as y};