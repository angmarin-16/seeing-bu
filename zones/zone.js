// Renders a zone's page from window.PLACES and window.ZONES (../places.js), using <body data-zone="…">:
// the zone's name and pitch, a little dial of its stops around Marsh Plaza, then its lessons, nearest first,
// and a push on to the next zone.
(() => {
  const all = window.PLACES;
  const z = +document.body.dataset.zone;
  const Z = window.ZONES[z];
  const next = window.ZONES[z + 1], prev = window.ZONES[z - 1];
  const mine = all.map((s, i) => ({ s, i })).filter(({ s }) => s.zone === z);
  const first = mine[0].i + 1, last = mine[mine.length - 1].i + 1;

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = n => String(n).padStart(2, "0");
  const dms = (v, pos, neg) => {
    const a = Math.abs(v), d = Math.floor(a), m = Math.floor((a - d) * 60), s = Math.round(((a - d) * 60 - m) * 60);
    return `${d}°${pad(m)}′${pad(s)}″${v >= 0 ? pos : neg}`;
  };
  const coords = ([lat, lng]) => `${dms(lat, "N", "S")} ${dms(lng, "E", "W")}`;

  // ---- the dial: every stop by bearing and distance from Marsh Plaza (square-root scale, so the close ones
  // don't pile up in the middle). This zone's band is shaded and its stops are links; the others are faint dots. ----
  const R = 190, MAX = 4; // radius in svg units, miles at the rim
  const rad = mi => Math.sqrt(Math.min(mi, MAX) / MAX) * R;
  const H = window.MARSH_PLAZA;
  const xy = at => {
    const dx = (at[1] - H[1]) * Math.cos(H[0] * Math.PI / 180), dy = at[0] - H[0];
    const len = Math.hypot(dx, dy) || 1, r = rad(window.distanceKm(H, at) * 0.621371);
    return [dx / len * r, -dy / len * r];
  };
  const band = [[0, 1], [1, 2], [2, MAX]][z - 1].map(rad);
  const circle = r => `M${-r},0a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0`;
  const dial = `
    <figure class="dial" data-reveal style="--d:.2s">
      <svg viewBox="-215 -215 430 430" role="group" aria-labelledby="dial-cap">
        <g aria-hidden="true">
          <path class="band" d="${circle(band[1])} ${band[0] ? circle(band[0]) : ""}"/>
          <line class="axis" x1="-200" y1="0" x2="200" y2="0"/><line class="axis" x1="0" y1="-200" x2="0" y2="200"/>
          ${[1, 2, 3].map(mi => `<circle class="ring" r="${rad(mi).toFixed(1)}"/><text class="rl" x="4" y="${(-rad(mi) - 4).toFixed(1)}">${mi} MI</text>`).join("")}
          <text class="compass" x="0" y="-202" text-anchor="middle">N</text>
          <text class="home" x="0" y="7" text-anchor="middle">★</text>
          ${all.filter(s => s.zone !== z).map(s => { const [x, y] = xy(s.at); return `<circle r="3.5" fill="#B9AC97" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}"/>`; }).join("")}
        </g>
        ${mine.map(({ s, i }) => {
          const [x, y] = xy(s.at);
          return `<a href="#${s.id}" aria-label="Lesson ${i + 1}: ${esc(s.name)}, ${s.mi.toFixed(1)} miles from Marsh Plaza">
            <circle class="dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16"/>
            <text x="${x.toFixed(1)}" y="${(y + 6).toFixed(1)}" text-anchor="middle">${i + 1}</text></a>`;
        }).join("")}
      </svg>
      <figcaption id="dial-cap" class="small-caps">Where they are, from ★ Marsh Plaza. North is up.</figcaption>
    </figure>`;

  const BADGES = { 0: "start here" };
  const lesson = ({ s, i }) => {
    const href = `../places/${s.id}.html`;
    const ph = s.photos[0];
    return `
      <article class="lesson z${s.zone}" id="${s.id}" aria-labelledby="h-${s.id}">
        <div class="txt">
          <span class="no" data-reveal aria-hidden="true">(${pad(i + 1)})</span>
          <p class="meta small-caps" data-reveal style="--d:.05s"><span>Lesson ${i + 1} of ${all.length}</span><span>${coords(s.at)}</span><span>${s.mi.toFixed(1)} mi from Marsh Plaza</span></p>
          <h2 id="h-${s.id}" data-reveal style="--d:.1s"><a href="${href}">${esc(s.name)}</a></h2>
          <p class="skill" data-reveal style="--d:.15s">${esc(s.lesson || window.PLACE_KINDS[s.kind])}</p>
          <p class="look" data-reveal style="--d:.2s"><b>Look for</b>${esc(s.look || s.note)}</p>
          <a class="btn" href="${href}" data-reveal style="--d:.25s">Explore<span class="sr-only"> ${esc(s.name)}</span> <span aria-hidden="true">→</span></a>
        </div>
        <a class="pic" href="${href}" tabindex="-1" aria-hidden="true">
          <figure data-speed="-.06">
            <div class="img" data-reveal="wipe">${ph ? `<img src="../${esc(ph.src)}" alt="" loading="lazy" data-speed=".05">` : ""}</div>
            ${ph && ph.caption ? `<figcaption>${esc(ph.caption)}</figcaption>` : ""}
          </figure>
          ${BADGES[i] ? `<span class="badge">${BADGES[i]}</span>` : ""}
        </a>
      </article>`;
  };

  const onward = next
    ? `<a href="${next.slug}.html" class="z${z + 1}"><span class="small-caps">Next zone · ${esc(next.range)}</span><strong>${esc(next.name)} →</strong></a>`
    : `<a href="../index.html"><span class="small-caps">That’s all three zones. Show-off.</span><strong>Back to the map →</strong></a>`;

  document.getElementById("app").innerHTML = `
    <header class="bar small-caps">
      <a href="../index.html#zones">← All zones</a>
      <span class="title">The Seeing BU Guidebook</span>
      <button type="button" class="motion">Pause motion</button>
    </header>

    <main id="main" tabindex="-1">
      <section class="zhero" aria-labelledby="zone-h">
        <div>
          <p class="over small-caps" data-reveal><b>Zone of influence</b><span>${esc(Z.range)} of campus</span><span>Lessons ${first}–${last}</span></p>
          <h1 id="zone-h" data-reveal style="--d:.05s">${esc(Z.name)}</h1>
          <p class="pace" data-reveal style="--d:.1s">${esc(Z.pace)}</p>
          <p class="blurb" data-reveal style="--d:.15s">${esc(Z.blurb)}</p>
          <nav aria-label="Lessons in ${esc(Z.name)}">
            <ul class="jump" data-reveal style="--d:.2s">
              ${mine.map(({ s, i }) => `<li><a href="#${s.id}"><b>${i + 1}</b>${esc(s.name)}</a></li>`).join("")}
            </ul>
          </nav>
        </div>
        ${dial}
      </section>

      <div class="ticker" aria-hidden="true"><div class="track" data-ticker="1"></div></div>

      <div class="lessons-list">
        ${mine.map(lesson).join("")}
      </div>

      <nav class="onward" aria-label="Other zones">
        ${onward}
        ${prev ? `<a class="back" href="${prev.slug}.html">← Back to ${esc(prev.name)}</a>` : `<a class="back" href="../index.html#zones">← All zones</a>`}
      </nav>
    </main>`;

  // arriving from a place's page (…#esplanade): show its lesson straight away and mark it
  const back = document.getElementById(location.hash.slice(1));
  if (back && back.classList.contains("lesson")) {
    back.classList.add("hot");
    back.querySelectorAll("[data-reveal]").forEach(r => r.classList.add("in"));
    requestAnimationFrame(() => back.scrollIntoView());
  }
})();
