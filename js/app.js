/* Rahzar Properties web app: router, views and tools.
   Pages are hash routes (#properties, #match, #project-<id> ...) so every
   page has its own shareable link. Content comes from js/data.js. */
{
const D = window.RAHZAR;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const app = $("#app");

/* ---------- state (remembered on this device) ---------- */
const DEF = { fav: [], cmp: [], filters: { q: "", zone: "", builder: "", type: "", max: "", status: "", sort: "rec" }, quiz: { step: 0, a: {} }, planner: { price: 2, down: 25, months: 36, income: 450000, charges: 3, rent: 0 }, consult: {}, sent: null, inv: { budget: 10, years: 5, goal: "balanced", risk: "medium" } };
let S = structuredClone(DEF);
const save = () => { try { localStorage.setItem("rz-state", JSON.stringify(S)); } catch (e) {} };
const load = d => { try { const x = d && Object.keys(d).length ? d : JSON.parse(localStorage.getItem("rz-state") || "{}"); S = { ...structuredClone(DEF), ...x, filters: { ...DEF.filters, ...(x.filters || {}) }, planner: { ...DEF.planner, ...(x.planner || {}) }, quiz: { ...DEF.quiz, ...(x.quiz || {}) }, inv: { ...DEF.inv, ...(x.inv || {}) } }; } catch (e) {} };

/* ---------- helpers ---------- */
const builder = id => D.builders.find(b => b.id === id) || {};
const zone = id => D.zones.find(z => z.id === id) || {};
const proj = id => D.projects.find(p => p.id === id);
const cr = x => x >= 1 ? `PKR ${+x.toFixed(2)} Cr` : `PKR ${Math.round(x * 100)} Lakh`;
const pkr = n => "PKR " + Math.round(n).toLocaleString("en-PK");
const short = n => n >= 1e7 ? `${+(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `${+(n / 1e5).toFixed(1)} Lakh` : Math.round(n).toLocaleString("en-PK");
const STATUS = { ready: "Ready to move", near: "Near completion", construction: "Under construction", launch: "New launch" };
const TYPE = { apartment: "Apartment", house: "House / villa" };
const revPct = p => Math.round(Object.values(p.review).reduce((s, v) => s + (v === "done" ? 1 : v === "progress" ? .5 : 0), 0) / D.reviewItems.length * 100);
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2400); };
const wa = text => `https://wa.me/${D.contact.whatsapp}?text=${encodeURIComponent(text)}`;
const SAMPLE = `<span class="sample">Sample data: prices, yields and review status are illustrative until verified</span>`;

const I = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  bed: '<path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 14h18M7 9V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2"/>', area: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6L12 3Z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5 5-2Z"/>', gift: '<rect x="3.5" y="8" width="17" height="5" rx="1"/><path d="M5 13v7h14v-7M12 8v12M12 8S10.5 3.5 8 4.5 9 8 12 8Zm0 0s1.5-4.5 4-3.5S15 8 12 8Z"/>',
  care: '<path d="M4 13.5l3.5-3 4 2 4.5-3.5L20 11"/><path d="M4 18h16"/><circle cx="12" cy="6" r="2.5"/>', chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>', auto: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17a8.5 8.5 0 0 0 0-17Z" fill="currentColor"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
  chat: '<path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12Z"/>', key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
  doc: '<path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10.5l5-3v9l-5-3"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8L12 3Z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', dots: '<circle cx="12" cy="12" r="1.5"/>'
};
const ic3 = n => `<span class="ic3-glyph">${ic(n, 2)}</span>`;
const ic = (n, sw = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

/* ---------- illustrated project art (no photos needed) ---------- */
const rnd = seed => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507), h = Math.imul(h ^ (h >>> 13), 3266489909), (h ^= h >>> 16) >>> 0) / 4294967296); };
function art(p) {
  const r = rnd(p.id), u = "a" + p.id.replace(/\W/g, ""), h = p.hue, sea = p.zone === "dha" || p.zone === "clifton";
  const W = 400, H = 250, hz = sea ? 196 : 214;
  let s = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of ${esc(p.name)}"><defs>
  <linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${h},48%,20%)"/><stop offset=".62" stop-color="hsl(${h - 8},42%,52%)"/><stop offset="1" stop-color="hsl(32,78%,78%)"/></linearGradient>
  <linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${h},40%,38%)"/><stop offset="1" stop-color="hsl(${h},55%,14%)"/></linearGradient>
  <linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="hsl(${h},30%,86%)"/><stop offset="1" stop-color="hsl(${h},25%,62%)"/></linearGradient>
  <radialGradient id="${u}u" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE8C2"/><stop offset="1" stop-color="#FFE8C2" stop-opacity="0"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#${u}s)"/><circle cx="${300 - r() * 60}" cy="${hz - 30}" r="70" fill="url(#${u}u)"/><circle cx="${300 - r() * 60}" cy="${hz - 28}" r="13" fill="#FFF1D9" opacity=".9"/>`;
  // far skyline
  let x = -10; while (x < W) { const w = 14 + r() * 26, t = 40 + r() * 70; s += `<rect x="${x}" y="${hz - t}" width="${w}" height="${t}" fill="hsl(${h},28%,${58 + r() * 8}%)" opacity=".55"/>`; x += w + 2 + r() * 8; }
  if (sea) { s += `<rect y="${hz}" width="${W}" height="${H - hz}" fill="url(#${u}w)"/>`; for (let i = 0; i < 9; i++) s += `<rect x="${r() * W}" y="${hz + 6 + r() * 46}" width="${20 + r() * 60}" height="1.6" rx="1" fill="#FFE3B8" opacity="${.25 + r() * .35}"/>`; }
  else s += `<rect y="${hz}" width="${W}" height="${H - hz}" fill="hsl(${h},30%,24%)"/><rect y="${hz}" width="${W}" height="5" fill="hsl(${h},30%,34%)"/>`;
  if (p.type === "house") {
    for (let i = 0; i < 3; i++) {
      const bx = 30 + i * 125 + r() * 12, by = hz - 6, bw = 96, bh = 52 + r() * 12;
      s += `<rect x="${bx}" y="${by - bh}" width="${bw}" height="${bh}" fill="hsl(40,25%,93%)"/><rect x="${bx + bw * .55}" y="${by - bh - 18}" width="${bw * .45}" height="${18}" fill="hsl(40,22%,88%)"/>
      <rect x="${bx + bw * .55}" y="${by - bh - 18}" width="${bw * .45}" height="4" fill="hsl(${h},20%,30%)"/><rect x="${bx - 4}" y="${by - bh - 3}" width="${bw + 8}" height="5" fill="hsl(${h},20%,28%)"/>
      <rect x="${bx + 8}" y="${by - bh + 12}" width="${bw * .4}" height="${bh - 18}" fill="url(#${u}g)"/><rect x="${bx + bw * .58}" y="${by - bh + 12}" width="${bw * .32}" height="20" fill="#FFD9A0" opacity=".85"/>
      <rect x="${bx}" y="${by - 4}" width="${bw}" height="4" fill="hsl(${h},15%,40%)"/>`;
      const px = bx + bw + 6; s += `<path d="M${px} ${by} q2 -30 -1 -52" stroke="hsl(30,30%,22%)" stroke-width="3" fill="none"/>${[-1, 1, -.4, .5].map(k => `<path d="M${px - 1} ${by - 52} q${k * 14} -6 ${k * 24} 6" stroke="hsl(${h + 20},40%,22%)" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}`;
    }
  } else {
    const n = 2 + Math.floor(r() * 2);
    for (let i = 0; i < n; i++) {
      const bw = 52 + r() * 22, bh = 120 + r() * 70 - i * 10, bx = 70 + i * (W - 140) / n + r() * 20, by = hz + (sea ? 4 : 0);
      const side = bw * .3;
      s += `<rect x="${bx}" y="${by - bh}" width="${bw}" height="${bh}" fill="url(#${u}g)"/><rect x="${bx + bw}" y="${by - bh + 6}" width="${side}" height="${bh - 6}" fill="hsl(${h},25%,36%)"/>
      <rect x="${bx - 3}" y="${by - bh - 6}" width="${bw + side + 3}" height="7" fill="hsl(${h},22%,26%)"/><rect x="${bx}" y="${by - bh}" width="2" height="${bh}" fill="#fff" opacity=".6"/>`;
      for (let fy = by - bh + 10; fy < by - 8; fy += 11) for (let fx = bx + 6; fx < bx + bw - 6; fx += 9) s += `<rect x="${fx}" y="${fy}" width="5" height="6" fill="${r() < .3 ? "#FFD79A" : `hsl(${h},30%,44%)`}" opacity="${r() < .3 ? .95 : .55}"/>`;
      if (sea) s += `<rect x="${bx}" y="${by + 2}" width="${bw}" height="${Math.min(40, bh * .25)}" fill="url(#${u}g)" opacity=".18"/>`;
    }
  }
  s += `<rect y="${H - 8}" width="${W}" height="8" fill="hsl(${h},40%,12%)" opacity=".5"/></svg>`;
  return s;
}

function heroArt() {
  const r = rnd("rahzar-karachi");
  let far = "", mid = "", win = "";
  let x = 0; while (x < 1600) { const w = 30 + r() * 60, t = 90 + r() * 160; far += `<rect x="${x}" y="${560 - t}" width="${w}" height="${t}"/>`; x += w + 6 + r() * 20; }
  x = 520; while (x < 1600) { const w = 50 + r() * 70, t = 150 + r() * 220; mid += `<rect x="${x}" y="${575 - t}" width="${w}" height="${t}"/>`; for (let fy = 590 - t; fy < 560; fy += 22) for (let fx = x + 8; fx < x + w - 8; fx += 16) if (r() < .22) win += `<rect x="${fx}" y="${fy}" width="7" height="9"/>`; x += w + 14 + r() * 30; }
  let sh = ""; for (let i = 0; i < 26; i++) sh += `<rect x="${700 + r() * 900}" y="${600 + r() * 190}" width="${40 + r() * 140}" height="2.5" rx="1"/>`;
  let fw = ""; for (let fy = 140; fy < 590; fy += 26) for (let fx = 1246; fx < 1420; fx += 22) fw += `<rect x="${fx}" y="${fy}" width="12" height="16" opacity="${r() < .35 ? .95 : .25}"/>`;
  return `<svg viewBox="0 0 1600 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
  <linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#062427"/><stop offset=".45" stop-color="#0E5357"/><stop offset=".72" stop-color="#3C9C98"/><stop offset=".78" stop-color="#F1C58F"/></linearGradient>
  <linearGradient id="hw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E8A88"/><stop offset="1" stop-color="#05282B"/></linearGradient>
  <linearGradient id="hg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#CFEDEA"/><stop offset=".5" stop-color="#7FC7C1"/><stop offset="1" stop-color="#2D7C7B"/></linearGradient>
  <linearGradient id="hv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#051C1E" stop-opacity=".96"/><stop offset=".42" stop-color="#051C1E" stop-opacity=".72"/><stop offset=".7" stop-color="#051C1E" stop-opacity="0"/></linearGradient>
  <radialGradient id="hu" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE4BA"/><stop offset="1" stop-color="#FFE4BA" stop-opacity="0"/></radialGradient></defs>
  <rect width="1600" height="800" fill="url(#hs)"/><circle cx="1060" cy="540" r="260" fill="url(#hu)" opacity=".8"/><circle cx="1060" cy="548" r="38" fill="#FFF0D6"/>
  <g fill="#5AA8A4" opacity=".45">${far}</g><g fill="#0F4A4E">${mid}</g><g fill="#FFD597">${win}</g>
  <rect y="590" width="1600" height="210" fill="url(#hw)"/><g fill="#FFDDB0" opacity=".35">${sh}</g>
  <path d="M1230 600V160l60-40 140 30v450Z" fill="url(#hg)"/><path d="M1430 150l70 26v424h-70Z" fill="#1D5C5E"/><path d="M1222 160l68-48 150 36-10 8-140-30-60 40Z" fill="#0B3B3E"/>
  <g fill="#FFE1AE">${fw}</g><rect x="1230" y="160" width="4" height="440" fill="#fff" opacity=".6"/>
  <path d="M1180 600h340v14h-340z" fill="#082F32"/>
  <g stroke="#06292C" stroke-width="9" fill="none" stroke-linecap="round"><path d="M1560 760q6-120-12-210"/><path d="M1548 552q-60-20-100 10M1548 552q50-30 90-10M1548 552q-30-50-80-56M1548 552q30-50 70-50"/></g>
  <rect width="1600" height="800" fill="url(#hv)"/></svg>`;
}

/* Real photos: set image in data.js (e.g. "assets/img/crescent-bay-coral.webp") and it replaces the illustration. */
const pic = (p, cls = "") => p.image ? `<img class="photo ${cls}" src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">` : art(p);
let hzone = "dha";
const photo = (src, alt) => src ? `<img class="photo" src="${esc(src)}" alt="${esc(alt)}" loading="lazy">` : "";
const heroMedia = () => { const m = D.media || {}; return m.heroVideo ? `<video autoplay muted loop playsinline poster="${esc(m.heroImage || "")}"><source src="${esc(m.heroVideo)}" type="video/mp4"></video><div class="hero-shade"></div>` : m.heroImage ? `<img src="${esc(m.heroImage)}" alt=""><div class="hero-shade"></div>` : heroArt(); };

