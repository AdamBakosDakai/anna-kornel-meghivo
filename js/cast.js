/* ---------- élő szereplők: a pár, a kutya és a cica ---------- */
const Cast = (() => {
  const SKIN = "#eccdb1",
    SKIN2 = "#dfb898",
    SUIT = "#2f4034",
    SUIT2 = "#22302a",
    HAIRK = "#5b3d2b",
    HAIRA = "#5a3a28",
    GOLD = "#c9a460",
    INK = "#2b2422",
    OUT = "#c2b39a";
  // Az állatok tompított, a tájhoz közelítő palettája. Visszaállítás: CONFIG.softAnimals = false.
  const SOFT_MAP = {
    "#2b2422": "#4d4249",
    "#3d3431": "#5f545b",
    "#1f1815": "#3b3137",
    "#fffdf8": "#f6eee1",
    "#c49a45": "#c0a468",
    "#c38f57": "#c8a47e",
    "#a97843": "#b18d68",
    "#cfa06a": "#d0af8a",
    "#dcae78": "#dbbc98",
    "#e6c08f": "#e5cca9",
    "#e58f95": "#dba0a0",
    "#e79aa0": "#dca6a6",
  };
  const soften = (svg) =>
    CONFIG.softAnimals
      ? svg.replace(/#[0-9a-f]{6}\b/gi, (c) => SOFT_MAP[c.toLowerCase()] || c)
      : svg;
  const catSVG = () => soften(catSVG0()),
    dogSVG = () => soften(dogSVG0());
  const catSVG0 =
    () => `<svg viewBox="0 0 100 112"><g class="tl"><path d="M70 100Q96 98 92 72" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M92.6 76Q93 73 92 70" fill="none" stroke="#fffdf8" stroke-width="8" stroke-linecap="round"/></g>
    <ellipse cx="50" cy="82" rx="27" ry="27" fill="${INK}"/><ellipse cx="50" cy="88" rx="14" ry="21" fill="#fffdf8"/><ellipse cx="40" cy="106" rx="8.5" ry="5" fill="#fffdf8" stroke="${OUT}" stroke-width=".55"/><ellipse cx="60" cy="106" rx="8.5" ry="5" fill="#fffdf8" stroke="${OUT}" stroke-width=".55"/>
    <g class="pw" opacity="0"><path class="sw" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity="0"/>
      <path class="ar" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
      <g class="pp"><ellipse cx="2" cy="0" rx="9.5" ry="8" fill="#fffdf8" stroke="${OUT}" stroke-width=".62"/><path d="M7-3.6h3.6M8.4 0h3.6M7 3.6h3.6" stroke="#cfc4b6" stroke-width="1.2" stroke-linecap="round"/></g></g>
    <g class="hd"><path d="M25 32L27 5L47 21Z" fill="${INK}"/><path d="M75 32L73 5L53 21Z" fill="#3d3431"/><path d="M29 26L30 12L40 21Z" fill="#e7b1ae"/><path d="M71 26L70 12L60 21Z" fill="#d9a5a4"/>
      <ellipse cx="50" cy="42" rx="28" ry="24" fill="#fffdf8" stroke="${OUT}" stroke-width=".62"/>
      <path d="M22.4 40Q23 17 44 18Q48 22 50 34Q52 22 56 18Q77 17 77.6 40Q72 27 60 31Q54 33 50 34Q46 33 40 31Q28 27 22.4 40Z" fill="${INK}"/>
      <path d="M56 18Q77 17 77.6 40Q73 28 62 30.5Q57 26 56 18Z" fill="#3d3431"/>
      <ellipse class="ey" cx="37" cy="44" rx="5.6" ry="5.2" fill="#c49a45"/><ellipse class="pu" cx="37" cy="44" rx="2" ry="4.2" fill="#1f1815"/><circle cx="38.6" cy="42" r="1.2" fill="#fff"/>
      <path d="M57 45Q62.5 48 68 45" fill="none" stroke="#c9b3a6" stroke-width="1.7" stroke-linecap="round"/><path d="M59 47.5Q62.5 49 66 47.5" fill="none" stroke="#e3d3c8" stroke-width="1" stroke-linecap="round"/>
      <path d="M46.5 53h7l-3.5 4z" fill="#e79aa0"/><path class="mn" d="M50 57v3M50 60q-4 4-8 1M50 60q4 4 8 1" fill="none" stroke="#b7a59a" stroke-width="1.1" stroke-linecap="round"/><ellipse class="mo" cx="50" cy="63.5" rx="5" ry="6.8" fill="#4a161d" stroke="#2a0c10" stroke-width=".8" opacity="0"/><ellipse class="mo" cx="50" cy="66.5" rx="3" ry="2.6" fill="#e58f95" opacity="0"/>
      <g stroke="#cfc4b6" stroke-width=".8" stroke-linecap="round"><path d="M34 56L14 53M34 59L15 61M66 56L86 53M66 59L85 61"/></g></g></svg>`;
  const dogSVG0 =
    () => `<svg viewBox="0 0 124 92"><g class="bd"><g class="tl"><path d="M22 50Q10 42 12 24" fill="none" stroke="#fffdf8" stroke-width="7" stroke-linecap="round"/><path d="M22 50Q10 42 12 24" fill="none" stroke="${OUT}" stroke-width="8.6" stroke-linecap="round" opacity=".0"/></g>
    <g fill="none" stroke="#fffdf8" stroke-width="7.5" stroke-linecap="round"><path class="lg" data-x="36" data-y="60" d="M36 60V84"/><path class="lg" data-x="74" data-y="60" d="M74 60V84"/></g>
    <path d="M24 54Q24 38 44 39L78 38Q92 38 90 54Q88 68 70 68H42Q24 68 24 54Z" fill="#fffdf8" stroke="${OUT}" stroke-width=".7"/>
    <path d="M34 39l3-5l3 4l4-5l3 5l4-4l3 4l4-5l3 5l4-4l3 4" fill="#fffdf8" stroke="${OUT}" stroke-width=".7" stroke-linejoin="round"/>
    <g fill="none" stroke="#fffdf8" stroke-width="7.5" stroke-linecap="round"><path class="lg" data-x="44" data-y="62" d="M44 62V85"/><path class="lg" data-x="82" data-y="62" d="M82 62V85"/></g>
    <path d="M80 50L90 58" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
    <g class="hd"><circle cx="94" cy="36" r="16" fill="#fffdf8" stroke="${OUT}" stroke-width=".7"/><path d="M100 36Q118 34 117 44Q116 52 100 51Z" fill="#fffdf8" stroke="${OUT}" stroke-width=".7"/>
      <path d="M84 22Q96 18 104 26Q104 38 94 40Q84 38 84 22Z" fill="#dcae78" opacity=".92"/>
      <path d="M86 21l2-5l3 4l3-5l3 5l3-3l2 5" fill="#e6c08f" stroke="#cfa06a" stroke-width=".55" stroke-linejoin="round"/>
      <path class="er" d="M84 20Q72 22 74 42Q84 40 88 26Z" fill="#c38f57" stroke="#a97843" stroke-width=".55"/>
      <circle cx="97" cy="33" r="2.6" fill="${INK}"/><circle cx="97.8" cy="32.2" r=".8" fill="#fff"/>
      <ellipse cx="116" cy="41" rx="3.6" ry="3" fill="${INK}"/>
      <path d="M103 51l2 5l3-4l2 5l3-5l2 4l2-5" fill="#fffdf8" stroke="${OUT}" stroke-width=".7" stroke-linejoin="round"/><path d="M106 47Q110 50 114 46" fill="none" stroke="#8a7a6c" stroke-width="1.1" stroke-linecap="round"/></g></g></svg>`;
  $("#i-cat").innerHTML = catSVG();
  $("#i-dog").innerHTML = dogSVG();
  $("#k-cat").innerHTML = catSVG();
  $("#k-dog").innerHTML = dogSVG();
  const cEl = $("#k-couple"),
    dEl = $("#k-dog"),
    kEl = $("#k-cat");
  cEl.innerHTML = `<svg viewBox="262 96 350 464"><defs><linearGradient id="dr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ece4d6"/></linearGradient><linearGradient id="bh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2f22"/><stop offset=".45" stop-color="#5e3d2a"/><stop offset="1" stop-color="#b0835c"/></linearGradient></defs>
    <g id="hearts"></g>
    <g id="couple">
      <ellipse cx="372" cy="548" rx="52" ry="7" fill="#000" opacity=".14"/><ellipse id="sh-b" cx="452" cy="548" rx="70" ry="8" fill="#000" opacity=".12"/>
      <g id="groom">
        <path d="M355 398L350 536h20l8-112l8 112h20l-5-138z" fill="${SUIT2}"/>
        <path d="M344 536h28v9h-34q0-7 6-9zM384 536h28q6 2 6 9h-34z" fill="#1f1815"/>
        <path id="g-arm-far" fill="none" stroke="${SUIT2}" stroke-width="19" stroke-linecap="round"/>
        <path d="M340 292q0-20 22-22h20q22 2 22 22l4 112h-72z" fill="${SUIT}"/>
        <path d="M362 270l10 44l10-44z" fill="#fff"/><path d="M366 276l6 6l6-6l0 9l-6-4l-6 4z" fill="${GOLD}"/>
        <path d="M362 270l10 44l-14 30z" fill="${SUIT2}" opacity=".5"/><path d="M382 270l-10 44l14 30z" fill="${SUIT2}" opacity=".5"/>
        <rect x="365" y="252" width="14" height="22" rx="6" fill="${SKIN2}"/>
        <g id="g-head"><ellipse cx="349" cy="238" rx="4" ry="6" fill="${SKIN2}"/><circle cx="372" cy="236" r="24" fill="${SKIN}"/>
          <path d="M352 244Q356 259 372 260Q388 259 394 246Q386 256 372 255Q360 255 352 244Z" fill="${HAIRK}" opacity=".15"/>
          <g fill="${HAIRK}"><path d="M348 238Q345 214 356 206Q372 196 392 204Q399 212 396 228Q390 216 384 215Q368 220 356 217Q350 226 348 238Z"/><circle cx="349" cy="225" r="6"/><circle cx="352" cy="214" r="8"/><circle cx="360" cy="205" r="9"/><circle cx="371" cy="200" r="9.5"/><circle cx="382" cy="201" r="9"/><circle cx="391" cy="207" r="8"/><circle cx="396" cy="216" r="6.5"/><circle cx="366" cy="210" r="8"/><circle cx="378" cy="210" r="8"/><circle cx="388" cy="214" r="6"/></g>
          <path d="M353 212q4-6 9-2M364 202q5-5 10 0M377 203q5-4 9 1M387 210q5-1 6 4M362 213q4-3 8 0M374 212q4-3 8 1" fill="none" stroke="#86603f" stroke-width="1.7" stroke-linecap="round"/>
          <path d="M381 230q3-2 6 0M391 230q2.5-2 5 0" fill="none" stroke="${HAIRK}" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="384" cy="236" r="2" fill="#2b2522"/><circle cx="393.5" cy="236" r="2" fill="#2b2522"/>
          <path d="M380 247q6 5 12 0" fill="none" stroke="#a8644f" stroke-width="1.7" stroke-linecap="round"/><circle cx="378" cy="244" r="4" fill="#e9a79a" opacity=".45"/></g>
      </g>
      <g id="bride">
        <path id="b-veil" fill="#fff" fill-opacity=".6" stroke="#fff" stroke-opacity=".9" stroke-width=".8"/>
        <path id="b-hair" fill="url(#bh)"/>
        <path id="b-skirt" fill="url(#dr)" stroke="#e2d9c8" stroke-width="1"/>
        <g id="b-folds" fill="none" stroke="#ddd3c0" stroke-width="1.2" stroke-linecap="round"><path/><path/><path/><path/></g>
        <path d="M-15-46q0-6 8-6h14q8 0 8 6l-3 46h-24z" fill="#fff" stroke="#e2d9c8" stroke-width="1"/>
        <path d="M-12 0h24" stroke="${GOLD}" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="-6" y="-66" width="12" height="18" rx="5" fill="${SKIN2}"/>
        <circle cx="-1" cy="-84" r="21" fill="${SKIN}"/>
        <path d="M-21-80Q-26-109-1-108Q25-108 22-78Q22-60 17-44L7-50Q14-66 11-84Q5-97-7-99Q-17-96-21-80Z" fill="#4a2f22"/>
        <path d="M-5-106Q6-102 13-90M14-78Q16-64 12-50" fill="none" stroke="#7a553a" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M-14-90.5q2.500-1.500 5 0M-21.500-90q2-1.300 4 0" fill="none" stroke="#6b4a36" stroke-width="1.1" stroke-linecap="round"/>
        <circle cx="-11.5" cy="-84.5" r="2" fill="#2b2522"/><circle cx="-19.5" cy="-84.5" r="2" fill="#2b2522"/>
        <path d="M-8.5-75q-5 4.5-10.5 0" fill="none" stroke="#b25f55" stroke-width="1.7" stroke-linecap="round"/><circle cx="-5.5" cy="-77.5" r="3.8" fill="#e9a79a" opacity=".55"/>
        <g fill="${GOLD}"><circle cx="6" cy="-105" r="3"/><circle cx="14" cy="-101" r="2.4"/><circle cx="-3" cy="-106" r="2.4"/></g><circle cx="10" cy="-104" r="4" fill="#f3d3cc"/>
      </g>
      <path id="b-arm-1" fill="none" stroke="${SKIN}" stroke-width="10" stroke-linecap="round"/><path id="b-arm-2" fill="none" stroke="${SKIN2}" stroke-width="10" stroke-linecap="round"/>
      <path id="g-arm-near" fill="none" stroke="${SUIT}" stroke-width="20" stroke-linecap="round"/><circle id="g-hand" r="8" fill="${SKIN}"/>
    </g></svg>`;
  const svg = cEl.firstChild,
    SQ = {},
    $s = (q) => SQ[q] || (SQ[q] = svg.querySelector(q)),
    bride = $s("#bride"),
    folds = [...svg.querySelectorAll("#b-folds path")];
  const lerp = (a, b, t) => a + (b - a) * t,
    cl = (v) => Math.max(0, Math.min(1, v)),
    sm = (t) => t * t * (3 - 2 * t);
  const arm = (x0, y0, x1, y1, bend) => {
    const mx = (x0 + x1) / 2,
      my = (y0 + y1) / 2,
      dx = x1 - x0,
      dy = y1 - y0,
      l = Math.hypot(dx, dy) || 1;
    return `M${x0.toFixed(1)} ${y0.toFixed(1)}Q${(mx - (dy / l) * bend).toFixed(1)} ${(my + (dx / l) * bend).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  };
  const sec = Object.fromEntries(
    ["invite", "details", "program", "count-sec", "rsvp", "end"].map((id) => [id, $("#" + id)]),
  );
  let L = 0,
    peek = 0,
    dance = 0,
    hearts = [],
    lastT = 0,
    burstDone = false;
  const dog = {
    x: -200,
    face: 1,
    ph: 0,
    legs: [...dEl.querySelectorAll(".lg")],
    tl: dEl.querySelector(".tl"),
    hd: dEl.querySelector(".hd"),
    er: dEl.querySelector(".er"),
  };
  const cat = {
    hd: kEl.querySelector(".hd"),
    tl: kEl.querySelector(".tl"),
    ey: kEl.querySelector(".ey"),
    pu: kEl.querySelector(".pu"),
    a: 0,
  };
  let heroQ = -1;
  const heroEls = [$("#arch"), $(".arch-tag"), $("#crest")];
  let px = innerWidth / 2,
    py = innerHeight / 2;
  addEventListener(
    "pointermove",
    (e) => {
      px = e.clientX;
      py = e.clientY;
    },
    { passive: true },
  );
  function pose(t, S) {
    const bob = Math.sin(t * 1.6) * 3 * L,
      wx = lerp(452, 446, L),
      wy = lerp(332, 232, L) + bob,
      rot = lerp(0, -7, L) + Math.sin(t * 1.1) * 1.5 * L;
    bride.setAttribute(
      "transform",
      `translate(${wx.toFixed(1)} ${wy.toFixed(1)}) rotate(${rot.toFixed(2)})`,
    );
    const len = 214,
      hl = lerp(40, 54, L),
      hr = lerp(74, 118, L),
      amp = 3 + 7 * L,
      pts = [],
      n = 9;
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      pts.push([
        lerp(-hl, hr, u),
        len -
          L * 26 * (1 - u) +
          u * u * lerp(4, 26, L) +
          Math.sin(u * 7 + t * 2.4) * amp * (0.3 + u),
      ]);
    }
    let d = `M-12 0C${(-hl * 0.5).toFixed(1)} 50 ${(-hl).toFixed(1)} ${(len * 0.6).toFixed(1)} ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i <= n; i++) {
      const [x0, y0] = pts[i - 1],
        [x1, y1] = pts[i];
      d += `Q${((x0 + x1) / 2).toFixed(1)} ${(Math.max(y0, y1) + 5).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    }
    d += `C${(hr * 0.9).toFixed(1)} ${(len * 0.55).toFixed(1)} ${(hr * 0.32).toFixed(1)} 40 12 0Z`;
    $s("#b-skirt").setAttribute("d", d);
    folds.forEach((f, i) => {
      const [x, y] = pts[[2, 4, 6, 8][i]];
      f.setAttribute(
        "d",
        `M${(-6 + i * 5).toFixed(1)} 8Q${(x * 0.45).toFixed(1)} ${(len * 0.5).toFixed(1)} ${x.toFixed(1)} ${(y - 6).toFixed(1)}`,
      );
    });
    const vx = lerp(78, 150, L) + Math.sin(t * 1.9) * 9,
      vy = lerp(70, 150, L) + Math.cos(t * 1.5) * 8;
    $s("#b-veil").setAttribute(
      "d",
      `M2-106Q${(vx * 0.5).toFixed(1)} ${(-104 + Math.sin(t * 2.2) * 6).toFixed(1)} ${vx.toFixed(1)} ${(vy * 0.35).toFixed(1)}Q${(vx * 1.05).toFixed(1)} ${(vy * 0.8).toFixed(1)} ${(vx * 0.8).toFixed(1)} ${vy.toFixed(1)}Q${(vx * 0.45).toFixed(1)} ${(vy * 0.7 + Math.sin(t * 2.6) * 6).toFixed(1)} ${(vx * 0.3).toFixed(1)} ${(vy * 0.2).toFixed(1)}Q14-50 14-92Z`,
    );
    const hx = lerp(26, 40, L) + Math.sin(t * 2) * 3 * L;
    $s("#b-hair").setAttribute(
      "d",
      `M16-98Q${(hx + 10).toFixed(1)}-70 ${hx.toFixed(1)} ${(-28 + L * 8).toFixed(1)}Q${(hx - 4).toFixed(1)}-8 ${(hx - 16).toFixed(1)}-12Q10-40 4-64Z`,
    );
    const ra = (rot * Math.PI) / 180,
      c = Math.cos(ra),
      sn = Math.sin(ra),
      W = (lx, ly) => [wx + lx * c - ly * sn, wy + lx * sn + ly * c];
    const hold = [412, 348],
      gs1 = [356, 292],
      gs2 = [394, 290],
      bs1 = W(-13, -44),
      bs2 = W(11, -44),
      wa = W(-12, -4),
      wb = W(6, -2);
    const t1 = [lerp(hold[0], wa[0], L), lerp(hold[1], wa[1], L)],
      t2 = [lerp(hold[0] + 6, wb[0], L), lerp(hold[1] + 2, wb[1], L)];
    $s("#g-arm-far").setAttribute("d", arm(gs1[0], gs1[1], t1[0], t1[1], lerp(26, 34, L)));
    $s("#g-arm-near").setAttribute("d", arm(gs2[0], gs2[1], t2[0], t2[1], lerp(22, -10, L)));
    $s("#g-hand").setAttribute("cx", t2[0].toFixed(1));
    $s("#g-hand").setAttribute("cy", t2[1].toFixed(1));
    const h1 = [lerp(hold[0] - 2, 392, L), lerp(hold[1] - 2, 278, L)],
      h2 = [lerp(hold[0] + 4, 404, L), lerp(hold[1], 296, L)];
    $s("#b-arm-1").setAttribute("d", arm(bs1[0], bs1[1], h1[0], h1[1], lerp(-14, 16, L)));
    $s("#b-arm-2").setAttribute("d", arm(bs2[0], bs2[1], h2[0], h2[1], lerp(-12, 12, L)));
    $s("#g-head").setAttribute("transform", `rotate(${(-14 * L).toFixed(1)} 372 256)`);
    $s("#sh-b").setAttribute("rx", lerp(70, 34, L).toFixed(1));
    $s("#sh-b").setAttribute("opacity", lerp(0.12, 0.05, L).toFixed(2));
    $s("#couple").setAttribute(
      "transform",
      `rotate(${(Math.sin(t * 2.2) * 2.4 * S).toFixed(2)} 400 546)`,
    );
  }
  const rEl = $("#k-ring"),
    tEl = $("#k-toss"),
    qEl = $("#k-huh"),
    ring = { on: 0, x: 0, t: 0 },
    toss = { st: "idle", n: 0, next: 0, won: false, x: 0, y: 0 };
  let celebT = -1;
  function say(txt, x, y) {
    qEl.textContent = txt;
    qEl.style.transform = `translate(${Math.max(8, Math.min(innerWidth - 240, x)).toFixed(0)}px,${(y - innerHeight).toFixed(0)}px)`;
    qEl.classList.remove("go");
    void qEl.offsetWidth;
    qEl.classList.add("go");
  }
  // a visszajelzés elküldése után a kutya behozza a gyűrűket
  function celebrate() {
    if (REDUCED) return;
    celebT = lastT + 11;
    ring.on = 0;
    if (B.held) B.held = false;
    B.kicked = false;
    dog.st = "ringOut";
  }
  // főétel-választás: halra a cica, húsra a kutya kapja fel a fejét
  const fEl = $("#k-fish"),
    nEl = $("#k-bone"),
    fish = { st: "none", t0: 0, el: null },
    bone = { st: "none", t0: 0, x: 0, y0: 0 };
  function menu(v, el) {
    if (REDUCED || !el) return;
    const r = el.getBoundingClientRect();
    if (v === "Hal") {
      if (cat.act || fish.st !== "none") return;
      fish.st = "pop";
      fish.t0 = lastT;
      fish.el = el;
      cat.act = { kind: "fish", t0: lastT + 0.25, el };
    } else if (v === "Hús") {
      if (bone.st !== "none" || /^(ring|gnaw|bone)/.test(dog.st)) return;
      bone.st = "fall";
      bone.t0 = lastT;
      bone.x = r.left + r.width / 2;
      bone.y0 = r.top + r.height / 2;
      if (B.held) {
        B.held = false;
        B.vy = 60;
      }
      B.kicked = false;
      dog.st = "boneGo";
    } else {
      if (/^(ring|gnaw|bone)/.test(dog.st) || cat.act) return;
      vegT = lastT + 4.4;
      dog.st = "beg";
      dog.tm = 4.2;
      cat.act = { kind: "vbeg", t0: lastT };
    }
  }
  let vegT = -1;
  const thEl = [$("#k-th1"), $("#k-th2")];
  thEl.forEach((e, i) => {
    e.innerHTML = `<svg viewBox="0 0 60 60"><circle cx="${i ? 46 : 14}" cy="51" r="4.4" fill="#fffdf8" stroke="#d5c8b2"/><circle cx="${i ? 53 : 7}" cy="57.4" r="2.2" fill="#fffdf8" stroke="#d5c8b2"/><circle cx="30" cy="24" r="22.5" fill="#fffdf8" stroke="#d5c8b2"/><g transform="translate(10.5 12.5) scale(.82)">${nEl.querySelector("svg").innerHTML}</g></svg>`;
  });
  tEl.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    if (toss.st !== "fly" && toss.st !== "down") return;
    toss.st = "won";
    toss.won = true;
    toss.t0 = lastT;
    if (window.FX) {
      FX.burst(toss.x, toss.y, 130);
      setTimeout(() => FX.burst(innerWidth / 2, innerHeight * 0.4, 90), 350);
    }
    const q = $("#k-toast");
    q.classList.remove("go");
    void q.offsetWidth;
    q.classList.add("go");
  });
  const bEl = $("#k-ball"),
    wEl = $("#k-woof"),
    hEl = $("#k-heart"),
    B = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: 0,
      held: false,
      rest: false,
      kicked: false,
      cool: 0,
      lastSy: 0,
      init: false,
    };
  Object.assign(dog, {
    st: "sit",
    sit: 0,
    up: 0,
    lie: 0,
    snf: 0,
    flip: 0,
    v: 0,
    tm: 3,
    goal: 0,
    mode: "",
    next: "sit",
    faceAfter: 0,
    bd: dEl.querySelector(".bd"),
  });
  function kick(f) {
    if (B.held) {
      B.held = false;
    }
    B.vx = f * Math.max(240, innerWidth * 0.26);
    B.vy = 420 + Math.random() * 200;
    B.y = Math.max(B.y, 2);
    B.kicked = true;
    B.rest = false;
  }
  bEl.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    if (dog.st !== "sit" && B.held) dog.st = "sit";
    kick((B.x < innerWidth * 0.45 ? 1 : -1) * (0.7 + Math.random() * 0.6));
  });
  dEl.addEventListener("pointerdown", () => {
    if (dog.flip > 0 || REDUCED) return;
    dog.flip = 1;
    wEl.classList.remove("go");
    void wEl.offsetWidth;
    wEl.classList.add("go");
    const r = dEl.getBoundingClientRect();
    if (window.FX) FX.burst(r.left + r.width / 2, r.top, 24);
  });
  // a címsorok betűi külön elemek, hogy a cica le tudja lökni őket
  $$("main h2").forEach((h) =>
    [...h.childNodes].forEach((n) => {
      if (n.nodeType !== 3 || !n.textContent.trim()) return;
      const f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((w) => {
        if (!w) return;
        if (/^\s+$/.test(w)) {
          f.append(" ");
          return;
        }
        const ws = document.createElement("span");
        ws.style.whiteSpace = "nowrap";
        ws.style.display = "inline-block";
        [...w].forEach((c) => {
          const cs = document.createElement("span");
          cs.className = "ch";
          cs.style.display = "inline-block";
          cs.textContent = c;
          ws.append(cs);
        });
        f.append(ws);
      });
      n.replaceWith(f);
    }),
  );
  let lastHearts = "";
  let hold = false,
    holdY = 0;
  const DW = {},
    dwell = (k, c, s) => {
      if (!c) return (DW[k] = 0);
      DW[k] = (DW[k] || 0) + (lastDt || 0.016);
      return DW[k] > s ? 1 : 0;
    };
  let lastDt = 0.016;
  const stopEv = (e) => {
    if (hold && e.cancelable) e.preventDefault();
  };
  addEventListener("wheel", stopEv, { passive: false });
  addEventListener("touchmove", stopEv, { passive: false });
  const setHold = (v) => {
      if (hold === v) return;
      hold = v;
      holdY = scrollY;
      if (lenis) v ? lenis.stop() : lenis.start();
      if (matchMedia("(pointer:coarse)").matches)
        document.documentElement.classList.toggle("held", v);
    },
    seenH = new Set(),
    catSpots = ["#count-sec h2"].map((q) => $(q)).filter(Boolean);
  Object.assign(cat, {
    next: 7,
    act: null,
    poke: false,
    fall: [],
    pw: kEl.querySelector(".pw"),
    ar: kEl.querySelector(".ar"),
    pp: kEl.querySelector(".pp"),
    sw: kEl.querySelector(".sw"),
    mo: [...kEl.querySelectorAll(".mo")],
    mn: kEl.querySelector(".mn"),
    lean: 0,
    leanT: 0,
  });
  kEl.style.pointerEvents = "auto";
  kEl.style.cursor = "pointer";
  kEl.addEventListener("pointerdown", () => {
    cat.poke = true;
  });
  function update(time) {
    if (!document.body.classList.contains("open")) {
      Sky.draw(REDUCED ? 0 : time / 1000, 0, 0, innerWidth / 2, 1, innerHeight / 2);
      return;
    }
    const t = REDUCED ? 0 : time / 1000,
      dt = Math.min(0.05, Math.max(0.001, t - lastT));
    lastT = t;
    lastDt = dt;
    const vh = innerHeight,
      vw = innerWidth,
      sy = scrollY;
    const R = (id) => sec[id].getBoundingClientRect(),
      inv = R("invite"),
      det = R("details"),
      prg = R("program"),
      cnt = R("count-sec"),
      rs = R("rsvp"),
      en = R("end");
    // a pár besétál, ahogy elindul a görgetés
    const enter = REDUCED ? 1 : sm(cl(sy / (vh * 0.45))),
      cw = cEl.offsetWidth,
      ch = cEl.offsetHeight;
    const up =
        sm(cl((vh * 0.8 - inv.top) / (vh * 0.7))) *
        dwell("inv", inv.top < vh * 0.8 && inv.bottom > 0, 1.4),
      down = sm(cl((vh * 0.7 - det.top) / (vh * 0.6))),
      fin = sm(cl((vh * 0.9 - en.top) / (vh * 0.5)));
    const Lt = Math.max(Math.min(up, 1 - down), fin, ring.on === 2 && t < celebT ? 1 : 0);
    L += (Lt - L) * Math.min(1, dt * 7);
    const inR = rs.top < vh * 0.55 && rs.bottom > vh * 0.7 && t > celebT ? 1 : 0;
    peek += (inR - peek) * Math.min(1, dt * 4);
    const inP = dwell("prg", prg.top < vh * 0.6 && prg.bottom > vh * 0.5, 1.6);
    dance += (inP - dance) * Math.min(1, dt * 3);
    const hopC = dwell("cnt", cnt.top < vh * 0.6 && cnt.bottom > vh * 0.5, 1.6)
      ? Math.pow(Math.abs(Math.sin((Math.PI * (Date.now() % 1000)) / 1000)), 6) * 12
      : 0;
    const walk = enter > 0 && enter < 1 ? Math.abs(Math.sin(t * 9)) * 5 : 0;
    cEl.style.transform = `translate(${((1 - enter) * (cw + 80)).toFixed(1)}px,${(peek * ch * 0.56 - hopC - walk).toFixed(1)}px)`;
    pose(t, dance);
    if (L > 0.9 && !burstDone && window.FX && !REDUCED) {
      burstDone = true;
      const b = cEl.getBoundingClientRect();
      FX.burst(b.left + b.width * 0.55, b.top + b.height * 0.25, 60);
    }
    if (L < 0.3) burstDone = false;
    if (L > 0.8 && hearts.length < 8 && Math.random() < 0.05)
      hearts.push({
        x: 380 + Math.random() * 90,
        y: 200,
        v: 26 + Math.random() * 30,
        s: 0.6 + Math.random() * 0.7,
        f: Math.random() * 6,
        life: 0,
      });
    hearts = hearts.filter((h) => (h.life += dt) < 3);
    const hh2 = hearts
      .map(
        (h) =>
          `<path transform="translate(${(h.x + Math.sin(h.life * 2 + h.f) * 12).toFixed(1)} ${(h.y - h.v * h.life).toFixed(1)}) scale(${h.s})" d="M0 6C-10-4-6-12 0-6C6-12 10-4 0 6Z" fill="#e58f95" opacity="${Math.min(1, (3 - h.life) / 1.2).toFixed(2)}"/>`,
      )
      .join("");
    if (hh2 !== lastHearts) {
      lastHearts = hh2;
      $s("#hearts").innerHTML = hh2;
    }
    // kutya: hol szimatol, hol lefekszik, hol a párnál kéreget, hol a cicát piszkálja, hol labdázik
    const dw = dEl.offsetWidth,
      k = dw / 124,
      bw = bEl.offsetWidth,
      minX = vw * 0.1,
      maxX = Math.max(vw * 0.5, vw - cw - vw * 0.04),
      mouthH = 40 * k,
      rnd = Math.random;
    if (!B.init) {
      B.init = true;
      dog.x = -dw * 1.5;
      B.x = -40;
      B.y = 30;
      B.vx = REDUCED ? 0 : vw * 0.22;
      B.vy = 320;
      B.kicked = true;
      B.lastSy = sy;
      if (REDUCED) {
        B.x = vw * 0.3;
        dog.x = vw * 0.18;
        B.kicked = false;
      }
    }
    const sv = (sy - B.lastSy) / dt;
    B.lastSy = sy;
    B.cool -= dt;
    if (
      !REDUCED &&
      !inR &&
      !B.held &&
      B.rest &&
      dog.st === "sit" &&
      B.cool < 0 &&
      Math.abs(sv) > 700
    )
      kick((B.x < (minX + maxX) / 2 ? 1 : -1) * (0.7 + rnd() * 0.5));
    if (!B.held) {
      B.vy -= 1700 * dt;
      B.x += B.vx * dt;
      B.y += B.vy * dt;
      if (B.y <= 0) {
        B.y = 0;
        if (B.vy < -130) {
          B.vy = -B.vy * 0.5;
          B.vx *= 0.8;
        } else B.vy = 0;
      }
      if (B.y === 0 && B.vy === 0) B.vx *= Math.exp(-2.6 * dt);
      if (B.x < minX && B.vx < 0) B.vx = -B.vx * 0.6;
      if (B.x > maxX && B.vx > 0) B.vx = -B.vx * 0.6;
      B.rest = B.y === 0 && B.vy === 0 && Math.abs(B.vx) < 22;
      if (B.rest) B.vx = 0;
      B.rot += ((B.vx * dt) / (bw / 2)) * 57.3;
    }
    const park = Math.max(110, vw * 0.13) + dw / 2,
      RUN = Math.max(190, Math.min(340, vw * 0.25)),
      drop = () => {
        B.held = false;
        B.vx = dog.face * 50;
        B.vy = 90;
      };
    let c = dog.x + dw / 2,
      tc = c,
      sp = RUN;
    const inEnd = en.top < vh * 0.55,
      cudX = kEl.offsetLeft + kEl.offsetWidth + dw * 0.3,
      happyNow = (dance > 0.5 || L > 0.8) && !inR && !inEnd;
    if (
      inEnd &&
      !B.held &&
      !B.kicked &&
      (dog.st === "sit" || dog.st === "lie" || dog.st === "beg" || dog.st === "walk")
    )
      dog.st = "cuddle";
    if (
      !B.held &&
      dog.st !== "chase" &&
      !/^(ring|gnaw|bone)/.test(dog.st) &&
      (B.kicked || (inR && Math.abs(B.x - park) > dw * 1.5))
    )
      dog.st = "chase";
    if (!inR && B.held && dog.st !== "return" && dog.st !== "chase") drop();
    if (dog.st === "chase") {
      tc = B.x;
      if (Math.abs(c - B.x) < dw * 0.42 && B.y < mouthH + 16) {
        B.held = true;
        B.kicked = false;
        dog.goal = Math.max(minX + dw, Math.min(maxX - dw, px));
        dog.st = "return";
      }
    } else if (dog.st === "return") {
      tc = inR ? park : dog.goal;
      if (Math.abs(c - tc) < 8) {
        dog.st = "sit";
        dog.tm = 2.5 + rnd() * 3;
        B.cool = 7;
        if (!inR) drop();
      }
    } else if (dog.st === "walk") {
      tc = dog.goal;
      sp = dog.mode === "sniff" ? 62 : 120;
      if (inR) {
        dog.st = "sit";
        dog.tm = 1;
      } else if (Math.abs(c - tc) < 6) {
        dog.st = dog.next;
        dog.tm = dog.next === "beg" ? 3.4 : 2.5 + rnd() * 3;
        if (dog.faceAfter) dog.face = dog.faceAfter;
      }
    } else if (dog.st === "cuddle") {
      tc = cudX;
      sp = 130;
      if (!inEnd) {
        dog.st = "sit";
        dog.tm = 2;
      }
    } else if (dog.st === "lie" || dog.st === "beg") {
      dog.tm -= dt;
      if (dog.st === "beg") dog.face = 1;
      if (dog.tm < 0 || (dog.st === "lie" && happyNow)) {
        dog.st = "sit";
        dog.tm = 2.5 + rnd() * 3;
      }
    } else if (dog.st === "boneGo") {
      tc = bone.x - dog.face * 44 * k;
      if (bone.st === "down" && Math.abs(c - tc) < 12) {
        dog.st = "gnaw";
        dog.tm = 6;
        bone.st = "gnaw";
      } else if (bone.st === "none") {
        dog.st = "sit";
        dog.tm = 2;
      }
    } else if (dog.st === "gnaw") {
      dog.tm -= dt;
      if (dog.tm < 0) {
        dog.st = "sit";
        dog.tm = 2.5;
        bone.st = "none";
        say("Vau!", c - 10, vh - dw * 1.05);
      }
    } else if (dog.st === "ringOut") {
      tc = -dw * 1.8;
      if (c < -dw * 0.9) {
        dog.st = "ringIn";
        ring.on = 1;
      }
    } else if (dog.st === "ringIn") {
      tc = maxX - dw * 0.3;
      sp = RUN * 0.75;
      if (Math.abs(c - tc) < 8) {
        dog.st = "beg";
        dog.tm = 5;
        ring.on = 2;
        ring.x = c + dw * 0.6;
        ring.t = t;
        const b = cEl.getBoundingClientRect();
        if (window.FX) FX.burst(b.left + b.width * 0.4, b.top + b.height * 0.3, 80);
      }
    } else {
      if (inR) tc = park;
      dog.tm -= dt;
      if (dog.tm < 0 && !REDUCED && !happyNow && Math.abs(c - tc) < 8) {
        let r = rnd();
        const bi = (x) => (x < 0.26 ? 0 : x < 0.46 ? 1 : x < 0.64 ? 2 : x < 0.8 ? 3 : 4);
        if (bi(r) === dog.last) r = [0.5, 0.7, 0.9, 0.1, 0.3][bi(r)];
        dog.last = bi(r);
        dog.faceAfter = 0;
        if (inR) {
          dog.st = "lie";
          dog.tm = 7;
        } else if (r < 0.26) {
          dog.st = "walk";
          dog.mode = "sniff";
          dog.next = "sit";
          dog.goal = lerp(minX + dw, maxX - dw, rnd());
        } else if (r < 0.46) {
          dog.st = "lie";
          dog.tm = 5 + rnd() * 4;
        } else if (r < 0.64) {
          dog.st = "walk";
          dog.mode = "trot";
          dog.next = "beg";
          dog.goal = maxX - dw * 0.3;
        } else if (r < 0.8) {
          dog.st = "walk";
          dog.mode = "trot";
          dog.next = "sit";
          dog.goal = kEl.offsetLeft + kEl.offsetWidth + dw * 0.55;
          dog.faceAfter = -1;
        } else kick((B.x < (minX + maxX) / 2 ? 1 : -1) * (0.5 + rnd() * 0.4));
      }
    }
    const vt = Math.max(-sp, Math.min(sp, (tc - c) * 5));
    dog.v += (vt - dog.v) * Math.min(1, dt * 6);
    const av = Math.abs(dog.v),
      mov = av > 12;
    dog.x += dog.v * dt;
    c = dog.x + dw / 2;
    if (av > 25) dog.face = dog.v > 0 ? 1 : -1;
    else if (dog.st === "cuddle") dog.face = -1;
    else if (dog.st === "sit" && !B.held && !dog.faceAfter && Math.abs(B.x - c) > dw * 0.5)
      dog.face = B.x > c ? 1 : -1;
    if (mov) dog.ph += dt * Math.min(14, 4 + av / 20);
    const calm = !mov && dog.flip <= 0,
      tg = (cur, on, sp2) => cur + ((on ? 1 : 0) - cur) * Math.min(1, dt * sp2);
    dog.up = tg(dog.up, calm && (dog.st === "beg" || (dog.st === "sit" && happyNow)), 5);
    dog.lie = tg(
      dog.lie,
      calm && (dog.st === "lie" || dog.st === "cuddle" || dog.st === "gnaw"),
      4,
    );
    dog.cud = tg(dog.cud || 0, calm && dog.st === "cuddle", 3);
    hEl.style.opacity = dog.cud.toFixed(2);
    hEl.style.transform = `translate(${(cudX - dw * 0.55).toFixed(0)}px,${(-kEl.offsetHeight * 0.95 - Math.sin(t * 2.4) * 5).toFixed(0)}px) scale(${(1 + Math.sin(t * 4.8) * 0.12).toFixed(2)})`;
    dog.sit = tg(dog.sit, calm && dog.st === "sit" && !happyNow, 6);
    dog.snf = tg(dog.snf, dog.st === "walk" && dog.mode === "sniff", 5);
    dog.bd.setAttribute(
      "transform",
      `translate(0 ${(17 * dog.lie).toFixed(1)}) rotate(${(-14 * dog.sit - 52 * dog.up).toFixed(1)} 40 84)`,
    );
    dog.legs.forEach((l, i) => {
      const hind = Number(l.dataset.x) < 60,
        swing = mov
          ? Math.sin(dog.ph + (i % 2 ? Math.PI : 0) + (i > 1 ? 0.6 : 0)) *
            (8 + Math.min(18, av / 14))
          : 0;
      const a2 =
        swing +
        (hind
          ? 50 * dog.sit + 52 * dog.up
          : 14 * dog.sit + (24 + Math.sin(t * 7 + i) * 12) * dog.up) -
        78 * dog.lie;
      l.setAttribute("transform", `rotate(${a2.toFixed(1)} ${l.dataset.x} ${l.dataset.y})`);
    });
    dog.tl.setAttribute(
      "transform",
      `rotate(${(Math.sin(t * lerp(mov ? 11 : 8, 2.5, dog.lie)) * lerp(22, 8, dog.lie)).toFixed(1)} 22 50)`,
    );
    dog.hd.setAttribute(
      "transform",
      `rotate(${((mov ? Math.sin(dog.ph * 2) * 2 : Math.sin(t * 1.3) * 4 - 4) + 26 * dog.snf + 8 * dog.sit + 14 * dog.lie + (dog.snf > 0.5 ? Math.sin(t * 9) * 3 : 0)).toFixed(1)} 84 46)`,
    );
    dog.er.setAttribute(
      "transform",
      `rotate(${(mov ? Math.sin(dog.ph * 2) * Math.min(10, av / 30) : 0).toFixed(1)} 84 20)`,
    );
    if (dog.st === "gnaw" && !mov)
      dog.hd.setAttribute("transform", `rotate(${(15 + Math.sin(t * 13) * 6).toFixed(1)} 84 46)`);
    let jy = mov
        ? -Math.abs(Math.sin(dog.ph)) * Math.min(4, av / 70)
        : -Math.abs(Math.sin(t * 5)) * 7 * dog.up,
      fr = 0;
    if (dog.flip > 0) {
      dog.flip = Math.max(0, dog.flip - dt / 0.95);
      const u = sm(1 - dog.flip);
      jy -= Math.sin(u * Math.PI) * dw * 0.8;
      fr = -360 * u;
    }
    dEl.style.transform = `translate(${dog.x.toFixed(1)}px,${jy.toFixed(1)}px) scaleX(${dog.face}) rotate(${fr.toFixed(0)}deg)`;
    if (B.held) {
      B.x = c + dog.face * 50 * k;
      B.y = mouthH * (1 - 0.25 * dog.sit) + 30 * k * dog.up - 15 * k * dog.lie - jy;
    }
    bEl.style.transform = `translate(${(B.x - bw / 2).toFixed(1)}px,${(-B.y).toFixed(1)}px) rotate(${B.rot.toFixed(0)}deg)`;
    wEl.style.transform = `translate(${(c - 20).toFixed(0)}px,${(-dw * 0.95).toFixed(0)}px)`;
    // gyűrűpárna a kutya szájában, majd a pár lába előtt
    {
      const rw = rEl.offsetWidth;
      if (ring.on === 2 && t - ring.t > 8) ring.on = 0;
      rEl.style.opacity = ring.on ? 1 : 0;
      if (ring.on === 1)
        rEl.style.transform = `translate(${(c + dog.face * 54 * k - rw / 2).toFixed(1)}px,${(-mouthH * 0.9 + jy).toFixed(1)}px)`;
      else if (ring.on === 2)
        rEl.style.transform = `translate(${(ring.x - rw / 2).toFixed(1)}px,0px)`;
    }
    // égbolt: délelőtt → aranyóra a programnál → alkony az űrlapnál → csillagos este a végén
    {
      const gold = sm(cl((vh - prg.top) / (vh * 0.9))),
        dusk = sm(cl((vh - rs.top) / (vh * 0.9))),
        night = sm(cl((vh * 1.15 - en.top) / (vh * 0.5)));
      Sky.draw(t, gold + dusk + night, sy, px, 1 - sm(cl(sy / (vh * 1.4))), py);
      if (!REDUCED) {
        const q = Math.min(sy, vh * 1.15);
        if (q !== heroQ) {
          heroQ = q;
          heroEls[0].style.translate = `0 ${(q * 0.08).toFixed(2)}px`;
          heroEls[1].style.translate = `0 ${(-q * 0.14).toFixed(2)}px`;
          heroEls[2].style.translate = `0 ${(-q * 0.18).toFixed(2)}px`;
        }
      }
    }
    // csokordobás a záró résznél: a menyasszony eldobja, a vendég elkaphatja
    if (!REDUCED) {
      const T = toss,
        tw = tEl.offsetWidth,
        th = tEl.offsetHeight;
      let op = 0,
        sc = 1,
        rot = 0;
      if (!inEnd && T.st === "idle") T.n = 0;
      if (
        T.st === "idle" &&
        inEnd &&
        L > 0.85 &&
        !T.won &&
        T.n < 3 &&
        t > T.next &&
        AMB.go("toss", 30)
      ) {
        const b = cEl.getBoundingClientRect();
        T.st = "fly";
        T.t0 = t;
        T.n++;
        T.x0 = b.left + b.width * 0.6;
        T.y0 = b.top + b.height * 0.1;
        T.x1 = vw * (0.18 + Math.random() * 0.3);
        say("Kapd el a csokrot!", T.x0 - 250, T.y0 - 10);
      }
      if (T.st === "fly") {
        const u = cl((t - T.t0) / 3);
        T.x = lerp(T.x0, T.x1, u);
        T.y = lerp(T.y0, vh - th * 0.5 - 4, u) - vh * 0.36 * 4 * u * (1 - u);
        rot = -u * 500;
        op = 1;
        if (u >= 1) {
          T.st = "down";
          T.t0 = t;
        }
      } else if (T.st === "down") {
        rot = -500;
        op = cl(1 - (t - T.t0 - 1.4) / 0.6);
        if (t - T.t0 > 2) {
          T.st = "idle";
          T.next = t + 3.5;
          AMB.end("toss");
        }
      } else if (T.st === "won") {
        const e = t - T.t0;
        sc = 1 + 0.5 * Math.sin((Math.min(1, e / 0.4) * Math.PI) / 2) + Math.sin(e * 6) * 0.04;
        rot = Math.sin(e * 5) * 8;
        op = cl((4 - e) / 0.6);
        if (e > 4) {
          T.st = "done";
          AMB.end("toss");
        }
      }
      tEl.style.opacity = op.toFixed(2);
      tEl.style.pointerEvents = T.st === "fly" || T.st === "down" ? "auto" : "none";
      if (op > 0)
        tEl.style.transform = `translate(${(T.x - tw / 2).toFixed(1)}px,${(T.y - th / 2).toFixed(1)}px) rotate(${rot.toFixed(0)}deg) scale(${sc.toFixed(2)})`;
    }
    // cica: a sarokból figyeli az egeret, és néha pislog
    const kb = kEl.getBoundingClientRect(),
      ta = Math.max(-16, Math.min(16, ((px - (kb.left + kb.width / 2)) / vw) * 46));
    cat.a += (ta - cat.a) * Math.min(1, dt * 4);
    cat.hd.setAttribute("transform", `rotate(${cat.a.toFixed(1)} 50 64)`);
    cat.tl.setAttribute("transform", `rotate(${(Math.sin(t * 1.7) * 12).toFixed(1)} 70 100)`);
    const bl = t % 4.6 < 0.16 ? 0.12 : 1;
    cat.ey.setAttribute("ry", (5.2 * bl).toFixed(1));
    cat.pu.setAttribute("ry", (4.2 * bl).toFixed(1));
    const near =
      dog.st !== "cuddle" && Math.abs(dog.x + dw / 2 - (kb.left + kb.width / 2)) < dw * 1.1;
    let cx = 0,
      cy = near ? -Math.abs(Math.sin(t * 9)) * 10 : 0;
    // a nyitás után egyszer: megpiszkálja Anna nevét, az körbefordul (visszafelé is Anna), meglepődik, visszabillenti, és a sarokba szalad
    if (cat.annaT === undefined) cat.annaT = t + 5.4;
    if (!cat.annaDone && t > cat.annaT && !cat.act) {
      cat.annaDone = true;
      const el = $("h1 .nm");
      if (el && sy < 40 && !REDUCED) {
        const r = el.getBoundingClientRect(),
          h = el.parentElement.getBoundingClientRect();
        cat.act = {
          kind: "anna",
          t0: t,
          el,
          ox: r.left - h.left,
          oy: r.top - h.top,
          w: r.width,
          h: r.height,
        };
        cat.next = t + 14;
      }
    }
    if (!cat.act && !REDUCED && (cat.annaDone || sy > 40)) {
      const h = catSpots.find((x) => {
        if (seenH.has(x)) return false;
        const r = x.getBoundingClientRect();
        return (
          r.top > 90 &&
          r.bottom < vh * 0.7 &&
          getComputedStyle(x).opacity > 0.95 &&
          !x.closest("section").querySelector("[data-p]:not([data-pd])")
        );
      });
      if (h) {
        seenH.add(h);
        cat.annaDone = true;
        const c = [...h.querySelectorAll(".ch")].filter(
          (e) =>
            !e.dataset.off &&
            e.getBoundingClientRect().left > kb.width &&
            e.getBoundingClientRect().width > 6 &&
            e.previousElementSibling &&
            /\p{L}/u.test(e.textContent),
        );
        if (c.length)
          cat.act = { kind: "letter", t0: t, el: c[(Math.random() * c.length) | 0], hit: false };
      }
    }
    if (!cat.act && !REDUCED && cat.annaDone && cat.poke) {
      cat.poke = false;
      if (!inR) {
        const c = $$(
          ".ch, h1 .et, .eyebrow, .ico, .arch-tag, #crest, .btn-hero, .cu, .lead, .fc small, .fc b, .prog li, .foot-links a, .yes, #big-mono",
        ).filter((e) => {
          if (e.dataset.off || e.closest("#intro")) return false;
          const r = e.getBoundingClientRect();
          return (
            r.top > 56 &&
            r.bottom < vh * 0.93 &&
            r.left > kb.width + 10 &&
            r.right < vw - 10 &&
            r.width > 6 &&
            r.width < vw * 0.7 &&
            getComputedStyle(e).opacity > 0.9 &&
            getComputedStyle(e.closest("[data-p]") || e).opacity > 0.9
          );
        });
        // a betűk sokan vannak, ezért a nagyobb elemek kapnak nagyobb súlyt
        const big = c.filter((e) => !e.classList.contains("ch")),
          pool = big.length && Math.random() < 0.65 ? big : c;
        if (pool.length)
          cat.act = {
            kind: "letter",
            t0: t,
            el: pool[(Math.random() * pool.length) | 0],
            hit: false,
          };
        else {
          const q = kEl.getBoundingClientRect();
          say("Miau!", q.left + q.width * 0.7, q.top - 8);
        }
      } else {
        const q = kEl.getBoundingClientRect();
        say("Miau!", q.left + q.width * 0.7, q.top - 8);
      }
    }
    const hx = kEl.offsetLeft + kb.width / 2,
      lerp2 = (a, b, u) => lerp(a, b, cl(u));
    // mancs: lendületet vesz, megáll a levegőben, aztán gyorsan odacsap; könyökben hajlik
    const armA = (x) => (x < 0 || x > 1.3 ? null : x),
      mx2 = (a, b, u) => [lerp(a[0], b[0], cl(u)), lerp(a[1], b[1], cl(u))];
    const setPaw = (a, x) => {
      cat.pw.setAttribute("opacity", a === null ? 0 : 1);
      cat.leanT = a !== null && x > 0.42 && x < 0.95 ? 1 : 0;
      if (a === null) return;
      const S = [67, 82],
        R = [72, 106],
        U = [93, 56],
        D = [105, 104],
        F = [109, 109];
      const T =
        x < 0.3
          ? mx2(R, U, sm(x / 0.3))
          : x < 0.42
            ? [U[0] + Math.sin((x - 0.3) * 52) * 2, U[1] - (x - 0.3) * 30]
            : x < 0.5
              ? mx2([U[0], U[1] - 3.6], D, Math.pow((x - 0.42) / 0.08, 2))
              : x < 0.62
                ? mx2(D, F, sm((x - 0.5) / 0.12))
                : x < 0.95
                  ? F
                  : mx2(F, R, sm((x - 0.95) / 0.35));
      const dx = T[0] - S[0],
        dy = T[1] - S[1],
        l = Math.hypot(dx, dy) || 1,
        bend = 9 * Math.max(-1, Math.min(1, (T[1] - 82) / 18)),
        ex = (S[0] + T[0]) / 2 + (dy / l) * bend,
        ey = (S[1] + T[1]) / 2 - (dx / l) * bend;
      cat.ar.setAttribute(
        "d",
        `M${S[0]} ${S[1]}Q${ex.toFixed(1)} ${ey.toFixed(1)} ${T[0].toFixed(1)} ${T[1].toFixed(1)}`,
      );
      cat.pp.setAttribute(
        "transform",
        `translate(${T[0].toFixed(1)} ${T[1].toFixed(1)}) rotate(${(Math.atan2(T[1] - ey, T[0] - ex) * 57.3).toFixed(1)})`,
      );
      const so = x > 0.44 && x < 0.74 ? 1 - (x - 0.44) / 0.3 : 0;
      cat.sw.setAttribute("opacity", (so * 0.8).toFixed(2));
      if (so) cat.sw.setAttribute("d", `M${U[0] + 8} ${U[1] - 2}Q118 74 ${T[0] + 7} ${T[1] - 4}`);
    };
    let shock = 0;
    cat.leanT = 0;
    if (cat.act && cat.act.kind === "anna") {
      const A = cat.act,
        e = t - A.t0,
        h = A.el.parentElement.getBoundingClientRect();
      const tx = h.left + A.ox + A.w * 0.1 - hx,
        ty = h.top + A.oy + A.h * 0.4 - vh,
        u = e < 0.7 ? sm(e / 0.7) : e < 4.4 ? 1 : 1 - sm(cl((e - 4.4) / 0.5));
      cx = tx * u;
      cy = ty * u - Math.sin(Math.PI * u) * 90 * (u < 1 ? 1 : 0);
      if (e > 2.5 && e < 2.85) cy -= Math.sin((Math.PI * (e - 2.5)) / 0.35) * 24;
      if (e > 0.7 && e < 4.4)
        cat.hd.setAttribute(
          "transform",
          `rotate(${(e > 2.5 && e < 3.2 ? -12 + Math.sin(e * 60) * 2 : 18).toFixed(1)} 50 64)`,
        );
      if (e > 2.5 && e < 3.3)
        shock = Math.min(1, (e - 2.5) / 0.08) * (e > 3.15 ? (3.3 - e) / 0.15 : 1);
      {
        const x = e < 2.6 ? e - 0.8 : e - 3.15;
        setPaw(armA(x), x);
      }
      if (e > 1.2 && !A.h1) {
        A.h1 = A.el.animate(
          [
            { transform: "perspective(900px) rotateY(0deg)" },
            { transform: "perspective(900px) rotateY(540deg)" },
          ],
          { duration: 1250, easing: "cubic-bezier(.2,.7,.2,1)", fill: "forwards" },
        );
      }
      if (e > 2.5 && !A.huh) {
        A.huh = true;
        const q = $("#k-huh");
        q.style.transform = `translate(${(hx + cx + kb.width * 0.3).toFixed(0)}px,${(cy - kb.height * 1.05).toFixed(0)}px)`;
        q.classList.remove("go");
        void q.offsetWidth;
        q.classList.add("go");
      }
      if (e > 3.55 && !A.h2) {
        A.h2 = A.el.animate(
          [
            { transform: "perspective(900px) rotateY(540deg)" },
            { transform: "perspective(900px) rotateY(720deg)" },
          ],
          { duration: 650, easing: "cubic-bezier(.3,1.5,.5,1)", fill: "forwards" },
        );
        A.h2.onfinish = () => {
          A.h1.cancel();
          A.h2.cancel();
        };
      }
      if (e > 4.95) cat.act = null;
    } else if (cat.act && cat.act.kind === "vbeg") {
      const e = t - cat.act.t0,
        x =
          e < 0.3
            ? e
            : e < 3.7
              ? 0.3 + (Math.sin(e * 9) * 0.5 + 0.5) * 0.11
              : 0.95 + ((e - 3.7) / 0.4) * 0.35;
      setPaw(armA(x), 0);
      cat.hd.setAttribute("transform", `rotate(${(-9 + Math.sin(e * 4.5) * 3).toFixed(1)} 50 64)`);
      cy -= Math.abs(Math.sin(e * 4.5)) * 5;
      if (e > 4.1) cat.act = null;
    } else if (cat.act && cat.act.kind === "fish") {
      const A = cat.act,
        e = t - A.t0,
        r = A.el.getBoundingClientRect();
      const tx = Math.max(kb.width * 0.5, r.left + r.width / 2 - kb.width * 0.15) - hx,
        ty = r.top - 4 - vh,
        u = e < 0 ? 0 : e < 0.55 ? sm(e / 0.55) : e < 0.95 ? 1 : 1 - sm(cl((e - 0.95) / 0.65));
      cx = tx * u;
      cy = ty * u - Math.sin(Math.PI * u) * 80 * (u < 1 ? 1 : 0);
      if (e > 0.5 && fish.st === "pop") {
        fish.st = "held";
        fish.t0 = t;
      }
      if (e > 1.7) cat.act = null;
    } else if (cat.act) {
      const A = cat.act,
        e = t - A.t0,
        w = A.el.parentElement.getBoundingClientRect();
      if (!A.hit) {
        const r = A.el.getBoundingClientRect();
        A.dx = r.left - w.left;
        A.dy = r.top - w.top + Math.min(r.height * 0.2, 16);
      }
      const tx = Math.max(kb.width * 0.5, w.left + A.dx - kb.width * 0.42) - hx,
        ty = w.top + A.dy - vh,
        u = e < 0.6 ? sm(e / 0.6) : e < 2.1 ? 1 : 1 - sm(cl((e - 2.1) / 0.6));
      cx = tx * u;
      cy = ty * u - Math.sin(Math.PI * u) * 70 * (u < 1 ? 1 : 0);
      if (e > 0.6 && e < 2.1) {
        cat.hd.setAttribute(
          "transform",
          `rotate(${(e < 1.1 ? 16 + Math.sin(e * 30) * 6 : 22).toFixed(1)} 50 64)`,
        );
      }
      setPaw(armA(e - 0.65), e - 0.65);
      if (e > 1.06 && !A.hit) {
        A.hit = true;
        const el = A.el,
          r = el.getBoundingClientRect();
        if (A.visit) say("Miau!", r.left - 30, r.top - kb.height * 1.2);
        else {
          el.dataset.off = 1;
          const st = getComputedStyle(el).position === "static",
            bigEl = r.width > 90;
          if (st) el.style.position = "relative";
          el.style.zIndex = 5;
          if (window.FX) FX.burst(r.left + r.width / 2, r.top + r.height * 0.4, 10);
          cat.fall.push({
            el,
            st,
            t0: t,
            oy: r.top - w.top,
            h: r.height,
            sx: bigEl ? 14 + Math.random() * 20 : 45 + Math.random() * 45,
            sr: bigEl
              ? (Math.random() < 0.5 ? -1 : 1) * (7 + Math.random() * 12)
              : 190 + Math.random() * 120,
          });
        }
      }
      setHold(e < 1 && !A.visit);
      if (hold && Math.abs(scrollY - holdY) > 1) scrollTo(0, holdY);
      if (e > 2.7) cat.act = null;
    }
    // a lelökött betű a képernyő alján marad akkor is, ha közben görgetsz, aztán visszaugrik a helyére
    cat.fall = cat.fall.filter((F) => {
      const e = t - F.t0,
        w = F.el.parentElement.getBoundingClientRect(),
        d = vh - 6 - (w.top + F.oy + F.h);
      let x = F.sx,
        y = d,
        r = F.sr;
      if (e < 1.1) {
        const q = cl(e / 1.1);
        x = F.sx * q;
        r = F.sr * q;
        y = e < 0.85 ? d * Math.pow(e / 0.85, 2) : d - Math.sin((Math.PI * (e - 0.85)) / 0.25) * 22;
      } else if (e > 5.2) {
        const q = 1 - sm(cl((e - 5.2) / 0.8));
        x *= q;
        y *= q;
        r *= q;
      }
      if (e >= 6) {
        F.el.style.translate = "";
        F.el.style.rotate = "";
        F.el.style.zIndex = "";
        if (F.st) F.el.style.position = "";
        delete F.el.dataset.off;
        return false;
      }
      F.el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      F.el.style.rotate = `${r.toFixed(0)}deg`;
      return true;
    });
    cat.lean += (cat.leanT - cat.lean) * Math.min(1, dt * 16);
    if (!cat.act) cat.pw.setAttribute("opacity", 0);
    if (shock > 0 || cat.shk) {
      cat.shk = shock > 0;
      cat.ey.setAttribute("rx", (5.6 + 2.4 * shock).toFixed(1));
      cat.ey.setAttribute("ry", (5.2 + 3.6 * shock).toFixed(1));
      cat.pu.setAttribute("rx", (2 - 0.9 * shock).toFixed(1));
      cat.pu.setAttribute("ry", (4.2 - 1.8 * shock).toFixed(1));
      cat.mo.forEach((m) => m.setAttribute("opacity", shock.toFixed(2)));
      cat.mn.setAttribute("opacity", (1 - shock).toFixed(2));
    }
    kEl.style.transformOrigin = "50% 100%";
    kEl.style.transform = `translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px) rotate(${(9 * (dog.cud || 0) + 7 * cat.lean - 6 * shock).toFixed(1)}deg) scale(${(1 - 0.06 * shock).toFixed(3)},${(1 + 0.16 * shock).toFixed(3)})`;
    {
      const a = vegT - t,
        op = a > 0 ? Math.min(1, a / 0.3, (4.4 - a) / 0.3) : 0,
        tw2 = thEl[0].offsetWidth,
        bob = Math.sin(t * 3) * 3;
      thEl[0].style.opacity = thEl[1].style.opacity = Math.max(0, op).toFixed(2);
      if (op > 0) {
        thEl[0].style.transform = `translate(${(kb.left + kb.width * 0.55).toFixed(0)}px,${(kb.top - tw2 * 0.92 + bob).toFixed(0)}px)`;
        thEl[1].style.transform = `translate(${(dog.x + dEl.offsetWidth * 0.5 - tw2 * 0.9).toFixed(0)}px,${(vh - dEl.offsetHeight * 1.5 - tw2 - bob).toFixed(0)}px)`;
      }
    }
    {
      const fw = fEl.offsetWidth,
        fh = fEl.offsetHeight;
      let op = 0,
        x = 0,
        y = 0,
        rot = 0,
        sc = 1;
      if (fish.st === "pop") {
        const e = t - fish.t0,
          r = fish.el.getBoundingClientRect();
        x = r.left + r.width / 2;
        y = r.top - Math.sin(Math.min(1, e / 0.7) * Math.PI) * 50 - 8;
        rot = -70 + Math.sin(e * 28) * 24;
        op = Math.min(1, e / 0.08);
        if (e > 2) fish.st = "none";
      } else if (fish.st === "held") {
        const e = t - fish.t0,
          q = kEl.getBoundingClientRect();
        x = q.left + q.width * 0.5;
        y = q.top + q.height * 0.53;
        rot = Math.sin(t * 11) * (e < 3.6 ? 12 : 3);
        op = 1;
        sc = e > 4.6 ? Math.max(0, 1 - (e - 4.6) / 0.3) : 1;
        if (e > 4.9) {
          fish.st = "none";
          say("Nyamm!", q.left + q.width * 0.6, q.top - 6);
        }
      }
      fEl.style.opacity = op.toFixed(2);
      if (op)
        fEl.style.transform = `translate(${(x - fw / 2).toFixed(1)}px,${(y - fh / 2).toFixed(1)}px) rotate(${rot.toFixed(0)}deg) scale(${sc.toFixed(2)})`;
    }
    {
      const nw = nEl.offsetWidth,
        nh = nEl.offsetHeight,
        gy = vh - nh * 0.5 - 3;
      let op = 0,
        x = bone.x,
        y = gy,
        rot = 12;
      if (bone.st === "fall") {
        const e = t - bone.t0;
        y = bone.y0 - 190 * e + 1150 * e * e;
        rot = e * 420;
        op = Math.min(1, e / 0.08);
        if (y >= gy) {
          y = gy;
          bone.st = "down";
          bone.t0 = t;
        }
      } else if (bone.st === "down") {
        const e = t - bone.t0;
        y = gy - Math.abs(Math.sin(Math.min(1, e / 0.35) * Math.PI)) * 14;
        op = 1;
        if (e > 12) bone.st = "none";
      } else if (bone.st === "gnaw") {
        x = dog.x + dEl.offsetWidth / 2 + dog.face * 50 * (dEl.offsetWidth / 124);
        y = gy - 2;
        rot = 8 + Math.sin(t * 13) * 7;
        op = dog.tm < 0.4 ? Math.max(0, dog.tm / 0.4) : 1;
      }
      nEl.style.opacity = op.toFixed(2);
      if (op)
        nEl.style.transform = `translate(${(x - nw / 2).toFixed(1)}px,${(y - nh / 2).toFixed(1)}px) rotate(${rot.toFixed(0)}deg)`;
    }
  }
  return { update, celebrate, menu };
})();
