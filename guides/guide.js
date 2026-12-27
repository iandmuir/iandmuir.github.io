// Shared by every city guide. Reads window.GUIDE (each city's data.js) and draws the page.
// A change here affects all cities; run guides/build.py afterwards to refresh versions and PDFs.
(() => {
const G = window.GUIDE, V = window.GUIDE_VERSION || "", M = G.map;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const maps = q => /^https?:/.test(q) ? q : "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q + " " + G.city);
const link = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;

// Places. Numbers run through the whole list and match the map; extras get a star instead.
let n = 0; const pins = [], seen = {}, kinds = {}, places = [];
// Filter buttons, matched against each group's heading. A group can belong to more than one.
const TYPES = [["food","Food",/food|market/i],["drinks","Drinks",/drink|club/i],["coffee","Coffee & gelato",/coffee|gelato/i],["sights","Sights",/sight|view|museum|park|beach|market|afield/i]];
const typesOf = g => TYPES.filter(t => t[2].test(g)).map(t => t[0]);
const count = {};
const item = ([nm, txt, tip, la, lo, url, chk, book, same], extra, types) => {
  const names = Array.isArray(nm) ? nm : [[nm, url || nm]], label = names.map(x => x[0]).join(", ");
  const k = extra ? "★" : same ? seen[same] : ++n, id = extra || same ? "" : ` id="i${k}"`;
  if (!extra && !same) {
    seen[label] = k;
    (Array.isArray(la) ? la : la ? [[la, lo]] : []).forEach(([a, o]) => pins.push({k, nm: label, la: a, lo: o, id: "i" + k}));
  }
  types.forEach(t => count[t] = (count[t] || 0) + 1);
  // Everything with a location, for "Near me".
  const spots = same ? [] : Array.isArray(la) ? la : la ? [[la, lo]] : [];
  const near = spots.length ? ` data-p="${places.push({k, extra, types, spots, names: names.length > 1 && names.length === spots.length ? names.map(x => x[0]) : []}) - 1}"` : "";
  if (!extra) kinds[k] = (kinds[k] || []).concat(types);
  const title = names.map(([t, u], i) => (i ? (i === names.length - 1 ? (names.length > 2 ? ", and " : " and ") : ", ") : "") + `<b>${link(maps(u || t), t)}</b>`).join("");
  return `<li${id}${near}><span class="n${extra ? " x" : ""}">${k}</span><span>${title}${txt ? " — " + esc(txt) : ""}` +
    (chk ? `<span class="chk">${esc(chk === 1 ? "check it's open" : chk)}</span>` : "") +
    (tip || book ? `<span class="tip">${esc(tip)}${book ? " " + link(book, "Book online") : ""}</span>` : "") + `</span></li>`;
};
const color = s => s.color || G.sections.indexOf(s) % 8 + 1;
const sec = (s, extra) => `<section id="${s.id}"${extra ? "" : ` style="--area:var(--a${color(s)})"`}><h2>${esc(s.name)}</h2><p class="sub">${esc(s.sub)}</p><div class="cols">` +
  s.groups.map(([g, items]) => `<div data-t="${typesOf(g).join(" ")}"><h3>${esc(g)}</h3><ul>${items.map(i => item(i, extra, typesOf(g))).join("")}</ul></div>`).join("") + `</div></section>`;
const secs = G.sections.map(s => sec(s)).join(""), extras = sec(G.extras, true);

document.body.innerHTML = `<header class="hero"><div class="in">
<div>
<h1>${esc(G.title)}</h1>
<p>${esc(G.intro)}</p>
<p class="ck">${esc(G.checked)} Tap any name to open it in Google Maps; the numbers match the map.</p>
<div class="acts">${G.list ? `<a class="save" href="${esc(G.list)}" target="_blank" rel="noopener">Save to Google Maps</a>` : ""}<button class="mapbtn" type="button">Open the map</button><a class="pdf" href="${G.pdf}${V ? "?v=" + V : ""}" download="${esc(G.title.replace(/'/g, "").replace(/ /g, "-"))}.pdf">Download as PDF</a></div>
</div>
<div class="map" aria-label="Schematic map of ${esc(G.city)} with numbered pins"><svg id="map" viewBox="0 0 ${M.w} ${M.h}" role="img"></svg></div>
</div></header>
<nav class="scroll" aria-label="Neighborhoods"><div><a href="#map" class="tomap">Map</a>${G.sections.map(s => `<a href="#${s.id}" style="--area:var(--a${color(s)})">${esc(s.short || s.name)}</a>`).join("")}<a href="#${G.extras.id}">Extras</a></div></nav>
<main><div class="filters" role="group" aria-label="Show only">${[["", "Everything"], ...TYPES].map(([t, l], i) => `<button type="button" data-f="${t}" aria-pressed="${!i}">${esc(l)}${t ? `<span>${count[t] || 0}</span>` : ""}</button>`).join("")}${navigator.geolocation ? `<button type="button" class="nearbtn" aria-pressed="false">Near me</button>` : ""}</div><p class="nearmsg" role="status" hidden></p><ul class="nearlist" hidden></ul>${G.highlight ? `<div class="turia"><h2>${esc(G.highlight.title)}</h2><p>${esc(G.highlight.text)}</p></div>` : ""}<div id="secs">${secs}</div></main>
<div class="extras"><div class="wrap">${extras}${G.gone ? `<p class="gone">${esc(G.gone)}</p>` : ""}<p class="bye">${esc(G.bye)}</p></div></div>
<footer>Opening hours and prices change, so check anything time-sensitive before you go. Map areas follow neighborhood borders loosely; data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>.</footer>`;

// Schematic map: equirectangular projection, plus an optional inset for somewhere farther out.
const proj = (m, x0, y0) => {
  const k = Math.cos(m.kLat * Math.PI / 180), [la0, la1] = m.lat, [lo0, lo1] = m.lon;
  const sc = Math.min(m.w / ((lo1 - lo0) * k), m.h / (la1 - la0)), ox = (m.w - (lo1 - lo0) * k * sc) / 2;
  return (la, lo) => [x0 + ox + (lo - lo0) * k * sc, y0 + (la1 - la) * sc];
};
const P = proj(M, 0, 0), I = M.inset, Q = I && proj({kLat: M.kLat, ...I}, I.x, I.y);
const inside = (m, p) => p.la >= m.lat[0] && p.la <= m.lat[1] && p.lo >= m.lon[0] && p.lo <= m.lon[1];
const shown = pins.filter(p => { p.in = I && inside(I, p) && !inside(M, p); [p.x, p.y] = (p.in ? Q : P)(p.la, p.lo); return p.in || inside(M, p); });
// Nudge pins apart, off the neighborhood names, and away from the map's edges.
const gap = M.gap || 19;
const boxes = (I ? I.areas.map(a => [a, true]) : []).concat(M.areas.map(a => [a, false])).map(([[, x, y, l], inn]) =>
  ({inn, x, y: y - 4 + (l.length - 1) * 6, w: Math.max(...l.map(s => s.length)) * 3.1 + 10, h: l.length * 6 + 9}));
for (let t = 0; t < 140; t++) {
  shown.forEach((a, i) => shown.slice(i + 1).forEach(b => {
    if (!a.in !== !b.in) return;
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01, m = (gap - d) / 2;
    if (m > 0) { a.x -= dx / d * m; a.y -= dy / d * m; b.x += dx / d * m; b.y += dy / d * m; }
  }));
  shown.forEach(p => {
    boxes.forEach(b => {
      if (b.inn !== !!p.in) return;
      const dx = p.x - b.x, dy = p.y - b.y, ox = b.w - Math.abs(dx), oy = b.h - Math.abs(dy);
      if (ox > 0 && oy > 0) { if (ox < oy) p.x += (dx < 0 ? -1 : 1) * ox * .5; else p.y += (dy < 0 ? -1 : 1) * oy * .5; }
    });
    const f = p.in ? I : {x: 0, y: 0, w: M.w, h: M.h};
    p.x = Math.min(Math.max(p.x, f.x + 11), f.x + f.w - 11); p.y = Math.min(Math.max(p.y, f.y + 11), f.y + f.h - 11);
  });
}
const pts = a => a.map(c => c.map(v => v.toFixed(1)).join(",")).join(" ");
const byId = id => G.sections.find(s => s.id === id);
const region = ([id, , , , d]) => `<a href="#${id}" tabindex="-1" aria-hidden="true"><path class="area a${color(byId(id))}" d="${d}"/></a>`;
const areaLabel = ([id, x, y, lines]) => `<text class="ar" style="--area:var(--a${color(byId(id))})" x="${x}" y="${y}" text-anchor="middle">${lines.map((l, i) => `<tspan x="${x}" dy="${i ? "1.1em" : 0}">${esc(l)}</tspan>`).join("")}</text>`;
const pin = p => `<a href="#${p.id}" class="pin" data-k="${p.k}" aria-label="${esc(p.nm)}"><title>${esc(p.nm)}</title><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="8.5" fill="var(--pin)" stroke="var(--land)" stroke-width="2"/><text x="${p.x.toFixed(1)}" y="${(p.y + 4).toFixed(1)}" text-anchor="middle" fill="#fff">${p.k}</text></a>`;
document.getElementById("map").innerHTML =
  `<rect width="${M.w}" height="${M.h}" fill="var(--land)"/>` +
  (M.coast ? `<polygon points="${pts(M.coast.map(c => P(...c)).concat(M.coastEnd))}" fill="var(--sea)"/>` : "") +
  (M.water ? `<path d="${M.water}" fill="var(--sea)"/>` : "") +
  M.areas.map(region).join("") +
  (M.park ? `<path d="${M.park}" fill="var(--park)"/>` : "") +
  (I ? `<rect x="${I.x}" y="${I.y}" width="${I.w}" height="${I.h}" fill="var(--land)"/><path d="${I.water}" fill="var(--sea)"/>${I.areas.map(region).join("")}<rect class="inset" x="${I.x}" y="${I.y}" width="${I.w}" height="${I.h}"/>${I.areas.map(areaLabel).join("")}<text x="${I.x + I.w - 7}" y="${I.y + I.h - 7}" fill="var(--blue)" text-anchor="end">${esc(I.note)}</text>` : "") +
  M.labels.map(([t, la, lo, c, r]) => { const [x, y] = P(la, lo); return `<text x="${x}" y="${y}" fill="var(--${c})" text-anchor="${r ? "end" : "middle"}"${r ? ` transform="rotate(${r} ${x} ${y})"` : ""}>${esc(t)}</text>`; }).join("") +
  M.areas.map(areaLabel).join("") + shown.map(pin).join("");

const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const svg = $("#map");
// Filter the list, menu, and pins by type; "Near me" swaps the neighborhoods for one list, closest first.
let f = "", nearby = null;
const nearBtn = $(".nearbtn"), nearMsg = $(".nearmsg"), nearList = $(".nearlist");
const apply = () => {
  const ok = types => !f || types.includes(f);
  $$(".filters [data-f]").forEach(x => x.setAttribute("aria-pressed", x.dataset.f === f));
  $$("[data-t]").forEach(d => d.hidden = !ok(d.dataset.t.split(" ")));
  $$("section").forEach(s => { s.hidden = !$("[data-t]:not([hidden])", s); $(`nav.scroll a[href="#${s.id}"]`).hidden = s.hidden; });
  $(".extras").hidden = !!nearby || $(".extras section").hidden;
  $("#secs").hidden = !!nearby; nearList.hidden = !nearby;
  if ($(".turia")) $(".turia").hidden = !!nearby || !ok(["sights"]);
  $$("li", nearList).forEach(li => { const p = places[li.dataset.p]; li.hidden = !ok(p.extra ? p.types : kinds[p.k]); });
  $$(".pin").forEach(p => p.classList.toggle("off", !ok(kinds[p.dataset.k])));
  document.body.classList.toggle("filtered", !!f);
  here = null; track(); edge();
};
$(".filters").addEventListener("click", e => {
  const b = e.target.closest("[data-f]"); if (b) { f = b.dataset.f; apply(); }
});
// Near me. The location is used here in the page and never sent anywhere.
const say = (t, again) => { nearMsg.innerHTML = esc(t) + (again ? ` <button type="button">${again}</button>` : ""); nearMsg.hidden = !t; };
const meters = ([a, o], [c, d]) => {
  const r = Math.PI / 180, h = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - o) * r / 2) ** 2;
  return 12742000 * Math.asin(Math.sqrt(h));
};
// Streets are longer than a straight line, so walking time allows 30% extra at 80 m a minute.
const far = m => (m < 950 ? Math.max(10, Math.round(m / 10) * 10) + " m" : (m / 1000).toFixed(m < 9950 ? 1 : 0) + " km") + (m < 2500 ? `, about ${Math.max(1, Math.round(m * 1.3 / 80))} min on foot` : "");
const nearOff = () => {
  if (!nearby) return;
  nearby.forEach(({li, mark}) => { $(".dist", li).remove(); li.hidden = false; mark.replaceWith(li); });
  nearby = null; $("#me")?.remove(); nearBtn.setAttribute("aria-pressed", "false"); say(""); apply();
};
const nearOn = ({coords: c}) => {
  const me = [c.latitude, c.longitude];
  nearOff();
  const list = places.map((p, i) => {
    const d = p.spots.map(s => meters(me, s)), m = Math.min(...d);
    return {li: $(`li[data-p="${i}"]`), m, nm: p.names[d.indexOf(m)]};
  }).sort((a, b) => a.m - b.m);
  if (list[0].m > 30000) return say(`You're about ${Math.round(list[0].m / 1000).toLocaleString("en-US")} km from ${G.city}. Try this again once you're there!`);
  list.forEach(x => {
    x.mark = document.createComment(""); x.li.before(x.mark); nearList.append(x.li);
    x.li.lastElementChild.insertAdjacentHTML("beforeend", `<span class="dist">${x.nm ? esc(x.nm) + ": " : ""}${far(x.m)}</span>`);
  });
  nearby = list; nearBtn.setAttribute("aria-pressed", "true");
  const pt = {la: me[0], lo: me[1]}, inn = I && inside(I, pt) && !inside(M, pt);
  if (inn || inside(M, pt)) {
    const [x, y] = (inn ? Q : P)(...me);
    svg.insertAdjacentHTML("beforeend", `<g id="me"><title>You are here</title><circle cx="${x}" cy="${y}" r="13"/><circle cx="${x}" cy="${y}" r="6.5"/></g>`);
  }
  say("Closest first. Your location stays on your device.", "Update"); apply();
};
const locate = () => {
  say("Finding you…");
  navigator.geolocation.getCurrentPosition(nearOn, e => { nearOff(); say(e.code === 1
    ? "Location is turned off for this page. Allow it in your browser's settings, or open the guide in Safari or Chrome if you're inside another app."
    : "Couldn't find your location. Try again in a moment."); }, {enableHighAccuracy: true, timeout: 15000, maximumAge: 30000});
};
nearBtn?.addEventListener("click", () => nearby ? nearOff() : locate());
nearMsg.addEventListener("click", e => { if (e.target.closest("button")) locate(); });
// Neighborhood links (menu and map) go back to the usual layout.
document.addEventListener("click", e => {
  const a = nearby && e.target.closest('a[href^="#"]');
  if (a && G.sections.concat(G.extras).some(s => "#" + s.id === a.getAttribute("href"))) nearOff();
}, true);
// Menu: fade the edge while there is more to scroll, and mark the neighborhood on screen.
const nav = $("nav.scroll"), row = $("div", nav);
const edge = () => nav.classList.toggle("more", row.scrollLeft + row.clientWidth < row.scrollWidth - 4);
row.addEventListener("scroll", edge, {passive: true}); addEventListener("resize", edge); edge();
let here;
const track = () => {
  const s = $$("section").filter(s => s.offsetParent && s.getBoundingClientRect().top < 140).pop();
  if (s === here) return;
  here = s;
  $$("[aria-current]", nav).forEach(a => a.removeAttribute("aria-current"));
  const a = s && $(`a[href="#${s.id}"]`, nav);
  if (a) a.setAttribute("aria-current", "location");
  row.scrollLeft = a ? a.offsetLeft - parseFloat(getComputedStyle(row).paddingLeft) : 0;
};
addEventListener("scroll", track, {passive: true}); track();
// Full-screen map on phones: the same drawing, moved into a dialog where it can be panned.
const small = matchMedia("(max-width:760px)"), home = svg.parentNode;
const dlg = document.createElement("dialog"); dlg.className = "mapdlg"; dlg.setAttribute("aria-label", "Map");
dlg.innerHTML = `<div class="bar"><span>Drag to look around. Tap a number to see it in the list.</span><button type="button">Close</button></div><div class="map"></div>`;
document.body.append(dlg);
const shut = () => { home.append(svg); if (dlg.open) dlg.close(); };
const open = () => {
  const box = $(".map", dlg); box.append(svg); dlg.showModal();
  const c = M.center || [M.w / 2, M.h / 2], k = svg.getBoundingClientRect().width / M.w;
  box.scrollTo(c[0] * k - box.clientWidth / 2, c[1] * k - box.clientHeight / 2);
};
$("button", dlg).addEventListener("click", shut); dlg.addEventListener("close", shut);
$(".mapbtn").addEventListener("click", open);
$(".tomap").addEventListener("click", e => { if (small.matches) { e.preventDefault(); open(); } });
svg.addEventListener("click", e => {
  if (!dlg.open) { if (small.matches) { e.preventDefault(); open(); } return; }
  const a = e.target.closest("a"); if (!a) return;
  e.preventDefault(); const id = a.getAttribute("href"); shut();
  location.hash = id; $(id).scrollIntoView({behavior: "instant"});
});
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