/* ---------- reusable bits ---------- */
function card(p) {
  const b = builder(p.builder), fav = S.fav.includes(p.id), rv = revPct(p);
  return `<a class="card pcard" href="#project-${p.id}">
    <div class="pimg">${pic(p)}<span class="badge st-${p.status}">${STATUS[p.status]}</span>
      <button class="heart${fav ? " on" : ""}" data-fav="${p.id}" aria-label="${fav ? "Remove from" : "Save to"} shortlist" aria-pressed="${fav}">${ic("heart", 2)}</button></div>
    <div class="pbody">
      <span class="muted small">${esc(b.name)}</span>
      <h3>${esc(p.name)}</h3>
      <span class="loc">${ic("pin")}${esc(p.location)}</span>
      <div class="price">${cr(p.priceFrom)} <small>to ${cr(p.priceTo)}</small></div>
      <div class="facts"><span>${ic("bed")}${p.beds.join(", ")} bed</span><span>${ic("area")}${p.sizeFrom.toLocaleString()}–${p.sizeTo.toLocaleString()} sq ft</span><span>${ic("cal")}${p.possession}</span></div>
      <div class="chips">${p.tags.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
      <div class="pfoot"><span class="yield">Est. yield <b>${p.yield[0]}–${p.yield[1]}%</b></span><span class="rev" title="Rahzar Review progress">Review ${rv}%<i><em style="width:${rv}%"></em></i></span></div>
      ${trk(p) ? `<div class="cstock"><span class="live"><i></i>${trk(p).avail} units left</span><span>${trk(p).soldPct}% sold · <b class="up">+${trk(p).gain.toFixed(0)}%</b> since launch</span></div>` : ""}
      <button class="btn ghost sm intr" data-popup="interest" data-pid="${p.id}">${ic("chat")} I'm interested</button>
    </div></a>`;
}
const cta = (h = "Not sure where to start?", p = "Tell us your budget and goals. A Rahzar advisor will shortlist three options that genuinely fit, with the trade-offs explained.") => `
  <section class="band"><div class="wrap"><div class="cta"><div><h2>${h}</h2><p>${p}</p></div>
  <div class="hero-cta" style="margin:0"><a class="btn light" href="#match">Take the property quiz ${ic("arrow")}</a><a class="btn ghost" style="color:#fff;border-color:rgb(255 255 255/.45)" href="#consult">Talk to an advisor</a></div></div></div></section>`;
const opts = (list, val, ph) => `<option value="">${ph}</option>` + list.map(([v, t]) => `<option value="${v}"${String(val) === String(v) ? " selected" : ""}>${esc(t)}</option>`).join("");
const BUDGETS = [["1", "Up to 1 crore"], ["2", "Up to 2 crore"], ["4", "Up to 4 crore"], ["8", "Up to 8 crore"], ["20", "Up to 20 crore"]];

/* ---------- views ---------- */
const V = {};

