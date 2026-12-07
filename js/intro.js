/* ---------- koszorú az intróhoz, fényfüzér és tűzijáték a záráshoz ---------- */
{
  let s = 4242;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647,
    cols = ["#8fa283", "#7c9070", "#a9b89c", "#6d8463", "#b9c5ad"],
    fc = ["#f3d3cc", "#fbf3e4", "#e7b7b5", "#f6e2c8", "#efc4bc"];
  const G = {
    sun: `<path d="M-13 5a13 13 0 0 1 26 0"/><path d="M-19 5h38M-9 11q3-3 6 0t6 0t6 0"/><path d="M0-14v-4M-11-9l-3-3M11-9l3-3M-17-1h-4M17-1h4"/>`,
    balloon: `<ellipse cx="0" cy="-6" rx="9" ry="11"/><path d="M-7 3L-3 11M7 3L3 11M0-17v22"/><rect x="-4" y="11" width="8" height="5" rx="1"/>`,
    wheel: `<circle cx="0" cy="-4" r="13"/><circle cx="0" cy="-4" r="2"/><path d="M0-17v26M-13-4h26M-9-13l18 18M9-13l-18 18M0-4l-8 17M0-4l8 17M-13 13h26"/>`,
    bridge: `<path d="M-22 8h44M-12 8V-8M12 8V-8M-22 6Q-17-8-12-8Q0 8 12-8Q17-8 22 6"/><path d="M-20 8v-3M-6 8v-1M6 8v-1M20 8v-3"/><path d="M-26 12q3-3 6 0t6 0t6 0t6 0t6 0t6 0t6 0"/>`,
  };
  const mk = (k, ang, d) =>
    `<g transform="rotate(${ang}) translate(0 -218) rotate(${-ang})"><g class="bl" style="--d:${d}"><circle r="25" fill="#f7efe1" fill-opacity=".92" stroke="none"/><g fill="none" stroke="#a07c3e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" transform="scale(.9)">${G[k]}</g></g></g>`;
  let o = "";
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * 6.283,
      R = 226,
      big = i % 4 === 0;
    if (big) continue;
    o += `<circle cx="${(Math.cos(a) * R).toFixed(1)}" cy="${(Math.sin(a) * R).toFixed(1)}" r="1.2" fill="#c9a460" fill-opacity=".6"/>`;
  }
  $("#wreath").innerHTML =
    `<svg viewBox="-260 -260 520 520" aria-hidden="true"><defs><radialGradient id="halo"><stop offset="0" stop-color="#ffe3b8" stop-opacity=".55"/><stop offset=".62" stop-color="#ffd5b0" stop-opacity=".18"/><stop offset="1" stop-color="#ffd5b0" stop-opacity="0"/></radialGradient></defs><circle r="250" fill="url(#halo)"/><circle r="218" fill="none" stroke="#c9a460" stroke-width="1.2" stroke-opacity=".7"/><circle r="205" fill="none" stroke="#c9a460" stroke-width=".6" stroke-opacity=".5" stroke-dasharray="2 5"/>${o}${mk("sun", 0, 0)}${mk("balloon", 90, 4)}${mk("wheel", 180, 8)}${mk("bridge", 270, 12)}</svg>`;
  let lg = "",
    d = "";
  const n = 26;
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      x = 340 + t * 860,
      y = 10 + Math.sin(Math.PI * t) * 38;
    d += (i ? "L" : "M") + x.toFixed(0) + " " + y.toFixed(1);
    if (i && i < n)
      lg += `<circle class="gl" cx="${x.toFixed(0)}" cy="${(y + 5).toFixed(1)}" r="6" fill="#ffd98a" style="animation-delay:${(-r() * 3).toFixed(2)}s"/><circle cx="${x.toFixed(0)}" cy="${(y + 5).toFixed(1)}" r="2" fill="#fff0b8"/>`;
  }
  $("#end-lights").innerHTML =
    `<path d="${d}" fill="none" stroke="#8a7f6c" stroke-opacity=".7" stroke-width=".6"/>${lg}`;
  $("#fwk").innerHTML = [
    [110, 150, "#f2d08a", 0],
    [890, 110, "#e9c27a", 1.3],
  ]
    .map(
      ([cx, cy, c, dl]) =>
        `<g style="--dl:${dl}s" stroke="${c}" stroke-width="1.3" stroke-linecap="round">` +
        Array.from({ length: 14 }, (_, i) => {
          const a = (i / 14) * 6.283;
          return `<line x1="${(cx + Math.cos(a) * 18).toFixed(1)}" y1="${(cy + Math.sin(a) * 22).toFixed(1)}" x2="${(cx + Math.cos(a) * 72).toFixed(1)}" y2="${(cy + Math.sin(a) * 72).toFixed(1)}"/>`;
        }).join("") +
        `</g>`,
    )
    .join("");
}

