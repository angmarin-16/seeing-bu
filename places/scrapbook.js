// Renders a place's pages from window.PLACES (../places.js), using <body data-place="…">.
// Built around Dillard's "Seeing", as one lesson in a sequence for new students: the top of the page is everything
// you need before you go (the lesson, one thing to look for, how to get there), then a recording to press play on
// once you're there and a pause to put the phone away. Below that is for afterwards: a collage of photos and video
// joined by a hand-drawn line, what other students noticed, and this place's QR code for its printed sign.
(() => {
  const all = window.PLACES;
  const i = all.findIndex(p => p.id === document.body.dataset.place);
  const p = all[i];
  const prev = all[(i - 1 + all.length) % all.length];
  const next = all[(i + 1) % all.length];
  const num = i + 1;
  const km = window.distanceKm(window.MARSH_PLAZA, p.at);
  const folio = 4 + i * 4; // page numbers, as if each place were a few pages of the issue
  const kind = window.PLACE_KINDS[p.kind];

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const media = src => "../" + src; // media paths in places.js are relative to the guide's root
  const pad = n => String(n).padStart(2, "0");

  const img = (ph, k) =>
    `<button type="button" class="ph" data-photo="${k}" aria-label="Enlarge photo${ph.caption ? ": " + esc(ph.caption) : ""}"><img src="${esc(media(ph.src))}" alt="${esc(ph.alt || ph.caption || p.name)}" loading="lazy"></button>`;
  const tag = text => text ? `<figcaption><span class="tag">${esc(text)}</span></figcaption>` : "";

  const hero = p.photos[0]
    ? `<figure class="hero">${img(p.photos[0], 0)}${tag(p.photos[0].caption)}</figure>`
    : `<figure class="hero"><div class="slot">Photo pending</div></figure>`;

  // the collage: every photo after the first, with the video slipped in second
  const stops = p.photos.slice(1).map((ph, k) => ({ html: `${img(ph, k + 1)}${tag(ph.caption)}` }));
  if (p.video) {
    let still = false;
    try { still = localStorage.getItem("seeing-motion") === "off"; } catch (e) {} // "Pause motion" on the guide's other pages
    const ambient = p.video.loop && !still && !matchMedia("(prefers-reduced-motion: reduce)").matches; // short clips play silently on repeat
    stops.splice(Math.min(1, stops.length), 0, {
      video: true,
      html: `<video controls playsinline preload="metadata"${ambient ? " autoplay muted loop" : ""}${p.video.poster ? ` poster="${esc(media(p.video.poster))}"` : ""} src="${esc(media(p.video.src))}"></video>${tag(p.video.caption)}`,
    });
  }
  const collage = stops.length
    ? `<div class="stops">${stops.map((s, k) => `<figure class="stop${s.video ? " film" : ""}"><span class="num">${k + 1}</span>${s.html}</figure>`).join("")}</div>
       <svg class="trail" aria-hidden="true"><defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 L8 5 L1 9" fill="none" stroke="currentColor" stroke-width="1.4"/></marker></defs></svg>`
    : `<p class="empty">More photos of ${esc(p.name)} coming soon. Or go take your own, honestly.</p>`;

  // a rough walking time: straight-line distance, a little extra for streets, at 3 mph, to the nearest 5 minutes
  const walk = p.mi <= 2 ? Math.max(5, Math.round(p.mi * 1.25 * 20 / 5) * 5) : 0;
  const getThere = [p.t, walk ? `about ${walk} min on foot` : ""].filter(Boolean).join(" · ");

  const look = p.look
    ? `<div class="look"><span class="cue">Look for</span><p>${esc(p.look)}</p></div>`
    : `<div class="look"><span class="cue">Look for</span><p class="empty">One thing to look for at ${esc(p.name)}, coming soon.</p></div>`;

  // the recording to play on arrival: a reading, the place's own sounds, or music
  const KINDS = { voice: "Someone reading to you", sound: "What it sounds like here", music: "A soundtrack, for drama" };
  const listen = p.audio
    ? `<div class="listen"><span class="cue">${esc(KINDS[p.audio.kind] || "Listen")}</span>
         ${p.audio.title ? `<p class="what">${esc(p.audio.title)}</p>` : ""}
         <audio controls preload="none" src="${esc(media(p.audio.src))}" aria-label="${esc(p.audio.title || KINDS[p.audio.kind] || "Recording")}"></audio>
         ${p.audio.credit ? `<p class="credit">${esc(p.audio.credit)}</p>` : ""}
         ${p.audio.transcript ? `<details><summary>Read it instead (transcript)</summary><p>${esc(p.audio.transcript)}</p></details>` : ""}
         <p class="hint">Keeps playing with your screen off. That’s a hint.</p></div>`
    : `<div class="listen soon"><span class="cue">Listen</span><p class="what">There’s supposed to be a recording here. It’s coming. Enjoy the silence, which is sort of the point anyway.</p></div>`;

  const form = window.photoFormUrl(p);

  const voices = p.voices.length
    ? `<div class="said">${p.voices.map(v => `<blockquote><p>${esc(v.text)}</p><cite>${esc(v.who || "A BU student")}</cite></blockquote>`).join("")}</div>`
    : `<p class="empty">Nobody’s written about ${esc(p.name)} yet. Go notice one thing and tell us what it was. Low bar, we know.</p>`;

  document.title = `${p.name} · The Seeing BU Guidebook`;
  document.body.classList.add(`z${p.zone}`); // the title takes its zone's green
  document.getElementById("app").innerHTML = `
    <header class="bar">
      <a href="../zones/${window.ZONES[p.zone].slug}.html#${p.id}">← ${esc(window.ZONES[p.zone].name)}</a>
      <span class="issue">The Seeing BU Guidebook · Lesson ${pad(num)} of ${pad(all.length)}</span>
      <nav class="pager" aria-label="Other places">
        <a href="${prev.id}.html" aria-label="Previous: ${esc(prev.name)}">← <span class="label">${esc(prev.name)}</span></a>
        <a href="${next.id}.html" aria-label="Next: ${esc(next.name)}"><span class="label">${esc(next.name)}</span> →</a>
      </nav>
    </header>

    <main id="main" tabindex="-1">
    <section class="spread">
      <div class="leaf l">
        <p class="kicker"><span class="num" aria-hidden="true">${num}</span><span class="zn">Lesson ${num} of ${all.length}</span><span>${window.ZONES[p.zone].name} · ${esc(kind)} · ${esc(p.where)}</span></p>
        <h1>${esc(p.name)}</h1>
        ${p.lesson ? `<p class="skill">${esc(p.lesson)}</p>` : ""}
        ${look}
        ${p.practice ? `<div class="practice"><span class="cue">Homework</span><p>${esc(p.practice)}</p></div>` : ""}
        <div class="lens"><span class="cue">For the record</span><p>${esc(p.note)}</p></div>
        <dl class="facts">
          ${getThere ? `<div><dt>Getting there</dt><dd>${esc(getThere)}</dd></div>` : ""}
          ${p.heads ? `<div><dt>Honestly</dt><dd>${esc(p.heads)}</dd></div>` : ""}
          <div><dt>From Marsh Plaza</dt><dd>${p.mi.toFixed(1)} mi / ${km.toFixed(1)} km · ${window.ZONES[p.zone].range.toLowerCase()}</dd></div>
        </dl>
        <span class="folio">${pad(folio)}</span>
      </div>
      <div class="leaf r">
        ${hero}
        <span class="folio">${pad(folio + 1)}</span>
      </div>
    </section>

    <section class="pocket">
      ${listen}
      <p class="go">${p.audio ? "Press play, or don’t. Pocket the phone. Go look at the thing." : "That’s it. That’s the whole lesson. Phone away, go find it."}</p>
      <p class="after">The rest of this page will still be here when you get back. Promise.</p>
    </section>

    <section class="collage" aria-label="Photos and video">
      <h2>Seen at ${esc(p.name)}</h2>
      ${collage}
    </section>

    <article class="notes">
      <h2>What people noticed</h2>
      ${voices}
    </article>

    <section class="yours" aria-labelledby="yours-h">
      <h2 id="yours-h">Your turn</h2>
      <div>
        <p class="lede">Saw something at ${esc(p.name)}? Send us the photo, and one sentence about what you noticed.</p>
        <p>The good ones end up on this page, with your name if you want it. We look at everything before it goes up, so please: no strangers’ faces, and only friends who said yes.</p>
        ${form ? `<a class="share" href="${esc(form)}" target="_blank" rel="noopener">Add your photo<span class="sr-only"> of ${esc(p.name)} (opens a Google Form in a new tab)</span> <span aria-hidden="true">↗</span></a>
        <p class="small">Opens a Google Form. You’ll need to be signed in to Google (your BU account works), and Google shows us the account’s name with the upload. We won’t put it on the site unless you type it in.</p>`
        : `<p class="share soon">Photo sharing opens soon. Keep taking pictures in the meantime.</p>`}
      </div>
    </section>
    </main>

    <footer class="next">
      <a href="${next.id}.html"><span class="kicker"><span class="num" aria-hidden="true">${(i + 1) % all.length + 1}</span>${i + 1 < all.length ? "Next lesson" : "Back to lesson one, overachiever"}</span><strong class="z${next.zone}">${esc(next.name)} →</strong></a>
      <div class="code">
        <div class="qr" id="qr" aria-hidden="true"></div>
        <p>This place’s QR code, for the signs. <a href="../signs.html#${p.id}">Print one →</a></p>
      </div>
    </footer>

    <dialog class="lightbox" id="lightbox" aria-label="Enlarged photo">
      <figure><img id="lb-img" alt=""><figcaption id="lb-cap"></figcaption></figure>
      <div class="controls"><button type="button" id="lb-prev">← Previous</button><button type="button" id="lb-close" autofocus>Close</button><button type="button" id="lb-next">Next →</button></div>
    </dialog>`;

  // ---- the line that joins the collage, stop to stop, redrawn whenever the layout moves ----
  const trail = document.querySelector(".trail");
  if (trail) {
    const box = trail.parentElement;
    const figs = [...box.querySelectorAll(".stop")];
    // where the segment from a rect's centre toward (tx, ty) leaves the rect, plus a small gap
    const exit = (r, tx, ty, gap) => {
      const cx = r.x + r.w / 2, cy = r.y + r.h / 2, dx = tx - cx, dy = ty - cy;
      const t = Math.min(Math.abs(r.w / 2 / dx) || Infinity, Math.abs(r.h / 2 / dy) || Infinity);
      const len = Math.hypot(dx, dy) || 1;
      return [cx + dx * t + dx / len * gap, cy + dy * t + dy / len * gap];
    };
    const draw = () => {
      const o = box.getBoundingClientRect();
      trail.setAttribute("viewBox", `0 0 ${o.width} ${o.height}`);
      trail.querySelectorAll("path.leg").forEach(n => n.remove());
      const rects = figs.map(f => {
        const b = f.querySelector(".ph, video").getBoundingClientRect();
        return { x: b.left - o.left, y: b.top - o.top, w: b.width, h: b.height };
      });
      for (let k = 1; k < rects.length; k++) {
        const a = rects[k - 1], b = rects[k];
        if (!a.w || !a.h || !b.w || !b.h) continue; // not laid out yet; drawn again once it loads
        const [ax, ay] = exit(a, b.x + b.w / 2, b.y + b.h / 2, 6);
        const [bx, by] = exit(b, a.x + a.w / 2, a.y + a.h / 2, 7);
        const len = Math.hypot(bx - ax, by - ay);
        if (len < 14) continue; // touching neighbours need no line
        const bow = (k % 2 ? 1 : -1) * len * .14;
        const qx = (ax + bx) / 2 - (by - ay) / len * bow, qy = (ay + by) / 2 + (bx - ax) / len * bow;
        const d = `M${ax.toFixed(1)},${ay.toFixed(1)} Q${qx.toFixed(1)},${qy.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`;
        const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
        n.setAttribute("class", "leg");
        n.setAttribute("d", d);
        n.setAttribute("marker-end", "url(#arrow)");
        trail.appendChild(n);
      }
    };
    new ResizeObserver(draw).observe(box);
    box.querySelectorAll("img, video").forEach(m => m.addEventListener(m.tagName === "IMG" ? "load" : "loadedmetadata", draw));
  }

  // ---- QR code for this place's sign: it opens the guide at this lesson ----
  if (window.qrcode) {
    const qr = qrcode(0, "M");
    qr.addData(window.scanUrl(p.id));
    qr.make();
    document.getElementById("qr").innerHTML = qr.createSvgTag({ cellSize: 3, margin: 0, scalable: true });
  }

  // ---- lightbox ----
  const photos = p.photos;
  const lb = document.getElementById("lightbox");
  let at = 0;
  const show = k => {
    at = (k + photos.length) % photos.length;
    const ph = photos[at];
    document.getElementById("lb-img").src = media(ph.src);
    document.getElementById("lb-img").alt = ph.alt || ph.caption || p.name;
    document.getElementById("lb-cap").textContent = ph.caption || "";
  };
  document.querySelectorAll("[data-photo]").forEach(b => b.addEventListener("click", () => { show(+b.dataset.photo); lb.showModal(); }));
  document.getElementById("lb-prev").addEventListener("click", () => show(at - 1));
  document.getElementById("lb-next").addEventListener("click", () => show(at + 1));
  document.getElementById("lb-close").addEventListener("click", () => lb.close());
  lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
  document.addEventListener("keydown", e => {
    if (!lb.open) return;
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });
  const multi = photos.length > 1;
  document.getElementById("lb-prev").hidden = !multi;
  document.getElementById("lb-next").hidden = !multi;
})();