V.home = () => {
  const feat = ["crescent-bay-coral", "hmr-waterfront", "saima-one", "falaknaz-dynasty", "saima-arabian-villas"].map(proj);
  const a = S.quiz.a, C = D.credibility;
  const zstat = z => { const ps = D.projects.filter(p => p.zone === z.id); return { ps, from: Math.min(...ps.map(p => p.priceFrom)), y: (ps.reduce((s, p) => s + (p.yield[0] + p.yield[1]) / 2, 0) / ps.length) }; };
  const zi = D.zones.findIndex(z => z.id === hzone); const Z = D.zones[zi < 0 ? 1 : zi], zs = zstat(Z);
  return `
  <section class="hero2">
    <div class="hero-media">${(D.media.heroVideo ? `<video autoplay muted loop playsinline poster="${esc(D.media.heroImage)}"><source src="${esc(D.media.heroVideo)}" type="video/mp4"></video>` : D.media.heroImage ? `<img src="${esc(D.media.heroImage)}" alt="Modern residential towers at golden hour" fetchpriority="high">` : heroArt())}</div>
    <div class="hero-shade"></div>
    <svg class="dline" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 760 C 300 700, 420 540, 720 560 S 1180 420, 1640 180"/></svg>
    <div class="wrap hero2-in">
      <p class="kick">Rahzar Properties · Karachi</p>
      <h1 class="h-xl">Karachi property,<br>with clear direction.</h1>
      <p class="lead">Your property decision partner. We match you with reviewed projects in Clifton, DHA, the highway and central Karachi, at your budget, with every trade-off explained.</p>
      <div class="hero-cta"><a class="btn" href="#match">Which area is right for me? ${ic("arrow")}</a><button class="btn glass" data-popup="price-list">Get the price list</button></div>
    </div>
    <form class="qbar" id="finder" aria-label="Quick match">
      <div><label for="fPurpose">I'm buying</label><select id="fPurpose">${opts([["home", "A family home"], ["invest", "An investment"], ["overseas", "From overseas"]], a.purpose, "Purpose")}</select></div>
      <div><label for="fZone">Area</label><select id="fZone">${opts([["open", "Recommend one for me"], ...D.zones.map(z => [z.id, z.name])], (a.zones || [])[0], "Any area")}</select></div>
      <div><label for="fBudget">Budget</label><select id="fBudget">${opts([["0-1", "Below 1 crore"], ["1-2", "1 to 2 crore"], ["2-4", "2 to 4 crore"], ["4-8", "4 to 8 crore"], ["8-30", "Above 8 crore"]], a.budget, "Any budget")}</select></div>
      <div><label for="fType">Type</label><select id="fType">${opts([["apartment", "Apartment"], ["house", "House / villa"], ["any", "Either"]], a.type, "Any type")}</select></div>
      <button class="btn" type="submit">Match me ${ic("arrow")}</button>
    </form>
  </section>

  <section class="statbar"><div class="wrap stats">
    ${[[D.projects.length, "", "curated projects"], [D.builders.length, "", "leading developers"], [D.zones.length, "", "Karachi corridors"], [8, "-point", "Rahzar Review"], [2, " hr", "callback promise"]].map(([n, s, l]) => `<div><b><span class="count" data-to="${n}">${n}</span>${s}</b><span>${l}</span></div>`).join("")}
  </div></section>

  <section class="marq" aria-label="Developers featured on Rahzar"><p class="wrap small muted">Projects listed from Karachi's leading developers</p>
    <div class="marq-track">${[...D.builders, ...D.builders, ...D.builders].map(b => `<span class="wm"><i style="background:linear-gradient(135deg,hsl(${b.hue},55%,24%),hsl(${b.hue},45%,48%))">${esc(b.short[0])}</i>${esc(b.name)}</span>`).join("")}</div></section>

  <section class="band"><div class="wrap">
    <div class="sec-head"><div><p class="kick dark">Curated, not endless</p><h2 class="h-lg">This week's shortlist</h2></div><a class="btn ghost" href="#properties">All ${D.projects.length} projects ${ic("arrow")}</a></div>
    <div class="bento">${feat.map((p, i) => `<a class="bcell${i === 0 ? " big" : ""}" href="#project-${p.id}">${pic(p)}<span class="badge st-${p.status}">${STATUS[p.status]}</span><div class="bcap"><span class="small">${esc(builder(p.builder).name)} · ${esc(zone(p.zone).name)}</span><h3>${esc(p.name)}</h3><div class="bmeta"><b>${cr(p.priceFrom)}+</b><span>Yield ${p.yield[0]}–${p.yield[1]}%</span><span>${p.beds.join(", ")} bed</span></div></div></a>`).join("")}</div>
    <p class="note">${SAMPLE} <span class="small muted">Photos are representative until developer renders are added.</span></p>
  </div></section>

  <section class="band sigband"><div class="wrap">
    <div class="sec-head"><div><p class="kick dark">Rahzar Signature</p><h2 class="h-lg">Bungalows and sea-facing homes, ready now</h2><p class="lead">DHA Phase 8, Ocean Front, DHA and Clifton. Addresses stay private until you book a viewing.</p></div><a class="btn ghost" href="#signature">View the collection ${ic("arrow")}</a></div>
    <div class="siggrid">${D.signature.slice(0, 3).map(sigCard).join("")}</div>
    <p class="note"><span class="sample">Sample listings and photos for demonstration</span></p>
  </div></section>

  <section class="band alt"><div class="wrap">
    <div class="sec-head"><div><p class="kick dark">Live inventory</p><h2 class="h-lg">Selling now: units left and price since launch</h2></div>${SAMPLE}</div>
    <div class="livegrid">${D.projects.filter(p => trk(p) && p.status !== "ready").slice(0, 6).map(p => { const T = trk(p); return `<a class="lcard" href="#project-${p.id}"><div class="lc-top"><span class="live"><i></i>${T.avail} left</span><b class="up">+${T.gain.toFixed(0)}%</b></div><h3>${esc(p.name)}</h3><span class="small muted">Launched ${T.ly} at PKR ${T.lp.toLocaleString()}/ft² · now ${T.np.toLocaleString()}</span><div class="soldbar"><i style="width:${T.soldPct}%"></i></div><span class="small">${T.soldPct}% sold of ${T.units} units</span></a>`; }).join("")}</div>
  </div></section>

  <section class="band"><div class="wrap split">
    <div><p class="kick dark">Rahzar Invest</p><h2 class="h-lg">Have a budget? Get a property portfolio.</h2><p class="lead">Enter your budget, horizon, goal and risk appetite. Rahzar spreads it across corridors and projects, keeps cash in reserve, and shows the yield and growth you can expect.</p><div class="hero-cta"><a class="btn" href="#invest">Build my portfolio ${ic("arrow")}</a></div></div>
    <div class="panel">${(() => { const P = plan({ budget: 15, years: 5, goal: "balanced", risk: "medium" }), cols = ["#0B5D63", "#2E9C97", "#7FD8CF"]; const parts = [...P.picks.map((c, i) => [c.p.name, c.p.priceFrom, cols[i]]), ["Cash reserve", P.reserve, "#E0A33C"]]; return `<span class="small muted">Example: 15 crore, 5 years, balanced</span><div class="ivtop">${donut(parts)}<div class="ivleg">${parts.map(([l, v, c]) => `<div><i style="background:${c}"></i><span>${esc(l)}</span><b>${cr(v)}</b></div>`).join("")}</div></div>`; })()}</div>
  </div></section>

  <section class="band deep areas"><div class="wrap">
    <div class="sec-head"><div><p class="kick">Find your side of the city</p><h2 class="h-lg" style="color:#fff">Clifton, DHA, highway or the city centre?</h2></div></div>
    <div class="ztabs" role="tablist">${D.zones.map(z => `<button role="tab" data-hz="${z.id}" class="${z.id === Z.id ? "on" : ""}" aria-selected="${z.id === Z.id}">${esc(z.name)}</button>`).join("")}</div>
    <div class="zshow">
      <div class="zphoto">${photo(Z.image, Z.name + " in Karachi")}</div>
      <div class="zinfo">
        <h3>${esc(Z.name)}</h3><p class="muted">${esc(Z.areas)}</p><p>${esc(Z.note)}</p>
        <div class="kv"><div><span>Entry price from</span><b>${cr(zs.from)}</b></div><div><span>Avg est. yield</span><b>${zs.y.toFixed(1)}%</b></div><div><span>Projects listed</span><b>${zs.ps.length}</b></div></div>
        <div class="zlist">${zs.ps.map(p => `<a href="#project-${p.id}">${esc(p.name)}<span>${cr(p.priceFrom)}+ ${ic("arrow")}</span></a>`).join("")}</div>
        <a class="btn light" href="#properties" data-zone="${Z.id}">See ${esc(Z.name)} projects ${ic("arrow")}</a>
      </div>
    </div>
  </div></section>

  <section class="band"><div class="wrap split">
    <div><p class="kick dark">Rahzar Match</p><h2 class="h-lg">Not sure where to buy? The quiz works it out.</h2>
      <p class="lead">Seven questions on purpose, budget, area, type, bedrooms, timing and priorities. Rahzar scores every corridor and every project for you, then shows the best area and your top three matches with the reasons and trade-offs.</p>
      <div class="hero-cta"><a class="btn" href="#match">Start the 2-minute quiz ${ic("arrow")}</a></div></div>
    <div class="qdemo panel"><span class="small muted">Example result</span><h3>Best area for you: DHA side</h3><div class="bars">${[["DHA side", 92], ["Clifton side", 78], ["Central city", 61], ["Highway side", 44]].map(([l, v]) => `<div class="bar"><span>${l}</span><i><em data-w="${v}" style="width:${v}%"></em></i><b>${v}%</b></div>`).join("")}</div><p class="small muted" style="margin:12px 0 0">For an investor with a 4 to 8 crore budget who wants rental income and a sea view.</p></div>
  </div></section>

  <section class="band alt"><div class="wrap">
    <div class="sec-head"><div><p class="kick dark">Market pulse</p><h2 class="h-lg">Estimated rental yield by project</h2><p class="lead">Gross yield ranges across our shortlist, drawn live from the inventory. Higher isn't always better: check possession dates and risk too.</p></div>${SAMPLE}</div>
    <div class="pulse">${D.projects.slice().sort((x, y) => y.yield[1] - x.yield[1]).map(p => `<a class="prow" href="#project-${p.id}"><span class="pn">${esc(p.name)}<small>${esc(zone(p.zone).name)}</small></span><span class="pr"><i style="left:${p.yield[0] / 9 * 100}%;width:${(p.yield[1] - p.yield[0]) / 9 * 100}%"></i></span><b>${p.yield[0]}–${p.yield[1]}%</b></a>`).join("")}
      <div class="paxis"><span></span><span>0%</span><span>3%</span><span>6%</span><span>9%</span><span></span></div></div>
  </div></section>

  <section class="band"><div class="wrap"><div class="sec-head"><div><p class="kick dark">Inside the homes</p><h2 class="h-lg">The way you'll live</h2></div><div class="gnav"><button class="icon-btn" data-gal="-1" aria-label="Previous photos">${ic("arrow")}</button><button class="icon-btn" data-gal="1" aria-label="Next photos">${ic("arrow")}</button></div></div></div>
    <div class="gallery" id="gal" tabindex="0" aria-label="Photo gallery">${D.gallery.map(g => `<figure>${photo(g.src, g.cap)}<figcaption>${esc(g.cap)}</figcaption></figure>`).join("")}</div>
    <p class="wrap small muted" style="margin-top:12px">Representative photos.</p></section>

  <section class="band alt"><div class="wrap">
    <div class="sec-head"><div><p class="kick dark">Why Rahzar</p><h2 class="h-lg">Four promises, each a real service</h2></div></div>
    <div class="pillars">${[["shield", "Rahzar Review", "An 8-point document and site check on every project, with dates, sources and open items shown publicly."], ["compass", "Rahzar Match", "Recommendations from your purpose, budget, area and timing. If nothing fits, we say so."], ["gift", "Rahzar Advantage", "Builder-approved discounts, payment flexibility and priority inventory, only where formally agreed."], ["care", "Rahzar Care", "One dedicated contact from first call to possession: documents, reminders and progress updates."]].map(([i, h, p]) => `<div class="pillar"><div class="ic">${ic3(i)}</div><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>
  </div></section>

  <section class="band deep"><div class="wrap">
    <div class="venture"><div><p class="kick">A venture of</p><img class="mvlogo" src="${esc(C.venture.logo)}" alt="MADVERT LABS"><p class="lead" style="margin-top:16px">${esc(C.venture.line)}</p>
      <ul class="why">${["Commission disclosed to every buyer", "Payments only to verified developer accounts", "Same comparison criteria for every project", "Complaints logged, resolved and reviewed"].map(x => `<li>${x}</li>`).join("")}</ul></div>
      <div><h2 class="h-lg" style="color:#fff">Karachi's most transparent way to buy property.</h2><p class="lead">Six things you get with Rahzar that a listing portal won't give you.</p></div></div>
    <div class="usps">${C.usps.map(([i, h, p]) => `<div class="usp"><div class="ic">${ic3(i)}</div><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>
  </div></section>

  <section class="band"><div class="wrap split">
    <div class="ophoto">${photo("assets/img/int-1.jpg", "Sea-view apartment interior")}</div>
    <div><p class="kick dark">Overseas Pakistanis</p><h2 class="h-lg">Buy in Karachi without flying home</h2><p class="lead">Live video tours of the actual unit, document and POA guidance, payments straight to the verified developer account, and monthly progress updates until you get the keys.</p>
      <div class="hero-cta"><a class="btn" href="#overseas">The overseas journey ${ic("arrow")}</a><button class="btn ghost" data-popup="overseas">Book a call in my time zone</button></div></div>
  </div></section>

  <section class="band alt"><div class="wrap split" style="align-items:start">
    <div><p class="kick dark">Questions</p><h2 class="h-lg">Straight answers</h2><p class="lead">How Rahzar works, how we earn, and what we will never promise.</p></div>
    <div class="faq">${D.faq.map(([q, an]) => `<details><summary>${esc(q)}${ic("plus", 2)}</summary><p>${esc(an)}</p></details>`).join("")}</div>
  </div></section>

  <section class="band"><div class="wrap"><div class="signup">
    <div><h2 class="h-lg" style="color:#fff">New launches and price lists, first.</h2><p>Join the Rahzar list for early access to new Karachi projects, launch prices and payment plans. One message a week at most.</p></div>
    <form id="signup" class="sform"><div><label for="s-name">Name</label><input id="s-name" autocomplete="name" required></div><div><label for="s-contact">WhatsApp or email</label><input id="s-contact" required></div>
      <div><label for="s-zone">Interested in</label><select id="s-zone">${opts(D.zones.map(z => [z.id, z.name]), "", "All Karachi")}</select></div><button class="btn light" type="submit">Join the list ${ic("arrow")}</button><div id="sdone" class="sdone"></div></form>
  </div></div></section>`;
};

function zoneIcon(id) {
  const c = "var(--aqua)";
  const m = { clifton: `<path d="M10 120h130M20 120V60h22v60M50 120V40h26v80M84 120V70h20v50" stroke="${c}" stroke-width="3" fill="none"/><path d="M0 130q20-8 40 0t40 0 40 0 40 0" stroke="${c}" stroke-width="3" fill="none" opacity=".6"/>`,
    dha: `<path d="M30 120V30h30v90M70 120V50h30v70M20 120h100" stroke="${c}" stroke-width="3" fill="none"/><path d="M0 132q20-8 40 0t40 0 40 0 40 0" stroke="${c}" stroke-width="3" fill="none" opacity=".6"/>`,
    highway: `<path d="M20 120l50-60 50 60M40 120V95h60v25M10 130h130" stroke="${c}" stroke-width="3" fill="none"/><path d="M60 140l20-30M90 140l-10-30" stroke="${c}" stroke-width="2" opacity=".5"/>`,
    city: `<path d="M10 120V80h20v40M36 120V50h24v70M66 120V64h20v56M92 120V40h26v80M6 120h120" stroke="${c}" stroke-width="3" fill="none"/>` };
  return `<svg viewBox="0 0 150 150" aria-hidden="true" style="opacity:.35">${m[id] || ""}</svg>`;
}
function reviewList(p) {
  return `<div class="checks">${D.reviewItems.map(it => { const st = p.review[it.key]; return `<div class="check"><span class="dot ${st}">${st === "done" ? ic("check", 2.4) : st === "progress" ? ic("clock", 2) : ic("dots", 3)}</span><div><b>${it.label}</b><small>${it.detail}</small></div><em>${st === "done" ? "Checked" : st === "progress" ? "In progress" : "Not started"}</em></div>`; }).join("")}</div>`;
}
function bcard(b) {
  const ps = D.projects.filter(p => p.builder === b.id), lo = Math.min(...ps.map(p => p.priceFrom)), hi = Math.max(...ps.map(p => p.priceTo));
  return `<a class="card bcard" href="#builder-${b.id}"><div style="display:flex;gap:14px;align-items:center"><span class="bmark" style="background:linear-gradient(135deg,hsl(${b.hue},55%,22%),hsl(${b.hue},45%,45%))">${esc(b.short[0])}</span><div><h3 style="margin:0">${esc(b.name)}</h3><span class="muted small">${esc(b.focus)}</span></div></div>
  <p class="muted" style="margin:0;font-size:15px">${esc(b.about)}</p>
  <div class="pfoot"><span class="yield"><b>${ps.length}</b> project${ps.length === 1 ? "" : "s"} listed</span><span class="small muted">${cr(lo)} to ${cr(hi)}</span></div></a>`;
}

/* Properties */
function filtered() {
  const f = S.filters, q = f.q.trim().toLowerCase();
  let list = D.projects.filter(p => (!q || [p.name, p.location, builder(p.builder).name, ...p.tags].join(" ").toLowerCase().includes(q))
    && (!f.zone || p.zone === f.zone) && (!f.builder || p.builder === f.builder) && (!f.type || p.type === f.type)
    && (!f.max || p.priceFrom <= +f.max) && (!f.status || p.status === f.status));
  const so = { low: (a, b) => a.priceFrom - b.priceFrom, high: (a, b) => b.priceTo - a.priceTo, yield: (a, b) => b.yield[1] - a.yield[1], review: (a, b) => revPct(b) - revPct(a) }[f.sort];
  return so ? list.sort(so) : list;
}
V.properties = () => {
  const f = S.filters;
  return `<section class="band"><div class="wrap">
    <div class="sec-head"><div><h1 style="font-size:clamp(32px,4vw,46px)">Karachi projects</h1><p class="lead">Curated inventory across Clifton, DHA, the highway and central Karachi. Filter by what matters to you.</p></div>${SAMPLE}</div>
    <div class="filters">
      <div class="f-q"><label for="q">Search</label><input id="q" type="search" placeholder="Project, builder or area" value="${esc(f.q)}"></div>
      <div><label for="fz">Area</label><select id="fz">${opts(D.zones.map(z => [z.id, z.name]), f.zone, "All Karachi")}</select></div>
      <div><label for="fb">Builder</label><select id="fb">${opts(D.builders.map(b => [b.id, b.name]), f.builder, "All builders")}</select></div>
      <div><label for="ft">Type</label><select id="ft">${opts([["apartment", "Apartment"], ["house", "House / villa"]], f.type, "Any type")}</select></div>
      <div><label for="fm">Starting price</label><select id="fm">${opts(BUDGETS, f.max, "Any budget")}</select></div>
    </div>
    <div class="f-meta"><div class="seg" role="group" aria-label="Status">${[["", "All"], ["ready", "Ready"], ["near", "Near completion"], ["construction", "Under construction"]].map(([v, t]) => `<button data-st="${v}" class="${f.status === v ? "on" : ""}">${t}</button>`).join("")}</div>
      <div style="display:flex;gap:10px;align-items:center"><label for="fs" style="margin:0">Sort</label><select id="fs" style="width:auto">${[["rec", "Recommended"], ["low", "Price: low to high"], ["high", "Price: high to low"], ["yield", "Highest yield"], ["review", "Most reviewed"]].map(([v, t]) => `<option value="${v}"${f.sort === v ? " selected" : ""}>${t}</option>`).join("")}</select></div></div>
    <p class="muted" id="pcount"></p>
    <div class="grid" id="plist"></div>
  </div></section>${cta()}`;
};
function drawList() {
  const l = filtered(), el = $("#plist"); if (!el) return;
  $("#pcount").textContent = `${l.length} of ${D.projects.length} projects`;
  el.innerHTML = l.length ? l.map(card).join("") : `<div class="empty" style="grid-column:1/-1"><h3>No projects match these filters</h3><p>Try a wider budget or another area, or let an advisor search for you.</p><button class="btn ghost" id="clearF">Clear filters</button></div>`;
}

/* Project detail */
let ptab = "overview";
V.project = id => {
  const p = proj(id); if (!p) return V.notfound();
  const b = builder(p.builder), z = zone(p.zone), inC = S.cmp.includes(p.id), fav = S.fav.includes(p.id);
  const similar = D.projects.filter(x => x.id !== p.id && (x.zone === p.zone || Math.abs(x.priceFrom - p.priceFrom) < 1.5)).slice(0, 3);
  return `<section class="pd-hero">${pic(p)}<div class="over"><div class="wrap">
    <div class="crumbs"><a href="#properties">Properties</a> / <a href="#builder-${b.id}">${esc(b.name)}</a></div>
    <h1>${esc(p.name)}</h1><span class="loc">${ic("pin")}${esc(p.location)} · ${esc(z.name)}</span></div></div></section>
  <section class="band" style="padding-top:32px"><div class="wrap pd">
    <div>
      <div class="kv">
        <div><span>Price range (PKR)</span><b>${+p.priceFrom.toFixed(2)}–${p.priceTo} Cr</b></div>
        <div><span>Status</span><b>${STATUS[p.status]}</b></div>
        <div><span>Possession</span><b>${p.possession}</b></div>
        <div><span>Bedrooms</span><b>${p.beds.join(", ")}</b></div>
        <div><span>Sizes</span><b>${p.sizeFrom.toLocaleString()}–${p.sizeTo.toLocaleString()} ft²</b></div>
        <div><span>Est. gross yield</span><b>${p.yield[0]}–${p.yield[1]}%</b></div>
      </div>
      <div class="tabs" role="tablist">${[["overview", "Overview"], ["units", "Units & prices"], ["review", `Rahzar Review · ${revPct(p)}%`], ["payment", "Payment & returns"], ["location", "Location"]].map(([k, t]) => `<button role="tab" data-tab="${k}" aria-selected="${ptab === k}" class="${ptab === k ? "on" : ""}">${t}</button>`).join("")}</div>
      <div id="tabBody">${ptabBody(p)}</div>
      <p style="margin-top:24px">${SAMPLE}</p>
    </div>
    <aside class="side">
      <div class="panel">
        <span class="muted small">Starting from</span><div class="big">${cr(p.priceFrom)}</div>
        <p class="muted small" style="margin:6px 0 16px">${p.down}% down payment, then ${p.months} monthly installments</p>
        <div style="display:grid;gap:10px">
          <a class="btn" href="#consult" data-for="${p.id}">Book a site visit ${ic("arrow")}</a>
          <button class="btn ghost" data-popup="price-list" data-pid="${p.id}">Get the price list</button>
          <a class="btn ghost" href="${wa(`Assalam o Alaikum, I'm interested in ${p.name} (${p.location}). Please share details.`)}" target="_blank" rel="noopener">${ic("chat")} Ask on WhatsApp</a>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <button class="btn ghost sm${inC ? " on" : ""}" data-cmp="${p.id}">${ic(inC ? "check" : "plus")} ${inC ? "Comparing" : "Compare"}</button>
            <button class="btn ghost sm${fav ? " on" : ""}" data-fav="${p.id}">${ic("heart")} ${fav ? "Saved" : "Save"}</button>
          </div>
        </div>
      </div>
      <div class="panel"><h3 style="font-size:17px">Rahzar's honest take</h3><ul class="why">${p.highlights.map(h => `<li>${esc(h)}</li>`).join("")}${p.tradeoffs.map(h => `<li class="minus">${esc(h)}</li>`).join("")}</ul></div>
    </aside>
  </div></section>
  ${similar.length ? `<section class="band alt"><div class="wrap"><div class="sec-head"><h2>You might also consider</h2></div><div class="grid">${similar.map(card).join("")}</div></div></section>` : ""}`;
};
function ptabBody(p) {
  const z = zone(p.zone);
  if (ptab === "units") return trackerPanel(p);
  if (ptab === "review") return `<p class="lead" style="font-size:16px">What we have checked for this project and what is still open. Always get your own legal review before payment.</p>${reviewList(p)}`;
  if (ptab === "payment") {
    const price = p.priceFrom * 1e7, down = price * p.down / 100, inst = (price - down) / p.months, rent = price * ((p.yield[0] + p.yield[1]) / 2) / 100 / 12;
    return `<div class="kv"><div><span>Down payment (${p.down}%)</span><b>${pkr(down)}</b></div><div><span>Monthly installment</span><b>${pkr(inst)}</b></div><div><span>Est. monthly rent</span><b>${pkr(rent)}</b></div></div>
    <h3>Illustrative 10-year scenario on the entry unit</h3>
    <div class="ychart" data-p="${p.id}"><svg class="yc" role="img" aria-label="Value plus rent over ten years under three scenarios"></svg></div>
    <p class="muted small">Value plus cumulative rent, assuming yearly price growth of 4%, 7% or 10% and the yields below. A scenario to compare projects, not a forecast.</p>
    <h3>Yield scenarios on the entry unit</h3><div class="bars">${[["Cautious", p.yield[0] - 1], ["Expected", (p.yield[0] + p.yield[1]) / 2], ["Strong", p.yield[1]]].map(([l, y]) => `<div class="bar"><span>${l}</span><i><em style="width:${y / 9 * 100}%"></em></i><b>${y.toFixed(1)}%</b></div>`).join("")}</div>
    <p class="muted small" style="margin-top:14px">Gross yield before maintenance, vacancy and tax. These are scenarios, not guaranteed returns.</p>
    <a class="btn ghost" href="#planner" data-plan="${p.id}">Plan this in the budget planner ${ic("arrow")}</a>`;
  }
  if (ptab === "location") return `<h3>${esc(z.name)}</h3><p class="muted">${esc(z.areas)}</p><p>${esc(z.note)}</p><p class="muted small">Ask your advisor for commute times to your office or school, and a visit at the time of day you'd normally travel.</p>`;
  return `<h3>About this project</h3><p>${esc(p.name)} by ${esc(builder(p.builder).name)} offers ${p.beds.join(", ")}-bedroom ${p.type === "house" ? "homes" : "apartments"} in ${esc(p.location)}, from ${p.sizeFrom.toLocaleString()} to ${p.sizeTo.toLocaleString()} sq ft.</p>
    <div class="pgal">${[pic(p), ...D.gallery.slice(0, 4).map(g => photo(g.src, g.cap))].map((h, i) => `<div class="${i === 0 ? "g0" : ""}">${h}</div>`).join("")}</div>
    <p class="small muted">Representative photos until the developer's official renders are added.</p>
    ${D.trackRecord[p.builder] ? `<h3 style="margin-top:24px">${esc(builder(p.builder).short)}'s track record</h3><p class="small muted">What buyers of earlier projects paid, and what the same space is worth today. Sample data.</p>${trackRecord(p.builder)}` : ""}
    <h3 style="margin-top:24px">Amenities</h3><ul class="amen">${p.amenities.map(a => `<li>${ic("check", 2.2)}${esc(a)}</li>`).join("")}</ul>`;
}

/* Match quiz */
const Q = [
  { k: "purpose", t: "What are you buying for?", o: [["home", "A home for my family", "Comfort, schools, safety"], ["invest", "Investment", "Rental income and resale"], ["overseas", "Buying from overseas", "Remote, guided process"]] },
  { k: "zones", multi: 1, t: "Which side of Karachi?", s: "Pick one or more.", o: [["open", "Open to suggestions", "Show me the best fit"], ...D.zones.map(z => [z.id, z.name, z.areas])] },
  { k: "budget", t: "What's your total budget?", o: [["0-1", "Below 1 crore", ""], ["1-2", "1 to 2 crore", ""], ["2-4", "2 to 4 crore", ""], ["4-8", "4 to 8 crore", ""], ["8-30", "Above 8 crore", ""]] },
  { k: "type", t: "What type of property?", o: [["apartment", "Apartment", "Towers and residencies"], ["house", "House / villa", "Own entrance and garden"], ["any", "Either", "Whatever fits best"]] },
  { k: "beds", t: "How many bedrooms?", o: [["2", "1 to 2", "Couples, small families"], ["3", "3", "Growing family"], ["4", "4 or more", "Large family"]] },
  { k: "timing", t: "When do you need possession?", o: [["now", "Ready now", "Move in or rent out right away"], ["soon", "Within 2 years", "Near completion is fine"], ["flex", "Flexible", "Happy with a longer plan"]] },
  { k: "prio", multi: 1, t: "What matters most?", s: "Pick up to three.", o: [["sea", "Sea view", ""], ["lowdown", "Low down payment", ""], ["rental", "Rental income", ""], ["schools", "Family and schools", ""], ["ready", "No construction risk", ""], ["gated", "Gated security", ""]] }
];
function scoreP(p, a) {
  let s = 0, why = [], minus = [];
  if (a.budget) { const [lo, hi] = a.budget.split("-").map(Number);
    if (p.priceFrom > hi * 1.15) return null;
    if (p.priceFrom <= hi) { s += 30; why.push(`Entry price ${cr(p.priceFrom)} is within your budget`); } else { s += 10; minus.push(`Entry price is slightly above your budget`); }
    if (hi <= 8 && p.priceFrom < lo * .5) { s -= 8; minus.push("Well below your budget, so you may get more elsewhere"); } }
  const zs = a.zones || [];
  if (!zs.length || zs.includes("open")) s += 14; else if (zs.includes(p.zone)) { s += 20; why.push(`In your preferred area: ${zone(p.zone).name}`); } else { s -= 12; minus.push(`Outside your chosen area (${zone(p.zone).name})`); }
  if (a.type && a.type !== "any") { if (p.type !== a.type) return null; s += 8; }
  if (a.purpose) { const f = p.fit[a.purpose]; s += f * 2.4; if (f >= 8) why.push({ home: "Strong fit for family living", invest: "Strong investment profile", overseas: "Well suited to overseas buyers" }[a.purpose]); }
  if (a.beds) { const want = +a.beds; if (p.beds.some(b => want === 4 ? b >= 4 : want === 2 ? b <= 2 : b === want)) { s += 8; } else { s -= 6; minus.push("Doesn't offer your preferred bedroom count"); } }
  if (a.timing === "now") { if (p.status === "ready") { s += 12; why.push("Ready to move in"); } else { s -= 10; minus.push(`Possession expected ${p.possession}`); } }
  else if (a.timing === "soon") { if (p.status !== "construction") s += 8; else { s -= 4; minus.push(`Possession expected ${p.possession}`); } }
  else if (a.timing === "flex") s += p.months >= 36 ? 8 : 4;
  for (const k of a.prio || []) {
    const ok = { sea: p.tags.includes("Sea view"), lowdown: p.down <= 20, rental: p.yield[1] >= 7, schools: p.fit.family >= 8, ready: p.status === "ready", gated: p.tags.some(t => /Gated|Township/.test(t)) || p.type === "house" }[k];
    const lbl = { sea: "Sea-facing options", lowdown: `Only ${p.down}% down payment`, rental: `Up to ${p.yield[1]}% estimated yield`, schools: "Family-friendly with schools nearby", ready: "Completed, no construction risk", gated: "Gated, secure community" }[k];
    if (ok) { s += 6; why.push(lbl); }
  }
  const verify = D.reviewItems.filter(it => p.review[it.key] !== "done").map(it => it.label);
  return { p, pct: Math.max(5, Math.min(98, Math.round(s))), why: [...new Set(why)].slice(0, 4), minus: [...minus, ...p.tradeoffs].slice(0, 2), verify };
}
function zoneRank(a) {
  return D.zones.map(z => {
    const ps = D.projects.filter(p => p.zone === z.id).map(p => scoreP(p, { ...a, zones: [z.id] })).filter(Boolean);
    const best = ps.length ? Math.max(...ps.map(m => m.pct)) : 0, avg = ps.length ? ps.reduce((t, m) => t + m.pct, 0) / ps.length : 0;
    let pct = Math.round(best * .7 + avg * .3); if ((a.zones || []).includes(z.id)) pct = Math.min(99, pct + 6);
    const top = ps.sort((x, y) => y.pct - x.pct)[0];
    return { z, pct: Math.max(4, pct), why: top ? `${z.name} has ${ps.length} project${ps.length > 1 ? "s" : ""} that fit, led by ${top.p.name}. ${z.note}` : `Nothing in ${z.name} fits these answers yet.` };
  }).sort((x, y) => y.pct - x.pct);
}
const matches = a => D.projects.map(p => scoreP(p, a)).filter(Boolean).sort((x, y) => y.pct - x.pct).slice(0, 3);
V.match = () => `<section class="band"><div class="wrap">
  <div class="sec-head"><div><h1 style="font-size:clamp(32px,4vw,46px)">Find my property</h1><p class="lead">Answer seven quick questions. Your top three matches update as you go, each with the reasons, the trade-offs and what still needs checking.</p></div></div>
  <div class="quiz"><div class="qbox" id="qbox"></div><div id="qres"></div></div></div></section>`;
function drawQuiz() {
  const box = $("#qbox"); if (!box) return;
  const st = Math.min(S.quiz.step, Q.length), a = S.quiz.a;
  const prog = `<div class="qprog">${Q.map((_, i) => `<i class="${i < st || i === st ? "on" : ""}"></i>`).join("")}</div>`;
  if (st >= Q.length) box.innerHTML = `${prog}<h2>Your preferences are saved</h2><p class="muted">We'll remember these on this device next time you visit. Change any answer below, or book a call and an advisor will refine the shortlist with you.</p>
    <div class="chips" style="margin:16px 0 24px">${Q.map((q, i) => { const v = a[q.k]; const txt = [].concat(v || []).map(x => (q.o.find(o => o[0] === x) || [])[1]).filter(Boolean).join(", "); return txt ? `<button class="chip" style="border:0;cursor:pointer;min-height:36px" data-go="${i}">${esc(txt)}</button>` : ""; }).join("")}</div>
    <div class="qnav"><button class="btn ghost" id="qReset">Start over</button><a class="btn" href="#consult">Book a free consultation ${ic("arrow")}</a></div>`;
  else { const q = Q[st], v = a[q.k];
    box.innerHTML = `${prog}<div class="qstep">Question ${st + 1} of ${Q.length}</div><h2 style="font-size:clamp(24px,2.6vw,32px)">${q.t}</h2>${q.s ? `<p class="muted" style="margin:0">${q.s}</p>` : ""}
    <div class="opts">${q.o.map(([val, t, sub]) => { const on = q.multi ? (v || []).includes(val) : v === val; return `<button class="opt${on ? " on" : ""}" data-q="${q.k}" data-v="${val}" aria-pressed="${on}"><span class="ck">${on ? ic("check", 3) : ""}</span><span><b>${esc(t)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</span></button>`; }).join("")}</div>
    <div class="qnav"><button class="btn ghost" id="qBack" ${st ? "" : "disabled style=\"opacity:.4\""}>Back</button><button class="btn" id="qNext">${st === Q.length - 1 ? "See my matches" : q.multi ? "Next" : "Skip"} ${ic("arrow")}</button></div>`; }
  const res = matches(a), answered = Object.keys(a).length, zr = zoneRank(a);
  $("#qres").innerHTML = `${answered ? `<div class="panel zrec"><span class="small muted">Calculated from your answers</span><h3 style="margin:2px 0 12px">Best area for you: ${esc(zr[0].z.name)}</h3><div class="bars">${zr.map(r => `<div class="bar"><span>${esc(r.z.name)}</span><i><em style="width:${r.pct}%"></em></i><b>${r.pct}%</b></div>`).join("")}</div><p class="small muted" style="margin:12px 0 0">${esc(zr[0].why)}</p></div>` : ""}<div class="sec-head" style="margin-bottom:14px"><h3 style="margin:0">${answered ? "Your top matches" : "Popular right now"}</h3><span class="muted small">${answered} of ${Q.length} answered</span></div>
  ${res.length ? res.map(m => `<a class="result" href="#project-${m.p.id}"><div class="pimg">${pic(m.p)}</div><div><span class="muted small">${esc(builder(m.p.builder).name)} · ${esc(zone(m.p.zone).name)}</span><h3 style="margin:2px 0">${esc(m.p.name)}</h3>
    <div class="score"><i><em style="width:${m.pct}%"></em></i><b>${m.pct}% match</b></div>
    <ul class="why">${m.why.map(w => `<li>${esc(w)}</li>`).join("")}${m.minus.map(w => `<li class="minus">${esc(w)}</li>`).join("")}${m.verify.length ? `<li class="check">Still to verify: ${esc(m.verify.slice(0, 3).join(", "))}${m.verify.length > 3 ? "…" : ""}</li>` : ""}</ul></div></a>`).join("")
  : `<div class="empty"><h3>No suitable match in our current inventory</h3><p>We'd rather tell you that than push something that doesn't fit. Widen your budget or area, or ask an advisor to search off-list for you.</p><a class="btn" href="#consult">Ask an advisor</a></div>`}
  <p>${SAMPLE}</p>`;
}

/* Compare */
V.compare = () => {
  const ps = S.cmp.map(proj).filter(Boolean);
  const picker = `<div class="panel"><label for="addC">Add a project to compare (up to 3)</label><div style="display:flex;gap:10px;flex-wrap:wrap"><select id="addC" style="flex:1;min-width:200px">${opts(D.projects.filter(p => !S.cmp.includes(p.id)).map(p => [p.id, `${p.name} · ${cr(p.priceFrom)}`]), "", "Choose a project")}</select></div></div>`;
  if (!ps.length) return `<section class="band"><div class="wrap"><h1 style="font-size:clamp(32px,4vw,46px)">Compare projects</h1><p class="lead">Put up to three projects side by side: price, size, payment plan, yield and how far each review has got.</p>${picker}
    <div class="empty" style="margin-top:20px"><h3>Nothing to compare yet</h3><p>Tap Compare on any project, or pick one above.</p><button class="btn" id="cmpDemo">Try a sample comparison</button></div></div></section>`;
  const metric = (title, f, fmt, max, lowBest) => { const vals = ps.map(f), best = lowBest ? Math.min(...vals) : Math.max(...vals);
    return `<div class="cmp-metric"><h3>${title}</h3><div class="bars">${ps.map((p, i) => `<div class="bar"><span>${esc(p.name.split(",")[0])}</span><i><em style="width:${Math.max(4, vals[i] / (max || Math.max(...vals)) * 100)}%"></em></i><b style="${vals[i] === best && ps.length > 1 ? "color:var(--brand)" : ""}">${fmt(vals[i])}</b></div>`).join("")}</div></div>`; };
  return `<section class="band"><div class="wrap cmp">
    <div class="sec-head" style="margin:0"><div><h1 style="font-size:clamp(32px,4vw,46px)">Compare projects</h1><p class="lead">Best value in each row is highlighted.</p></div>${SAMPLE}</div>
    <div class="cmp-cols" style="--n:${ps.length}">${ps.map(p => `<div class="card"><div class="pimg">${pic(p)}<button class="heart" data-cmp="${p.id}" aria-label="Remove from comparison">${ic("x", 2.4)}</button></div><div class="pbody"><span class="muted small">${esc(builder(p.builder).name)}</span><h3><a href="#project-${p.id}" style="text-decoration:none">${esc(p.name)}</a></h3><span class="loc">${ic("pin")}${esc(p.location)}</span><div class="facts"><span>${STATUS[p.status]}</span><span>${p.beds.join(", ")} bed</span></div></div></div>`).join("")}</div>
    ${ps.length < 3 ? picker : ""}
    <div class="row">
      ${metric("Entry price", p => p.priceFrom, v => cr(v), 0, true)}
      ${metric("Smallest unit size", p => p.sizeFrom, v => v.toLocaleString() + " ft²")}
      ${metric("Estimated yield (high case)", p => p.yield[1], v => v + "%", 9)}
      ${metric("Down payment", p => p.down, v => v + "%", 50, true)}
      ${metric("Installment period", p => p.months, v => v + " mo", 48)}
      ${metric("Rahzar Review progress", revPct, v => v + "%", 100)}
      ${metric("Possession year", p => p.possession, v => v, 0, true)}
    </div></div></section>`;
};

/* Builders */
V.builders = () => `<section class="band"><div class="wrap"><div class="sec-head"><div><h1 style="font-size:clamp(32px,4vw,46px)">Builders and developers</h1><p class="lead">Track records, current projects and what we have checked. Every project is reviewed individually.</p></div></div><div class="grid">${D.builders.map(bcard).join("")}</div></div></section>${cta()}`;
V.builder = id => { const b = builder(id); if (!b.id) return V.notfound(); const ps = D.projects.filter(p => p.builder === id);
  return `<section class="band deep"><div class="wrap"><div class="crumbs"><a href="#builders">Builders</a></div><div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap"><span class="bmark" style="width:76px;height:76px;font-size:30px;background:linear-gradient(135deg,hsl(${b.hue},55%,30%),hsl(${b.hue},45%,55%))">${esc(b.short[0])}</span><div><h1 style="color:#fff;margin:0">${esc(b.name)}</h1><p class="lead" style="margin:4px 0 0">${esc(b.focus)}</p></div></div>
    <p class="lead" style="margin-top:20px">${esc(b.about)}</p>
    <div class="kv" style="max-width:720px;margin-top:24px"><div><span>Projects listed</span><b>${ps.length}</b></div><div><span>Price range</span><b>${cr(Math.min(...ps.map(p => p.priceFrom)))}+</b></div><div><span>Delivery record</span><b>Being documented</b></div></div></div></section>
  ${D.trackRecord[id] ? `<section class="band alt"><div class="wrap"><div class="sec-head"><div><h2>Track record</h2><p class="lead">Earlier projects: launch price against today's price per square foot.</p></div>${SAMPLE}</div>${trackRecord(id)}</div></section>` : ""}
  <section class="band"><div class="wrap"><div class="sec-head"><h2>Projects by ${esc(b.short)}</h2>${SAMPLE}</div><div class="grid">${ps.map(card).join("")}</div></div></section>`; };

/* Budget planner */
V.planner = () => `<section class="band"><div class="wrap">
  <div class="sec-head"><div><h1 style="font-size:clamp(32px,4vw,46px)">Budget planner</h1><p class="lead">See the real cost of a property: down payment, monthly installments, charges, and whether the installment fits your income.</p></div></div>
  <div class="planner">
    <div class="qbox">
      ${[["price", "Property price", .5, 20, .1, v => cr(+v)], ["down", "Down payment", 10, 60, 5, v => v + "%"], ["months", "Installment period", 6, 60, 6, v => v + " months"], ["income", "Household monthly income", 100000, 3000000, 25000, v => pkr(+v)], ["charges", "Transfer, registration and other charges", 0, 8, .5, v => v + "%"]]
        .map(([k, l, mn, mx, st, f]) => `<div class="field"><div class="rng"><label for="pl-${k}">${l}</label><output id="o-${k}">${f(S.planner[k])}</output></div><input type="range" id="pl-${k}" data-pl="${k}" min="${mn}" max="${mx}" step="${st}" value="${S.planner[k]}"></div>`).join("")}
      <p class="muted small" style="margin:0">Charges vary by project and authority. Ask your advisor for the exact schedule.</p>
    </div>
    <div id="plOut"></div>
  </div></div></section>`;
function drawPlanner() {
  const o = $("#plOut"); if (!o) return;
  const P = S.planner, price = P.price * 1e7, down = price * P.down / 100, inst = (price - down) / P.months, chg = price * P.charges / 100, ratio = inst / P.income * 100;
  const band = ratio <= 33 ? ["Comfortable", "The installment is within a third of your income."] : ratio <= 50 ? ["Stretch", "Doable, but keep an emergency fund for at least six months of installments."] : ["High risk", "The installment takes over half your income. Consider a longer plan, a bigger down payment or a lower budget."];
  const fit = D.projects.filter(p => p.priceFrom <= P.price).sort((a, b) => b.priceFrom - a.priceFrom).slice(0, 3);
  o.innerHTML = `<div class="panel"><div class="kv" style="margin-bottom:14px"><div><span>Down payment</span><b>${pkr(down)}</b></div><div><span>Monthly installment</span><b>${pkr(inst)}</b></div><div><span>Charges</span><b>${pkr(chg)}</b></div><div><span>Cash needed upfront</span><b>${pkr(down + chg)}</b></div></div>
    <h3 style="font-size:17px">Affordability: <span style="color:${ratio <= 33 ? "var(--brand)" : "var(--warn)"}">${band[0]}</span></h3>
    <div class="meter"><i style="left:calc(${Math.min(ratio, 100)}% - 2px)"></i></div><div class="small muted" style="display:flex;justify-content:space-between"><span>0%</span><span>33%</span><span>50%</span><span>100% of income</span></div>
    <p style="margin-top:12px">Installment is <b>${ratio.toFixed(0)}%</b> of monthly income. ${band[1]}</p></div>
    <div class="panel" style="margin-top:16px"><h3 style="font-size:17px">Projects starting within ${cr(P.price)}</h3>
    ${fit.length ? fit.map(p => `<a href="#project-${p.id}" style="display:flex;justify-content:space-between;gap:10px;padding:12px 0;border-bottom:1px solid var(--line);text-decoration:none"><span><b>${esc(p.name)}</b><br><span class="small muted">${esc(p.location)}</span></span><span class="price" style="font-size:17px;white-space:nowrap">${cr(p.priceFrom)}</span></a>`).join("") : `<p class="muted">No listed project starts this low yet. An advisor can look off-list.</p>`}
    <p style="margin:14px 0 0">${SAMPLE}</p></div>`;
}

/* Overseas */
V.overseas = () => `<section class="band deep"><div class="wrap split"><div>
  <h1 style="color:#fff">Buy in Karachi from anywhere in the world</h1><p class="lead">For Overseas Pakistanis in the UAE, Saudi Arabia, the UK, Canada and beyond. A dedicated advisor, live video site visits and document coordination, without flying home.</p>
  <div class="hero-cta"><a class="btn light" href="#consult" data-interest="overseas">Book a call in your time zone ${ic("arrow")}</a><a class="btn ghost" style="color:#fff;border-color:rgb(255 255 255/.35)" href="#match">Take the quiz</a></div></div>
  <div class="pillars">${[["video", "Live video tours", "Walk the site and the actual unit with your advisor on a video call."], ["doc", "Document coordination", "Checklists, attestation and POA guidance per Pakistan MOFA requirements."], ["shield", "Verified payments", "Payments go only to the developer's verified account, with receipts tracked."], ["care", "Progress updates", "Dated construction photos and installment reminders until possession."]].map(([i, h, p]) => `<div class="pillar" style="background:#13494E;border-color:#24575B"><div class="ic">${ic3(i)}</div><h3 style="color:#fff">${h}</h3><p>${p}</p></div>`).join("")}</div></div></section>
  <section class="band"><div class="wrap"><div class="sec-head"><h2>Your overseas buying journey</h2></div><div class="steps">${[["Discovery call", "We learn your goals, budget and timeline at a time that suits you."], ["Shortlist and video tours", "Three matched options, each toured live on video."], ["Documents and legal review", "Independent lawyer access and a full document checklist."], ["Booking and payment", "Clear payment schedule straight to the verified developer account."], ["Updates to possession", "Monthly progress and a local representative for handover."]].map(([h, p]) => `<div class="step"><h3>${h}</h3><p>${p}</p></div>`).join("")}</div></div></section>
  <section class="band alt"><div class="wrap"><div class="sec-head"><div><h2>Popular with overseas buyers</h2></div>${SAMPLE}</div><div class="grid">${D.projects.slice().sort((a, b) => b.fit.overseas - a.fit.overseas).slice(0, 3).map(card).join("")}</div></div></section>`;

/* Developers */
V.partners = () => `<section class="band deep"><div class="wrap split"><div>
  <h1 style="color:#fff">Sell your inventory with a partner that closes</h1><p class="lead">Rahzar handles project positioning, campaigns, lead qualification, site visits and closing. You see every rupee of marketing turn into booked inventory in Rahzar Partner Studio.</p>
  <div class="hero-cta"><a class="btn light" href="#consult" data-interest="developer">Partner with Rahzar ${ic("arrow")}</a></div></div>
  <div class="dash"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:10px;flex-wrap:wrap"><b style="font-family:var(--display);font-size:18px;color:#fff">Partner Studio</b><span class="small" style="color:#8FB3AF">Sample project · last 30 days</span></div>
    <div class="kpis">${[["Marketing spend", "18.5 L"], ["Inquiries", "642"], ["Site visits", "71"], ["Bookings", "9"]].map(([l, v]) => `<div><span>${l}</span><b>${v}</b></div>`).join("")}</div>
    <div class="funnel bars">${[["Inquiries", 642], ["Qualified", 214], ["Visits booked", 96], ["Visits done", 71], ["Bookings", 9]].map(([l, v]) => `<div class="bar"><span style="color:#A9CBC7">${l}</span><i><em style="width:${Math.max(3, v / 642 * 100)}%"></em></i><b style="color:#fff">${v}</b></div>`).join("")}</div>
    <p class="small" style="color:#8FB3AF;margin:14px 0 0">Illustrative figures to show the dashboard, not results.</p></div></div></section>
  <section class="band"><div class="wrap"><div class="sec-head"><div><h2>What developers get</h2></div></div><div class="pillars">${[["chart", "Campaigns that sell", "Project-specific Meta, Google and WhatsApp campaigns run by a performance marketing team."], ["user", "Qualified buyers", "Every lead is screened for budget, timeline and intent before it reaches a site visit."], ["key", "Closing support", "Trained advisors handle visits, objections, documentation and booking."], ["chart", "Full visibility", "Spend, inquiries, visits, bookings and inventory status in one live dashboard."]].map(([i, h, p]) => `<div class="pillar"><div class="ic">${ic3(i)}</div><h3>${h}</h3><p>${p}</p></div>`).join("")}</div></div></section>
  <section class="band alt"><div class="wrap"><div class="sec-head"><div><h2>Partnership tiers</h2><p class="lead">We earn your exclusivity with results. Commission is paid on agreed booking milestones.</p></div></div>
  <div class="steps">${[["Sales partner", "Non-exclusive authorisation. We generate qualified leads and close sales on agreed commission."], ["Preferred partner", "Project sales targets, buyer benefits and defined channel rights."], ["Exclusive mandate", "Marketing and sales rights for a project or inventory block, fully contracted."], ["Channel network", "Authorised Karachi brokers sell your inventory through Rahzar, with central attribution."]].map(([h, p]) => `<div class="step"><h3>${h}</h3><p>${p}</p></div>`).join("")}</div></div></section>
  <section class="band"><div class="wrap split"><div><h2>Listing requirements</h2><p class="lead">To protect buyers and your brand, every project passes Rahzar Review before we market it.</p></div><div class="panel">${reviewList({ review: Object.fromEntries(D.reviewItems.map(i => [i.key, "open"])) }).replaceAll("Not started", "Required")}</div></div></section>`;

/* About */
V.about = () => `<section class="band"><div class="wrap split"><div><h1>A Pakistan where every property buyer can decide with confidence</h1><p class="lead">Rahzar brings clarity, confidence and accountability to property buying. We connect people with suitable properties through transparent information, carefully reviewed projects, expert guidance and reliable buying support.</p></div>
  <div class="panel"><h3>Our principles</h3><ul class="why"><li>We recommend what fits you, even when that means "nothing right now"</li><li>We disclose that developers pay our commission. Initial advice is free to you</li><li>We use the same comparison criteria for every project</li><li>We never hold your money. Payments go to verified developer accounts</li><li class="minus">We never promise guaranteed returns, refunds or completion dates we can't enforce</li></ul></div></div></section>
  <section class="band alt"><div class="wrap"><div class="sec-head"><h2>Five pillars, each a real service</h2></div><div class="pillars">${[["shield", "Rahzar Review", "Trust"], ["compass", "Rahzar Match", "Guidance"], ["gift", "Rahzar Advantage", "Value"], ["care", "Rahzar Care", "Support"], ["chart", "Partner Studio", "Developer growth"]].map(([i, h, p]) => `<div class="pillar"><div class="ic">${ic3(i)}</div><h3>${h}</h3><p>${p}</p></div>`).join("")}</div></div></section>${cta("Curated property. Clear direction.", "Start with the quiz, or speak to an advisor today.")}`;

/* Consult */
let consultFor = "", consultInterest = "";
V.consult = () => { const c = S.consult, sel = consultFor || c.project || "";
  return `<section class="band"><div class="wrap split" style="align-items:start">
  <div><h1 style="font-size:clamp(32px,4vw,48px)">Book a free consultation</h1><p class="lead">A Rahzar advisor will call you back within two working hours to understand your needs and prepare your shortlist.</p>
    <div class="panel" style="margin-top:22px"><div class="checks">
      <div class="check"><span class="dot done">${ic("phone", 2)}</span><div><b>Call us</b><small>${esc(D.contact.phone)}</small></div><em></em></div>
      <div class="check"><span class="dot done">${ic("chat", 2)}</span><div><b>WhatsApp</b><small><a href="${wa("Assalam o Alaikum, I'd like a property consultation.")}" target="_blank" rel="noopener">Start a chat</a></small></div><em></em></div>
      <div class="check"><span class="dot done">${ic("clock", 2)}</span><div><b>Hours</b><small>${esc(D.contact.hours)}</small></div><em></em></div></div></div></div>
  <form class="qbox" id="cform" novalidate>
    <div id="cdone"></div>
    <div class="row"><div class="field"><label for="c-name">Full name</label><input id="c-name" required autocomplete="name" value="${esc(c.name)}"></div><div class="field"><label for="c-phone">Phone or WhatsApp</label><input id="c-phone" type="tel" required autocomplete="tel" placeholder="+92 3xx xxxxxxx" value="${esc(c.phone)}"></div></div>
    <div class="row"><div class="field"><label for="c-interest">I'm interested in</label><select id="c-interest">${opts([["home", "Buying a family home"], ["invest", "Investing"], ["overseas", "Buying from overseas"], ["developer", "Partnering as a developer"]], consultInterest || c.interest || "home", "Choose")}</select></div>
      <div class="field"><label for="c-time">Best time to call</label><select id="c-time">${opts([["morning", "Morning"], ["afternoon", "Afternoon"], ["evening", "Evening"]], c.time || "evening", "Any time")}</select></div></div>
    <div class="field"><label for="c-project">Project (optional)</label><select id="c-project">${opts(D.projects.map(p => [p.id, p.name]), sel, "Not sure yet")}</select></div>
    <div class="field"><label for="c-msg">Anything we should know?</label><textarea id="c-msg" rows="4" placeholder="Budget, preferred area, timeline…">${esc(c.msg)}</textarea></div>
    <button class="btn" type="submit" style="width:100%">Request my callback ${ic("arrow")}</button>
    <p class="muted small" style="margin:12px 0 0">By submitting, you agree to be contacted about your enquiry. We never share your details without consent.</p>
  </form></div></section>`; };

V.notfound = () => `<section class="band"><div class="wrap"><h1>Page not found</h1><p class="lead">That page has moved or doesn't exist.</p><a class="btn" href="#home">Back to home ${ic("arrow")}</a></div></section>`;

/* ---------- v3: live tracker, track record, Signature, investment planner ---------- */
const NOWY = 2026;
function trk(p) {
  const t = D.tracker[p.id]; if (!t) return null;
  const [ly, lp, np, units, soldPct, resPct] = t, r = rnd(p.id + "u"), yrs = Math.max(1, NOWY - ly);
  const hist = []; for (let y = ly; y <= NOWY; y++) { const k = (y - ly) / yrs; hist.push([y, Math.round(lp * (np / lp) ** k * (y === ly || y === NOWY ? 1 : .97 + r() * .05) / 100) * 100]); }
  const sold = Math.round(units * soldPct / 100), res = Math.round(units * resPct / 100), avail = units - sold - res;
  const cagr = ((np / lp) ** (1 / yrs) - 1) * 100, prev = hist[hist.length - 2][1];
  return { ly, lp, np, units, sold, res, avail, soldPct, hist, cagr, prev, gain: (np / lp - 1) * 100, yGain: (np / prev - 1) * 100 };
}
function unitGrid(p, T) {
  const per = p.type === "house" ? 10 : 8, floors = Math.min(12, Math.ceil(T.units / per)), r = rnd(p.id + "g"), cells = [];
  const ps = T.sold / T.units, pr = T.res / T.units;
  for (let f = floors; f >= 1; f--) for (let u = 0; u < per; u++) { const x = r(), st = x < ps ? "sold" : x < ps + pr ? "res" : "av", code = p.type === "house" ? `${String.fromCharCode(65 + (floors - f))}-${u + 1}` : `${f}${String.fromCharCode(65 + u)}`, size = Math.round((p.sizeFrom + (p.sizeTo - p.sizeFrom) * ((u % 4) / 3)) / 10) * 10; cells.push({ f, code, st, size }); }
  return { per, cells };
}
function priceChart(T) {
  const W = 560, H = 200, L = 52, R = 16, Tp = 14, B = 28, n = T.hist.length, max = Math.max(...T.hist.map(h => h[1])) * 1.08, min = Math.min(...T.hist.map(h => h[1])) * .85;
  const X = i => L + (n === 1 ? 0 : i / (n - 1)) * (W - L - R), Y = v => Tp + (1 - (v - min) / (max - min)) * (H - Tp - B);
  const pts = T.hist.map((h, i) => `${X(i).toFixed(1)},${Y(h[1]).toFixed(1)}`).join(" ");
  return `<svg class="yc pc" viewBox="0 0 ${W} ${H}" role="img" aria-label="Price per square foot from ${T.ly} to ${NOWY}">
    ${[0, .5, 1].map(k => { const v = min + (max - min) * k; return `<line class="gl" x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end">${Math.round(v / 1000)}k</text>`; }).join("")}
    <polygon points="${L},${H - B} ${pts} ${W - R},${H - B}" class="pcfill"/>
    <polyline class="yl" pathLength="1" points="${pts}" stroke="var(--brand)"/>
    ${T.hist.map((h, i) => `<circle cx="${X(i)}" cy="${Y(h[1])}" r="${i === n - 1 ? 5 : 3}" fill="var(--brand)" class="${i === n - 1 ? "ydot" : ""}"/><text x="${X(i)}" y="${H - 8}" text-anchor="middle">${h[0]}</text>`).join("")}</svg>`;
}
function trackerPanel(p) {
  const T = trk(p); if (!T) return "";
  const G = unitGrid(p, T), unit = p.sizeFrom * T.np, unitPrev = p.sizeFrom * T.prev, cash = unitPrev * p.down / 100;
  return `<div class="trk">
    <div class="trk-top"><span class="live"><i></i>Inventory tracker</span><span class="small muted">Updated from the developer's sheet · sample data</span></div>
    <div class="kv">
      <div><span>Available</span><b style="color:var(--brand)">${T.avail}</b></div><div><span>Reserved</span><b>${T.res}</b></div><div><span>Sold</span><b>${T.sold} <small class="muted">of ${T.units}</small></b></div>
      <div><span>Launch price (${T.ly})</span><b>PKR ${T.lp.toLocaleString()}/ft²</b></div><div><span>Price today</span><b>PKR ${T.np.toLocaleString()}/ft²</b></div><div><span>Since launch</span><b class="up">+${T.gain.toFixed(0)}%</b></div>
    </div>
    <div class="soldbar" aria-label="${T.soldPct}% sold"><i style="width:${T.soldPct}%"></i><em style="width:${100 - T.soldPct - (T.res / T.units * 100)}%"></em></div>
    <p class="small muted" style="margin:6px 0 22px">${T.soldPct}% sold. ${T.avail} units left at today's price.</p>
    <div class="split" style="gap:20px;align-items:start">
      <div><h3 style="font-size:17px">Price per sq ft since launch</h3>${priceChart(T)}</div>
      <div class="early panel"><span class="small muted">If you booked a year ago</span>
        <div class="big">+${pkr(unit - unitPrev).replace("PKR ", "PKR ")}</div>
        <p style="margin:6px 0 10px">A ${p.sizeFrom.toLocaleString()} sq ft unit bought at PKR ${T.prev.toLocaleString()}/ft² is worth about <b>${cr(unit / 1e7)}</b> today, up <b class="up">${T.yGain.toFixed(1)}%</b>.</p>
        <p class="small muted" style="margin:0">On a ${p.down}% down payment (${pkr(cash)}), that is roughly a ${((unit - unitPrev) / cash * 100).toFixed(0)}% return on cash paid in. Average growth since launch: ${T.cagr.toFixed(1)}% a year.</p></div>
    </div>
    <h3 style="font-size:17px;margin-top:26px">Unit availability</h3>
    <div class="ulegend"><span><i class="av"></i>Available</span><span><i class="res"></i>Reserved</span><span><i class="sold"></i>Sold</span><span class="muted small">Tap an available unit to ask about it</span></div>
    <div class="ugrid" style="--per:${G.per}">${G.cells.map(c => c.st === "av" ? `<button class="u av" data-unit="${c.code}" data-pid="${p.id}" title="${c.code} · ${c.size.toLocaleString()} sq ft · about ${cr(c.size * T.np / 1e7)}">${c.code}</button>` : `<span class="u ${c.st}" title="${c.code} · ${c.st === "sold" ? "Sold" : "Reserved"}">${c.code}</span>`).join("")}</div>
  </div>`;
}
function trackRecord(bid) {
  const L = D.trackRecord[bid]; if (!L) return "";
  return `<div class="trec">${L.map(([d, a, ly, dy, lp, np]) => { const yrs = NOWY - ly, c = ((np / lp) ** (1 / yrs) - 1) * 100; return `<div class="tr"><div><b>${esc(d)}</b><span class="small muted">${esc(a)} · launched ${ly}, delivered ${dy}</span></div><div class="trn"><span>PKR ${lp.toLocaleString()} → ${np.toLocaleString()}/ft²</span><b class="up">+${Math.round((np / lp - 1) * 100)}%</b><small class="muted">${c.toFixed(1)}% a year</small></div></div>`; }).join("")}</div>`;
}

/* Signature */
const sigCard = s => `<button class="sig" data-sig="${s.id}"><span class="sigimg"><img class="photo" src="${esc(s.img)}" alt="${esc(s.title)}" loading="lazy"><em>${esc(s.status)}</em></span><span class="sigcap"><small>${esc(s.area)} · address on request</small><b>${esc(s.title)}</b><span>${esc(s.size)} · ${s.beds} bed · ${s.baths} bath</span><strong>PKR ${s.price} Cr</strong></span></button>`;
V.signature = () => `<section class="band deep sighero"><div class="wrap"><p class="kick">Rahzar Signature</p><h1 class="h-lg" style="color:#fff;max-width:18ch">Karachi's finest homes, shown privately.</h1>
  <p class="lead">Ready bungalows, sea-facing residences and penthouses in DHA Phase 8, Ocean Front, DHA and Clifton. Exact addresses are shared only after a verified viewing request.</p>
  <div class="hero-cta"><button class="btn light" data-popup="signature">Request a private viewing ${ic("arrow")}</button></div></div></section>
  <section class="band"><div class="wrap"><div class="sec-head"><div><h2>Available now</h2></div><span class="sample">Sample listings and photos for demonstration</span></div>
  <div class="siggrid">${D.signature.map(sigCard).join("")}</div></div></section>`;
function openSig(id) {
  const s = D.signature.find(x => x.id === id), m = $("#lux"); if (!s) return;
  const imgs = [s.img, ...s.gallery.map(i => `assets/img/lux/i${i}.jpg`)];
  $("#luxBody").innerHTML = `<div class="luxgal" id="luxgal">${imgs.map((src, i) => `<figure><img src="${esc(src)}" alt="${esc(s.title)} photo ${i + 1}"></figure>`).join("")}</div>
    <div class="luxnav"><button class="icon-btn" data-lg="-1" aria-label="Previous photo">${ic("arrow")}</button><span class="small muted">${imgs.length} photos · swipe</span><button class="icon-btn" data-lg="1" aria-label="Next photo">${ic("arrow")}</button></div>
    <div class="luxinfo"><div><small class="muted">${esc(s.area)} · address shared after a verified viewing request</small><h2>${esc(s.title)}</h2>
      <div class="chips">${s.tags.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div></div>
      <div class="kv"><div><span>Price</span><b>PKR ${s.price} Cr</b></div><div><span>Size</span><b>${esc(s.size)}</b></div><div><span>Bedrooms</span><b>${s.beds}</b></div><div><span>Status</span><b>${esc(s.status)}</b></div></div>
      <button class="btn" style="width:100%" data-popup="signature" data-sigid="${s.id}">I'm interested: talk to a Rahzar advisor ${ic("arrow")}</button>
      <p class="small muted" style="margin:8px 0 0">Sample listing and photos for demonstration.</p></div>`;
  m.showModal ? m.showModal() : m.setAttribute("open", "");
}

/* Investment planner */
const INV = { budget: 10, years: 5, goal: "balanced", risk: "medium" };
function plan(o) {
  const reservePct = { low: .15, medium: .1, high: .05 }[o.risk], budget = o.budget, reserve0 = budget * reservePct; let left = budget - reserve0;
  const sc = D.projects.map(p => { const T = trk(p), g = T ? Math.min(T.cagr, 14) : 6, y = (p.yield[0] + p.yield[1]) / 2, rv = revPct(p);
    let s = o.goal === "income" ? y * 3 + g * .5 : o.goal === "growth" ? g * 2 + y * .5 : y * 1.6 + g * 1.2;
    if (o.risk === "low") s += (p.status === "ready" ? 4 : -3) + rv / 25; if (o.risk === "high") s += p.status === "construction" ? 3 : 0;
    return { p, g, y, s, rv }; }).sort((a, b) => b.s - a.s);
  const picks = [], zones = new Set(), cap = budget < 3 ? 1 : budget < 8 ? .7 : .5;
  for (const c of sc) { if (picks.length >= 3) break; if (c.p.priceFrom > left || c.p.priceFrom > (budget - reserve0) * cap && picks.length) continue; if (zones.has(c.p.zone) && sc.some(x => !zones.has(x.p.zone) && x.p.priceFrom <= left && !picks.includes(x) && x.s > c.s - 3)) continue;
    picks.push(c); zones.add(c.p.zone); left -= c.p.priceFrom; }
  for (const c of sc) { if (picks.length >= 4 || left < reserve0 * .5) break; if (!picks.includes(c) && c.p.priceFrom <= left) { picks.push(c); left -= c.p.priceFrom; } }
  const reserve = reserve0 + left, inv = picks.reduce((t, c) => t + c.p.priceFrom, 0);
  const rent = picks.reduce((t, c) => t + c.p.priceFrom * c.y / 100, 0), yBl = inv ? rent / inv * 100 : 0;
  const proj = k => picks.reduce((t, c) => t + c.p.priceFrom * (1 + c.g / 100 * k) ** o.years, 0) + rent * o.years;
  return { picks, reserve, inv, rent, yBl, cons: proj(.5), exp: proj(1), budget };
}
function donut(parts) {
  const tot = parts.reduce((t, p) => t + p[1], 0); let a = -Math.PI / 2; const R = 80, r = 52, cx = 100, cy = 100;
  return `<svg viewBox="0 0 200 200" class="donut" role="img" aria-label="Allocation">${parts.map(([l, v, c]) => { const a2 = a + v / tot * Math.PI * 2, lg = a2 - a > Math.PI ? 1 : 0;
    const d = `M${cx + R * Math.cos(a)} ${cy + R * Math.sin(a)}A${R} ${R} 0 ${lg} 1 ${cx + R * Math.cos(a2)} ${cy + R * Math.sin(a2)}L${cx + r * Math.cos(a2)} ${cy + r * Math.sin(a2)}A${r} ${r} 0 ${lg} 0 ${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}Z`; a = a2; return `<path d="${d}" fill="${c}"/>`; }).join("")}
    <text x="100" y="96" text-anchor="middle" class="dt">PKR</text><text x="100" y="118" text-anchor="middle" class="dv">${+tot.toFixed(1)} Cr</text></svg>`;
}
V.invest = () => `<section class="band"><div class="wrap">
  <div class="sec-head"><div><p class="kick dark">Rahzar Invest</p><h1 class="h-lg">Build your Karachi property portfolio</h1><p class="lead">Tell us your budget, time horizon, goal and appetite for risk. The planner applies the rules experienced property investors use: spread across corridors, mix ready and off-plan, never put everything in one project, and keep cash in reserve.</p></div></div>
  <div class="planner"><div class="qbox">
    <div class="field"><div class="rng"><label for="iv-budget">Total budget</label><output id="o-iv-budget">${cr(S.inv.budget)}</output></div><input type="range" id="iv-budget" data-iv="budget" min="1" max="100" step="0.5" value="${S.inv.budget}"></div>
    ${[["years", "Time horizon", [[3, "3 years"], [5, "5 years"], [10, "10 years"]]], ["goal", "Main goal", [["income", "Rental income"], ["balanced", "Balanced"], ["growth", "Capital growth"]]], ["risk", "Risk appetite", [["low", "Low"], ["medium", "Medium"], ["high", "High"]]]]
      .map(([k, l, os]) => `<div class="field"><label>${l}</label><div class="seg" role="group" aria-label="${l}">${os.map(([v, t]) => `<button data-ivk="${k}" data-ivv="${v}" class="${String(S.inv[k]) === String(v) ? "on" : ""}">${t}</button>`).join("")}</div></div>`).join("")}
    <p class="muted small" style="margin:0">A planning tool using sample prices, yields and growth rates. Not financial advice: your advisor will verify every number.</p>
  </div><div id="ivOut"></div></div></div></section>`;
function drawInvest() {
  const o = $("#ivOut"); if (!o) return;
  const P = plan(S.inv), cols = ["#0B5D63", "#2E9C97", "#7FD8CF", "#C9D6D3"];
  const parts = [...P.picks.map((c, i) => [c.p.name, c.p.priceFrom, cols[i]]), ["Cash reserve", P.reserve, "#E0A33C"]];
  o.innerHTML = P.picks.length ? `<div class="panel"><div class="ivtop">${donut(parts)}<div class="ivleg">${parts.map(([l, v, c]) => `<div><i style="background:${c}"></i><span>${esc(l)}</span><b>${cr(v)} · ${Math.round(v / P.budget * 100)}%</b></div>`).join("")}</div></div>
    <div class="kv" style="margin:18px 0 0"><div><span>Blended gross yield</span><b>${P.yBl.toFixed(1)}%</b></div><div><span>Est. yearly rent</span><b>${cr(P.rent)}</b></div><div><span>In ${S.inv.years} yrs (cautious)</span><b>${cr(P.cons)}</b></div><div><span>In ${S.inv.years} yrs (expected)</span><b class="up">${cr(P.exp)}</b></div></div></div>
    <div class="panel" style="margin-top:16px"><h3 style="font-size:17px">Why this mix</h3>${P.picks.map(c => `<a class="ivp" href="#project-${c.p.id}"><span><b>${esc(c.p.name)}</b><small class="muted">${esc(zone(c.p.zone).name)} · ${STATUS[c.p.status]} · yield ${c.p.yield[0]}–${c.p.yield[1]}% · ${c.g.toFixed(1)}% a year since launch</small></span><span class="price" style="font-size:17px;white-space:nowrap">${cr(c.p.priceFrom)}</span></a>`).join("")}
      <ul class="why" style="margin-top:14px"><li>${P.picks.length > 1 ? `Spread across ${new Set(P.picks.map(c => c.p.zone)).size} corridors so one area's slowdown doesn't sink the portfolio` : "One strong project now; add a second corridor as the budget grows"}</li><li>${Math.round(P.reserve / P.budget * 100)}% kept liquid for installments, transfer charges and opportunities</li><li>${S.inv.goal === "income" ? "Weighted to ready units with the highest rental yield" : S.inv.goal === "growth" ? "Weighted to projects with the strongest price growth since launch" : "Balanced between rental income and price growth"}</li></ul>
      <button class="btn" style="width:100%;margin-top:10px" data-popup="invest">Talk about this plan with a Rahzar advisor ${ic("arrow")}</button></div>`
  : `<div class="empty"><h3>Budget below our current entry prices</h3><p>The lowest entry in our inventory is ${cr(Math.min(...D.projects.map(p => p.priceFrom)))}. An advisor can look at installment plans or off-list options.</p><button class="btn" data-popup="invest">Ask an advisor</button></div>`;
}

/* ---------- live yield chart (SVG, drawn at its width) ---------- */
function drawYield() {
  for (const box of $$(".ychart")) {
    const p = proj(box.dataset.p), svg = $("svg", box), W = svg.clientWidth || 600, H = 280, L = 56, B = 34, T = 16, R = 92;
    const price = p.priceFrom, mid = (p.yield[0] + p.yield[1]) / 200;
    const sc = [["Cautious", .04, p.yield[0] / 100 - .01, "#E0A33C"], ["Expected", .07, mid, "#2E9C97"], ["Strong", .10, p.yield[1] / 100, "#0B5D63"]];
    const ser = sc.map(([n, g, y, c]) => { let v = [], rent = 0; for (let t = 0; t <= 10; t++) { const val = price * (1 + g) ** t; v.push(val + rent); rent += val * y; } return { n, c, v }; });
    const max = Math.max(...ser.flatMap(x => x.v)) * 1.05, X = t => L + t / 10 * (W - L - R), Y = v => T + (1 - v / max) * (H - T - B);
    let g = ""; for (let i = 0; i <= 4; i++) { const v = max * i / 4; g += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" class="gl"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${v >= 1 ? v.toFixed(0) + " Cr" : ""}</text>`; }
    for (let t = 0; t <= 10; t += 2) g += `<text x="${X(t)}" y="${H - 10}" text-anchor="middle">Yr ${t}</text>`;
    const lines = ser.map(x => `<path class="yl" pathLength="1" d="${x.v.map((v, t) => (t ? "L" : "M") + X(t).toFixed(1) + " " + Y(v).toFixed(1)).join("")}" stroke="${x.c}"/><circle class="ydot" cx="${X(10)}" cy="${Y(x.v[10])}" r="5" fill="${x.c}"/><text x="${X(10) + 10}" y="${Y(x.v[10]) + 4}" class="ylab" fill="${x.c}">${x.n} ${x.v[10].toFixed(1)} Cr</text>`).join("");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.style.height = H + "px"; svg.innerHTML = g + lines;
  }
}
const yro = new ResizeObserver(() => drawYield());

/* ---------- count-up stats ---------- */
const cio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; cio.unobserve(e.target); const el = e.target, to = +el.dataset.to, t0 = performance.now();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; const step = t => { const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(to * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }), { threshold: .6 });

/* ---------- popup lead form ---------- */
const POP = { "price-list": ["Get the latest price list", "Tell us where to send it. An advisor will share current prices and payment plans on WhatsApp."], interest: ["Talk about this property with a Rahzar advisor", "Tell us how to reach you and we'll call with prices, available units and payment plans."], unit: ["Ask about this unit", "We'll confirm the unit is still available, its exact price and the payment plan."], signature: ["Request a private viewing", "Signature addresses are shared only after we verify your request. An advisor will call you to arrange a viewing."], invest: ["Talk about your investment plan", "A Rahzar advisor will review this portfolio with you and verify every number."], overseas: ["Book a call in your time zone", "We'll arrange a call and a live video tour at a time that suits you abroad."], default: ["Talk to a Rahzar advisor", "Free, no-obligation advice. We call back within two working hours."] };
let popNote = "";
function openPop(kind = "default", pid = "", note = "") {
  popNote = note; if ($("#lux")?.open) $("#lux").close();
  const [h0, p] = POP[kind] || POP.default, m = $("#pop"), h = note ? `${h0}: ${note}` : h0;
  $("#popH").textContent = h; $("#popP").textContent = p; $("#popDone").innerHTML = ""; $("#popForm").hidden = false;
  $("#p-project").innerHTML = opts(D.projects.map(x => [x.id, x.name]), pid, "Any project");
  m.dataset.kind = kind; m.showModal ? m.showModal() : m.setAttribute("open", ""); $("#p-name").focus();
  try { localStorage.setItem("rz-pop", Date.now()); } catch (e) {}
}
function autoPop() { try { const t = +localStorage.getItem("rz-pop") || 0; if (Date.now() - t < 3 * 864e5) return; } catch (e) {} setTimeout(() => { if (!$("#pop").open && current !== "consult") openPop("default"); }, 18000); }

/* ---------- router ---------- */
let current = "";
function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || "home";
  let html, after;
  if (h.startsWith("project-")) { const id = h.slice(8); if (current !== h) ptab = "overview"; html = V.project(id); }
  else if (h.startsWith("builder-")) html = V.builder(h.slice(8));
  else if (V[h] && !["project", "builder", "notfound"].includes(h)) html = V[h]();
  else html = V.notfound();
  const same = current === h; current = h;
  app.innerHTML = html;
  if (!same) { app.style.animation = "none"; app.offsetHeight; app.style.animation = ""; window.scrollTo({ top: 0, behavior: "instant" }); }
  drawList(); drawQuiz(); drawPlanner(); drawInvest(); $$(".ychart svg").forEach(x => yro.observe(x)); drawYield(); $$(".count").forEach(x => cio.observe(x));
  const base = h.split("-")[0];
  $$(".links a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + h || (base === "project" && a.getAttribute("href") === "#properties") || (base === "builder" && a.getAttribute("href") === "#builders")));
  $("#links").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false");
  document.title = ({ home: "Rahzar Properties", properties: "Properties · Rahzar", match: "Find my property · Rahzar", compare: "Compare · Rahzar", builders: "Builders · Rahzar", planner: "Budget planner · Rahzar", overseas: "Overseas buyers · Rahzar", partners: "For developers · Rahzar", about: "About · Rahzar", consult: "Book a consultation · Rahzar", signature: "Rahzar Signature", invest: "Investment planner · Rahzar" })[h] || (proj(h.slice(8))?.name || builder(h.slice(8)).name || "Rahzar") + " · Rahzar";
  $("#fab").style.display = h === "consult" ? "none" : "";
}
const rerender = () => { const y = scrollY; route(); window.scrollTo({ top: y, behavior: "instant" }); };
const updCmp = () => $("#cmpBtn").dataset.n = S.cmp.length;

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("[data-unit],[data-sig],[data-lg],#luxX,[data-ivk],[data-hz],[data-gal],[data-popup],#popX,[data-fav],[data-cmp],[data-zone],[data-tab],[data-q],[data-st],[data-go],[data-for],[data-interest],[data-plan],#qNext,#qBack,#qReset,#clearF,#cmpDemo,#menuBtn,#themeBtn");
  if (!t) return;
  const d = t.dataset;
  if (d.unit) { const p = proj(d.pid); openPop("unit", d.pid, `${p.name}, unit ${d.unit}`); return; }
  if (d.sig) { openSig(d.sig); return; }
  if (d.lg) { const g = $("#luxgal"); g.scrollBy({ left: +d.lg * g.clientWidth, behavior: "smooth" }); return; }
  if (t.id === "luxX") { $("#lux").close ? $("#lux").close() : $("#lux").removeAttribute("open"); return; }
  if (d.ivk) { S.inv[d.ivk] = d.ivk === "years" ? +d.ivv : d.ivv; save(); $$(`[data-ivk="${d.ivk}"]`).forEach(b => b.classList.toggle("on", b.dataset.ivv === d.ivv)); drawInvest(); return; }
  if (d.hz) { hzone = d.hz; rerender(); return; }
  if (d.gal) { const g = $("#gal"); g.scrollBy({ left: +d.gal * g.clientWidth * .8, behavior: "smooth" }); return; }
  if (d.popup !== undefined) { e.preventDefault(); e.stopPropagation(); const sg = d.sigid && D.signature.find(x => x.id === d.sigid); const P = d.popup === "invest" && plan(S.inv); openPop(d.popup, d.pid || "", sg ? `${sg.title}, ${sg.area}` : P ? `budget ${cr(P.budget)}, ${S.inv.years} years, ${S.inv.goal} goal, ${S.inv.risk} risk: ${P.picks.map(c => c.p.name).join(", ")}` : ""); return; }
  if (t.id === "popX") { $("#pop").close ? $("#pop").close() : $("#pop").removeAttribute("open"); return; }
  if (d.fav) { e.preventDefault(); e.stopPropagation(); const i = S.fav.indexOf(d.fav); i < 0 ? S.fav.push(d.fav) : S.fav.splice(i, 1); save(); toast(i < 0 ? "Saved to your shortlist" : "Removed from shortlist"); rerender(); return; }
  if (d.cmp) { e.preventDefault(); e.stopPropagation(); const i = S.cmp.indexOf(d.cmp); if (i < 0) { if (S.cmp.length >= 3) { toast("You can compare up to 3 projects"); return; } S.cmp.push(d.cmp); toast("Added to compare"); } else { S.cmp.splice(i, 1); toast("Removed from compare"); } save(); updCmp(); rerender(); return; }
  if (d.zone) { S.filters = { ...DEF.filters, zone: d.zone }; save(); return; }
  if (d.tab) { ptab = d.tab; $$(".tabs button").forEach(b => { b.classList.toggle("on", b.dataset.tab === ptab); b.setAttribute("aria-selected", b.dataset.tab === ptab); }); $("#tabBody").innerHTML = ptabBody(proj(current.slice(8))); $$(".ychart svg").forEach(x => yro.observe(x)); drawYield(); return; }
  if (d.q) { const q = Q.find(x => x.k === d.q), a = S.quiz.a;
    if (q.multi) { let v = a[q.k] || []; if (d.v === "open") v = v.includes("open") ? [] : ["open"]; else { v = v.filter(x => x !== "open"); v = v.includes(d.v) ? v.filter(x => x !== d.v) : (q.k === "prio" && v.length >= 3 ? v : [...v, d.v]); } a[q.k] = v; if (!v.length) delete a[q.k]; }
    else { a[q.k] = d.v; S.quiz.step++; }
    save(); drawQuiz(); return; }
  if (t.id === "qNext") { S.quiz.step++; save(); drawQuiz(); return; }
  if (t.id === "qBack") { S.quiz.step = Math.max(0, S.quiz.step - 1); save(); drawQuiz(); return; }
  if (t.id === "qReset") { S.quiz = { step: 0, a: {} }; save(); drawQuiz(); return; }
  if (d.go) { S.quiz.step = +d.go; save(); drawQuiz(); return; }
  if (d.st !== undefined) { S.filters.status = d.st; save(); $$("[data-st]").forEach(b => b.classList.toggle("on", b.dataset.st === d.st)); drawList(); return; }
  if (t.id === "clearF") { S.filters = structuredClone(DEF.filters); save(); rerender(); return; }
  if (t.id === "cmpDemo") { S.cmp = ["crescent-bay-coral", "hmr-waterfront", "saima-one"]; save(); updCmp(); rerender(); return; }
  if (d.for) { consultFor = d.for; return; }
  if (d.interest) { consultInterest = d.interest; return; }
  if (d.plan) { const p = proj(d.plan); Object.assign(S.planner, { price: p.priceFrom, down: Math.max(10, p.down), months: p.months }); save(); return; }
  if (t.id === "menuBtn") { const o = $("#links").classList.toggle("open"); t.setAttribute("aria-expanded", o); return; }
  if (t.id === "themeBtn") { const order = ["", "light", "dark"], cur = document.documentElement.dataset.theme || "", nx = order[(order.indexOf(cur) + 1) % 3]; setTheme(nx); toast(nx ? `${nx[0].toUpperCase() + nx.slice(1)} theme` : "Matching your device theme"); }
});
document.addEventListener("input", e => {
  const t = e.target;
  if (t.id === "q") { S.filters.q = t.value; save(); drawList(); }
  if (t.dataset.iv) { S.inv.budget = +t.value; save(); $("#o-iv-budget").textContent = cr(+t.value); drawInvest(); }
  if (t.dataset.pl) { S.planner[t.dataset.pl] = +t.value; save(); const k = t.dataset.pl, v = +t.value; $("#o-" + k).textContent = { price: cr(v), down: v + "%", months: v + " months", income: pkr(v), charges: v + "%" }[k]; drawPlanner(); }
  if (t.closest("#cform")) { S.consult = { name: $("#c-name").value, phone: $("#c-phone").value, interest: $("#c-interest").value, time: $("#c-time").value, project: $("#c-project").value, msg: $("#c-msg").value }; save(); }
});
document.addEventListener("change", e => {
  const t = e.target, m = { fz: "zone", fb: "builder", ft: "type", fm: "max", fs: "sort" }[t.id];
  if (m) { S.filters[m] = t.value; save(); drawList(); }
  if (t.id === "addC" && t.value) { S.cmp.push(t.value); save(); updCmp(); rerender(); }
  if (t.closest("#cform")) document.dispatchEvent(new Event("input"));
});
document.addEventListener("submit", e => {
  e.preventDefault();
  if (e.target.id === "finder") {
    const v = id => $(id).value, a = {};
    if (v("#fPurpose")) a.purpose = v("#fPurpose"); if (v("#fZone")) a.zones = [v("#fZone")]; if (v("#fBudget")) a.budget = v("#fBudget"); if (v("#fType")) a.type = v("#fType");
    S.quiz = { step: 4, a: { ...S.quiz.a, ...a } }; save(); location.hash = "match";
  }
  if (e.target.id === "signup") {
    const n = $("#s-name").value.trim(), c = $("#s-contact").value.trim();
    if (!n || c.length < 6) { toast("Please add your name and WhatsApp or email"); return; }
    try { const l = JSON.parse(localStorage.getItem("rz-signups") || "[]"); l.push({ n, c, z: $("#s-zone").value, at: new Date().toString() }); localStorage.setItem("rz-signups", JSON.stringify(l)); } catch (er) {}
    $("#sdone").innerHTML = `<a class="btn" href="${wa(`Assalam o Alaikum, I'm ${n}. Please add me to the Rahzar new launches list. Contact: ${c}. Area: ${$("#s-zone").selectedOptions[0].text}.`)}" target="_blank" rel="noopener">${ic("chat")} Confirm on WhatsApp</a>`;
  }
  if (e.target.id === "popForm") {
    const n = $("#p-name").value.trim(), ph = $("#p-phone").value.trim();
    if (!n || ph.replace(/\D/g, "").length < 10) { toast("Please add your name and a valid phone number"); return; }
    const pr = proj($("#p-project").value), k = $("#pop").dataset.kind;
    const msg = `Assalam o Alaikum, I'm ${n}. ${(POP[k] || POP.default)[0]}.${popNote ? ` ${popNote}.` : ""}${pr ? ` Project: ${pr.name}.` : ""} Budget: ${$("#p-budget").selectedOptions[0].text}. Phone: ${ph}`;
    e.target.hidden = true; $("#popDone").innerHTML = `<h3>Almost done</h3><p class="muted">Send this to our advisors on WhatsApp so it reaches them right away.</p><a class="btn" style="width:100%" href="${wa(msg)}" target="_blank" rel="noopener">${ic("chat")} Send on WhatsApp</a>`;
  }
  if (e.target.id === "cform") {
    const n = $("#c-name"), ph = $("#c-phone");
    if (!n.value.trim() || ph.value.replace(/\D/g, "").length < 10) { toast("Please add your name and a valid phone number"); (!n.value.trim() ? n : ph).focus(); return; }
    const p = proj($("#c-project").value), it = $("#c-interest").selectedOptions[0].text;
    const msg = `Assalam o Alaikum, I'm ${n.value.trim()}. ${it}.${p ? ` Project: ${p.name}.` : ""} Best time: ${$("#c-time").selectedOptions[0].text}. ${$("#c-msg").value.trim()} Phone: ${ph.value.trim()}`;
    $("#cdone").innerHTML = `<div class="panel" style="margin-bottom:18px;border-color:var(--aqua)"><h3>One last step</h3><p class="muted">Send your request to our advisors on WhatsApp so it reaches them right away.</p><a class="btn" href="${wa(msg)}" target="_blank" rel="noopener">${ic("chat")} Send on WhatsApp</a></div>`;
    $("#cdone").scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

/* ---------- theme ---------- */
function setTheme(t) {
  if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme;
  try { t ? localStorage.setItem("rz-theme", t) : localStorage.removeItem("rz-theme"); } catch (e) {}
  $("#themeBtn").innerHTML = ic(t === "dark" ? "moon" : t === "light" ? "sun" : "auto");
  $("#themeBtn").title = t ? `${t} theme (click to change)` : "Device theme (click to change)";
}

/* ---------- export for viewers ---------- */
addEventListener("claude:export", e => {
  if (current === "properties") e.detail.setRows("#plist", filtered().map(p => ({ Project: p.name, Builder: builder(p.builder).name, Location: p.location, "Price from": cr(p.priceFrom), "Price to": cr(p.priceTo), Status: STATUS[p.status], Possession: p.possession, Beds: p.beds.join(", "), "Est. yield": `${p.yield[0]}–${p.yield[1]}%`, Link: "#project-" + p.id })));
});

/* ---------- boot ---------- */
function start(d) {
  load(d);
  setTheme(document.documentElement.dataset.theme || "");
  $("#yr").textContent = new Date().getFullYear();
  $("#footContact").textContent = [D.contact.phone, D.contact.email, D.contact.office].filter(Boolean).join(" · ");
  updCmp(); route(); autoPop();
  addEventListener("hashchange", route);
  window.claude?.hot?.snapshot?.(() => S);
  const bar = $("#ldbar"), t0 = performance.now(), quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
  bar.style.width = "45%";
  const done = () => { bar.style.width = "100%"; setTimeout(() => $("#loader").classList.add("done"), quick ? 0 : Math.max(0, 900 - (performance.now() - t0))); };
  (document.fonts?.ready || Promise.resolve()).then(() => { bar.style.width = "80%"; document.readyState === "complete" ? done() : addEventListener("load", done, { once: true }); });
  setTimeout(done, 3000);
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