window.LiftReady = true;
/* ---------- boríték ---------- */
const intro = $("#intro"),
  env = $("#env");
function openPage(instant) {
  intro.classList.add("out");
  setTimeout(
    () => {
      intro.hidden = true;
    },
    instant ? 0 : 900,
  );
  lockScroll(false);
  document.body.classList.add("open");
  setTimeout(() => window.bloomAll && bloomAll(), 300);
  try {
    sessionStorage.setItem("ka3-intro", "1");
  } catch {}
}
function showIntro() {
  scrollTo(0, 0);
  if (lenis) lenis.scrollTo(0, { immediate: true });
  document.body.classList.remove("open");
  intro.hidden = false;
  intro.classList.remove("out", "opening");
  lockScroll(true);
  [env, $("#flap"), $("#e-card"), $("#seal"), ...$$("#seal .h1,#seal .h2")].forEach((e) =>
    e.getAnimations().forEach((a) => a.cancel()),
  );
  $("#seal").style.opacity = "";
  opened = false;
}
let opened = false;
function openEnvelope() {
  if (opened) return;
  opened = true;
  Music.start();
  intro.classList.add("opening");
  env.style.setProperty("--tx", "0deg");
  env.style.setProperty("--ty", "0deg");
  if (REDUCED) {
    openPage(true);
    return;
  }
  {
    const sr = $("#seal").getBoundingClientRect();
    window.FX &&
      FX.burst(sr.left + sr.width / 2, sr.top + sr.height / 2, innerWidth < 700 ? 70 : 130);
    setTimeout(
      () => window.FX && FX.burst(innerWidth / 2, innerHeight / 2, innerWidth < 700 ? 60 : 110),
      4700,
    );
  }
  const E = "cubic-bezier(.3,.7,.2,1)",
    F = { fill: "forwards" };
  $("#seal .h1").animate(
    [
      { transform: "none", opacity: 1 },
      { transform: "translate(-14%,6%) rotate(-12deg)", opacity: 1, offset: 0.25 },
      { transform: "translate(-60%,340%) rotate(-70deg)", opacity: 0 },
    ],
    { duration: 900, easing: "cubic-bezier(.5,0,.8,.4)", ...F },
  );
  $("#seal .h2").animate(
    [
      { transform: "none", opacity: 1 },
      { transform: "translate(14%,6%) rotate(12deg)", opacity: 1, offset: 0.25 },
      { transform: "translate(70%,330%) rotate(80deg)", opacity: 0 },
    ],
    { duration: 900, easing: "cubic-bezier(.5,0,.8,.4)", ...F },
  );
  $("#seal .glint").animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, ...F });
  $("#flap").animate(
    [
      { transform: "translateZ(3px) rotateX(0deg)" },
      { transform: "translateZ(3px) rotateX(90deg)", offset: 0.5 },
      { transform: "translateZ(.4px) rotateX(90deg)", offset: 0.501 },
      { transform: "translateZ(.4px) rotateX(180deg)" },
    ],
    { duration: 1100, delay: 450, easing: "cubic-bezier(.45,0,.3,1)", ...F },
  );
  $("#e-card").animate(
    [
      { transform: "translateZ(1px) translateY(0)" },
      { transform: "translateZ(1px) translateY(-78%)" },
    ],
    { duration: 1000, delay: 1350, easing: E, ...F },
  );
  env.animate(
    [
      { transform: "rotateX(0deg) rotateY(0deg) translateY(0)" },
      { transform: "rotateX(-8deg) rotateY(0deg) translateY(6%)" },
    ],
    { duration: 1000, delay: 1350, easing: E, ...F },
  );
  // a kártya kiemelkedik, körbefordul, majd betölti a képernyőt
  setTimeout(() => {
    const card = $("#e-card"),
      r = card.getBoundingClientRect(),
      stage = intro;
    const fly = card.cloneNode(true);
    fly.id = "";
    fly.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;right:auto;bottom:auto;transform-style:preserve-3d;z-index:5;--w:${getComputedStyle(env.parentElement.parentElement).width}`;
    stage.append(fly);
    card.style.visibility = "hidden";
    const dy = innerHeight / 2 - (r.top + r.height / 2),
      sc = Math.min(1.25, (innerWidth * 0.9) / r.width);
    $(".env-stage").animate(
      [
        { transform: "none", opacity: 1 },
        { transform: "translateY(70vh) rotateX(50deg) rotateZ(-8deg)", opacity: 0 },
      ],
      { duration: 1100, easing: "cubic-bezier(.5,0,.9,.5)", ...F },
    );
    fly.animate(
      [
        { transform: "translateY(0) rotateY(0deg) scale(1)" },
        {
          transform: `translateY(${dy * 0.6}px) translateZ(120px) rotateY(-9deg) scale(${(1 + sc) / 2})`,
          offset: 0.5,
        },
        { transform: `translateY(${dy}px) rotateY(0deg) scale(${sc})` },
      ],
      { duration: 1500, easing: "cubic-bezier(.4,0,.2,1)", ...F },
    );
    setTimeout(() => {
      fly.animate(
        [
          { transform: `translateY(${dy}px) rotateY(0deg) scale(${sc})`, opacity: 1 },
          {
            transform: `translateY(${dy}px) rotateY(0deg) scale(${sc * 9})`,
            opacity: 1,
            offset: 0.8,
          },
          { transform: `translateY(${dy}px) rotateY(0deg) scale(${sc * 11})`, opacity: 0 },
        ],
        { duration: 1100, easing: "cubic-bezier(.6,0,.9,.4)", ...F },
      );
      fly
        .querySelectorAll(".c-in")
        .forEach((c) => c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, ...F }));
      setTimeout(() => {
        openPage(false);
        setTimeout(() => {
          fly.remove();
          card.style.visibility = "";
          $(".env-stage")
            .getAnimations()
            .forEach((a) => a.cancel());
        }, 950);
      }, 700);
    }, 2350);
  }, 2350);
}
// a leselkedő cica: kinéz a boríték mögül; ha közelítesz, lehúzza a fejét, és máshol bukkan fel
{
  const ic = $("#i-cat"),
    st = $(".env-stage");
  // a cica a boríték bármelyik szélén kikukucskálhat, a feje mindig kifelé néz (fent 0°, jobbra 90°, balra -90°, lent 180°); a doboz bal/felső helye a stage %-ában
  const SP = [
    [6, "t"],
    [28, "t"],
    [50, "t"],
    [72, "t"],
    [24, "l"],
    [52, "l"],
    [28, "r"],
    [62, "r"],
    [50, "b"],
    [72, "b"],
  ].map(([v, e], k) => ({
    k,
    e,
    v,
    w: e === "t" ? 0.125 : 0.0833,
    css:
      e === "t"
        ? [v + "%", "-23%", "0deg"]
        : e === "b"
          ? [v + "%", "89.1%", "180deg"]
          : e === "r"
            ? ["93.7%", v - 16.95 + "%", "90deg"]
            : ["-14.7%", v - 16.95 + "%", "-90deg"],
  }));
  let cur = SP[3],
    timer = 0,
    busy = false;
  // csak ott jelenik meg, ahol van hely: oldalt legalább ~40 px margó, alul a „Koppints…” szöveg/„Kihagyom” gomb fölött
  const roomOk = (sp) => {
    const r = st.getBoundingClientRect(),
      peek = r.width * 0.15 + 6;
    if (sp.e === "l" || sp.e === "r")
      return Math.min(r.left, innerWidth - r.right) >= Math.max(40, peek);
    if (sp.e === "b") {
      const b = $(".i-bot"),
        bt = b ? b.getBoundingClientRect().top : innerHeight;
      return bt - r.bottom >= peek && sp.v > 40;
    }
    return true;
  };
  const pick = () => {
    const L = SP.filter((sp) => sp !== cur && roomOk(sp));
    let t = L.reduce((a, sp) => a + sp.w, 0),
      x = Math.random() * t;
    for (const sp of L) {
      x -= sp.w;
      if (x <= 0) return sp;
    }
    return L[0];
  };
  const place = (sp) => {
    cur = sp;
    ic.style.transition = "none";
    ic.style.setProperty("--cx", sp.css[0]);
    ic.style.setProperty("--cy", sp.css[1]);
    ic.style.setProperty("--rot", sp.css[2]);
    void ic.offsetWidth;
    ic.style.transition = "";
  };
  const up = () => {
    ic.classList.remove("fast");
    ic.classList.add("up");
    busy = false;
    clearTimeout(timer);
    timer = setTimeout(() => move(false), 3400 + Math.random() * 2600);
  };
  const move = (scared) => {
    if (busy) return;
    busy = true;
    clearTimeout(timer);
    ic.classList.toggle("fast", scared);
    ic.classList.remove("up");
    setTimeout(
      () => {
        place(pick());
        setTimeout(up, scared ? 450 + Math.random() * 500 : 350);
      },
      scared ? 340 : 540,
    );
  };
  place(cur);
  setTimeout(up, 2600);
  // találat: a cica tényleges képernyő-téglalapja alapján, a fej pontján (kifelé néző oldal), érintésre is
  const shy = (e) => {
    if (opened || busy || !ic.classList.contains("up")) return;
    const r = ic.getBoundingClientRect(),
      wc = ic.offsetWidth * 1.1,
      dir = { "0deg": [0, -1], "90deg": [1, 0], "-90deg": [-1, 0], "180deg": [0, 1] }[cur.css[2]],
      hx = r.left + r.width / 2 + dir[0] * Math.max(r.width, r.height) * 0.22,
      hy = r.top + r.height / 2 + dir[1] * Math.max(r.width, r.height) * 0.22;
    if (Math.hypot(e.clientX - hx, e.clientY - hy) < wc) move(true);
  };
  intro.addEventListener("pointermove", shy, { passive: true });
  intro.addEventListener("pointerdown", shy, { passive: true });
}
env.addEventListener("click", openEnvelope);
env.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openEnvelope();
  }
});
$("#skip").addEventListener("click", () => openPage(false));
$("#replay").addEventListener("click", () => {
  if (!REDUCED) showIntro();
});
if (!REDUCED)
  intro.addEventListener(
    "pointermove",
    (e) => {
      if (opened) return;
      env.style.setProperty("--ty", ((e.clientX / innerWidth - 0.5) * 22).toFixed(2) + "deg");
      env.style.setProperty("--tx", ((0.5 - e.clientY / innerHeight) * 16).toFixed(2) + "deg");
    },
    { passive: true },
  );
{
  const seen = (() => {
    try {
      return sessionStorage.getItem("ka3-intro") === "1";
    } catch {
      return false;
    }
  })();
  if (REDUCED || Q.has("skip") || location.hash.length > 1 || (seen && !Q.has("intro"))) {
    document.body.classList.add("open");
    setTimeout(() => window.bloomAll && bloomAll(), 300);
    if (location.hash.length > 1)
      requestAnimationFrame(() => {
        const t = $(location.hash);
        if (t) t.scrollIntoView();
      });
  } else showIntro();
}

