// Shared by the home page and the zone pages: the motion switch, the tickers, reveal-on-scroll, the floating
// photos, and the dark closing page. Load it after the page has built its content.
// <html data-root="../"> on pages one folder down, so links back to the guide's root still work.
(() => {
  const html = document.documentElement;
  html.lang = html.lang || "en";
  html.classList.add("js");
  const root = html.dataset.root || "";

  // ---- motion: off if the device asks for less motion, or if the reader pressed "Pause motion" (remembered) ----
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let still = false;
  try { still = localStorage.getItem("seeing-motion") === "off"; } catch (e) {}
  const SITE = window.SITE = { moving: () => !reduce && !still };
  const buttons = () => document.querySelectorAll(".motion");
  const paint = () => {
    html.classList.toggle("still", still);
    buttons().forEach(b => {
      b.toggleAttribute("data-paused", still);
      b.textContent = still ? "Play motion" : "Pause motion";
    });
  };

  // ---- the closing page, the same everywhere ----
  const end = document.querySelector("footer.end");
  if (end) end.innerHTML = `
    <div class="inner">
      <h2 data-reveal>Now go<br>outside<span>we’ll wait. we’re a website. we’re good at waiting.</span></h2>
      <div data-reveal style="--d:.15s">
        <h3 class="small-caps">Looking for actual information?</h3>
        <p>This guide is bad at facts on purpose. For trails, maps and the real names of things, try
          the <a href="https://www.emeraldnecklace.org/" target="_blank" rel="noopener">Emerald Necklace Conservancy<span class="sr-only"> (opens in a new tab)</span></a> for paths and park maps,
          <a href="https://www.inaturalist.org/" target="_blank" rel="noopener">iNaturalist<span class="sr-only"> (opens in a new tab)</span></a> for naming plants and animals,
          and <a href="https://merlin.allaboutbirds.org/" target="_blank" rel="noopener">Merlin<span class="sr-only"> (opens in a new tab)</span></a> for birds by their songs.</p>
        <h3 class="small-caps">Putting up signs?</h3>
        <p>Every lesson has a QR sign, sized for letter paper. <a href="${root}signs.html">Print the signs →</a></p>
      </div>
    </div>
    <div class="base small-caps">
      <span>The Seeing BU Guidebook · Issue 01 · Fall 2026</span>
      <button type="button" class="motion">Pause motion</button>
      <span>Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap<span class="sr-only"> (opens in a new tab)</span></a> contributors</span>
    </div>
    <div class="ticker" aria-hidden="true"><div class="track" data-ticker="-1"></div></div>`;

  buttons().forEach(b => b.addEventListener("click", () => {
    still = !still;
    try { localStorage.setItem("seeing-motion", still ? "off" : "on"); } catch (e) {}
    paint();
    dispatchEvent(new Event("motionchange"));
  }));
  paint();

  // ---- tickers (decorative, hidden from screen readers) ----
  const WORDS = ["Look up", "Put your phone away", "Eleven lessons", "Zero quizzes", "The trees were here first", "Stand still", "Watch one thing", "Stay"];
  document.querySelectorAll(".track").forEach(t => {
    const run = WORDS.map(w => `<span>${w}<i>★</i></span>`).join("");
    t.innerHTML = run + run + run;
  });

  // ---- reveal on scroll ----
  // a wiped-in photo starts fully clipped, which hides it from the observer, so its frame is watched instead
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    e.target.querySelectorAll('[data-reveal="wipe"]').forEach(n => n.classList.add("in"));
    io.unobserve(e.target);
  }), { rootMargin: "0px 0px -8% 0px", threshold: .12 });
  document.querySelectorAll("[data-reveal]").forEach(n => io.observe(n.dataset.reveal === "wipe" ? n.parentElement : n));
  // anything that gets keyboard focus shows at once, so a focused link is never invisible
  addEventListener("focusin", e => {
    const n = e.target.closest("[data-reveal]");
    if (n) n.classList.add("in");
    e.target.querySelectorAll?.("[data-reveal]").forEach(r => r.classList.add("in"));
  });

  // ---- scroll-linked motion: photos float, the tickers run (faster, and with the scroll's direction) ----
  const floaters = [...document.querySelectorAll("[data-speed]")];
  const tickers = [...document.querySelectorAll(".track")].map(t => ({ t, dir: +t.dataset.ticker, x: 0 }));
  let lastY = scrollY, vel = 0, sign = 1;
  function frame() {
    const y = scrollY, vh = innerHeight;
    vel = vel * .9 + (y - lastY) * .1;
    if (Math.abs(y - lastY) > .5) sign = y > lastY ? 1 : -1;
    lastY = y;
    if (SITE.moving()) {
      floaters.forEach(n => {
        const r = n.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const off = (r.top + r.height / 2 - vh / 2) * +n.dataset.speed;
        n.style.transform = n.tagName === "IMG" ? `scale(1.12) translateY(${off}px)` : `translateY(${off}px)`;
      });
      tickers.forEach(k => {
        const w = k.t.scrollWidth / 3;
        k.x -= (0.6 + Math.min(Math.abs(vel), 40) * .25) * sign * k.dir;
        k.x = ((k.x % w) - w) % w;
        k.t.style.transform = `translateX(${k.x}px)`;
      });
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  addEventListener("motionchange", () => {
    if (SITE.moving()) return;
    floaters.forEach(n => n.style.transform = n.tagName === "IMG" ? "scale(1.12)" : "");
  });
})();
