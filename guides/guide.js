// Shared by every city guide. Reads window.GUIDE (each city's data.js) and draws the page.
// A change here affects all cities; run guides/build.py afterwards to refresh versions and PDFs.
(() => {
const G = window.GUIDE, V = window.GUIDE_VERSION || "", M = G.map;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const maps = q => /^https?:/.test(q) ? q : "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q + " " + G.city);
const link = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;

// Places. Numbers run through the whole list and match the map; extras get a star instead.
let n = 0; const pins = [], seen = {};
const item = ([nm, txt, tip, la, lo, url, chk, book, same], extra) => {
  const names = Array.isArray(nm) ? nm : [[nm, url || nm]], label = names.map(x => x[0]).join(", ");
  const k = extra ? "★" : same ? seen[same] : ++n, id = extra || same ? "" : ` id="i${k}"`;
  if (!extra && !same) {
    seen[label] = k;
    (Array.isArray(la) ? la : la ? [[la, lo]] : []).forEach(([a, o]) => pins.push({k, nm: label, la: a, lo: o, id: "i" + k}));
  }
  const title = names.map(([t, u], i) => (i ? (i === names.length - 1 ? (names.length > 2 ? ", and " : " and ") : ", ") : "") + `<b>${link(maps(u || t), t)}</b>`).join("");
  return `<li${id}><span class="n${extra ? " x" : ""}">${k}</span><span>${title}${txt ? " — " + esc(txt) : ""}` +
    (chk ? `<span class="chk">${esc(chk === 1 ? "check it's open" : chk)}</span>` : "") +
    (tip || book ? `<span class="tip">${esc(tip)}${book ? " " + link(book, "Book online") : ""}</span>` : "") + `</span></li>`;
};
const sec = (s, extra) => `<section id="${s.id}"><h2>${esc(s.name)}</h2><p class="sub">${esc(s.sub)}</p><div class="cols">` +
  s.groups.map(([g, items]) => `<div><h3>${esc(g)}</h3><ul>${items.map(i => item(i, extra)).join("")}</ul></div>`).join("") + `</div></section>`;
const secs = G.sections.map(s => sec(s)).join(""), extras = sec(G.extras, true);

document.body.innerHTML = `<header class="hero"><div class="in">
<div>
<h1>${esc(G.title)}</h1>
<p>${esc(G.intro)}</p>
<p class="ck">${esc(G.checked)} Tap any name to open it in Google Maps; the numbers match the map.</p>
<a class="pdf" href="${G.pdf}${V ? "?v=" + V : ""}" download="${esc(G.title.replace(/'/g, "").replace(/ /g, "-"))}.pdf">Download as PDF</a>
</div>
<div class="map" aria-label="Schematic map of ${esc(G.city)} with numbered pins"><svg id="map" viewBox="0 0 ${M.w} ${M.h}" role="img"></svg></div>
</div></header>
<nav class="scroll" aria-label="Neighborhoods">${G.sections.map(s => `<a href="#${s.id}">${esc(s.short || s.name)}</a>`).join("")}<a href="#${G.extras.id}">Extras</a></nav>
<main>${G.highlight ? `<div class="turia"><h2>${esc(G.highlight.title)}</h2><p>${esc(G.highlight.text)}</p></div>` : ""}<div id="secs">${secs}</div></main>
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
// Nudge crowded pins apart so every number stays readable.
const gap = M.gap || 19;
for (let t = 0; t < 60; t++) shown.forEach((a, i) => shown.slice(i + 1).forEach(b => {
  if (!a.in !== !b.in) return;
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .01, m = (gap - d) / 2;
  if (m > 0) { a.x -= dx / d * m; a.y -= dy / d * m; b.x += dx / d * m; b.y += dy / d * m; }
}));
const pts = a => a.map(c => c.map(v => v.toFixed(1)).join(",")).join(" ");
const color = id => { const i = G.sections.findIndex(s => s.id === id); return G.sections[i].color || i % 8 + 1; };
const region = ([id, , , , d]) => `<a href="#${id}" tabindex="-1" aria-hidden="true"><path class="area a${color(id)}" d="${d}"/></a>`;
const areaLabel = ([, x, y, lines]) => `<text class="ar" x="${x}" y="${y}" text-anchor="middle">${lines.map((l, i) => `<tspan x="${x}" dy="${i ? "1.1em" : 0}">${esc(l)}</tspan>`).join("")}</text>`;
const pin = p => `<a href="#${p.id}" aria-label="${esc(p.nm)}"><title>${esc(p.nm)}</title><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="8.5" fill="var(--or)" stroke="var(--land)" stroke-width="2"/><text x="${p.x.toFixed(1)}" y="${(p.y + 4).toFixed(1)}" text-anchor="middle" fill="#fff">${p.k}</text></a>`;
document.getElementById("map").innerHTML =
  `<rect width="${M.w}" height="${M.h}" fill="var(--land)"/>` +
  (M.coast ? `<polygon points="${pts(M.coast.map(c => P(...c)).concat(M.coastEnd))}" fill="var(--sea)"/>` : "") +
  (M.water ? `<path d="${M.water}" fill="var(--sea)"/>` : "") +
  M.areas.map(region).join("") +
  (M.park ? `<path d="${M.park}" fill="var(--park)"/>` : "") +
  (I ? `<rect x="${I.x}" y="${I.y}" width="${I.w}" height="${I.h}" fill="var(--land)"/><path d="${I.water}" fill="var(--sea)"/>${I.areas.map(region).join("")}<rect class="inset" x="${I.x}" y="${I.y}" width="${I.w}" height="${I.h}"/>${I.areas.map(areaLabel).join("")}<text x="${I.x + I.w - 7}" y="${I.y + I.h - 7}" fill="var(--blue)" text-anchor="end">${esc(I.note)}</text>` : "") +
  M.labels.map(([t, la, lo, c, r]) => { const [x, y] = P(la, lo); return `<text x="${x}" y="${y}" fill="var(--${c})" text-anchor="${r ? "end" : "middle"}"${r ? ` transform="rotate(${r} ${x} ${y})"` : ""}>${esc(t)}</text>`; }).join("") +
  M.areas.map(areaLabel).join("") + shown.map(pin).join("");
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
