/* ---------- szirmok ---------- */
(function () {
  if (REDUCED) return;
  const cv = $("#petals"),
    x = cv.getContext("2d");
  let W,
    H,
    D = Math.min(devicePixelRatio || 1, 2),
    ps = [],
    last = 0;
  const size = () => {
    W = cv.width = innerWidth * D;
    H = cv.height = innerHeight * D;
  };
  size();
  addEventListener("resize", size);
  const n = 0,
    R = Math.random; // a lehulló szirmok kikerültek; a konfetti és a szikrák maradnak
  const mk = (init) => ({
    x: R() * 1.2 - 0.1,
    y: init ? R() : -0.08,
    z: 0.35 + R() * 0.65,
    vy: 0.018 + R() * 0.026,
    vx: (R() - 0.5) * 0.016,
    a: R() * 6.28,
    va: (R() - 0.5) * 1.2,
    f: R() * 6.28,
    vf: 0.8 + R() * 1.6,
    gold: R() < 0.3,
    hue: R(),
  });
  for (let i = 0; i < n; i++) ps.push(mk(true));
  const fx = [],
    GC = ["#c9a460", "#e9d39c", "#b28a4f", "#f6e7bd", "#ecd2c9"];
  window.FX = {
    burst(cx, cy, n) {
      for (let i = 0; i < n; i++) {
        const a = R() * 6.28,
          v = 180 + R() * 620;
        fx.push({
          x: cx * D,
          y: cy * D,
          vx: Math.cos(a) * v * D,
          vy: (Math.sin(a) * v - 260) * D,
          g: 900 * D,
          s: (2 + R() * 5) * D,
          a: R() * 6.28,
          va: (R() - 0.5) * 14,
          f: R() * 6.28,
          vf: 6 + R() * 10,
          life: 1.6 + R() * 1.6,
          t: 0,
          c: GC[(R() * GC.length) | 0],
          star: R() < 0.25,
        });
      }
    },
    spark(cx, cy) {
      if (fx.length > (window.FXCAP || 260)) return;
      fx.push({
        x: cx * D,
        y: cy * D,
        vx: (R() - 0.5) * 40 * D,
        vy: (R() * 30 + 10) * D,
        g: 60 * D,
        s: (1.5 + R() * 3) * D,
        a: R() * 6.28,
        va: (R() - 0.5) * 4,
        f: 0,
        vf: 0,
        life: 0.7 + R() * 0.6,
        t: 0,
        c: GC[(R() * 4) | 0],
        star: true,
      });
    },
  };
  let dirtyFx = false;
  let lastSp = 0;
  if (matchMedia("(hover:hover)").matches)
    addEventListener(
      "pointermove",
      (e) => {
        const n = performance.now();
        if (n - lastSp > 34) {
          lastSp = n;
          FX.spark(e.clientX, e.clientY);
        }
      },
      { passive: true },
    );
  function drawFx(dt) {
    for (let i = fx.length - 1; i >= 0; i--) {
      const p = fx[i];
      p.t += dt;
      if (p.t > p.life) {
        fx.splice(i, 1);
        continue;
      }
      p.vy += p.g * dt;
      p.vx *= 0.985;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.a += p.va * dt;
      p.f += p.vf * dt;
      const k = 1 - p.t / p.life;
      x.save();
      x.translate(p.x, p.y);
      x.rotate(p.a);
      x.globalAlpha = Math.min(1, k * 1.6);
      x.fillStyle = p.c;
      if (p.star) {
        const s = p.s * (0.6 + 0.4 * k);
        x.beginPath();
        for (let j = 0; j < 8; j++) {
          const rr = j % 2 ? s * 0.32 : s * 1.5,
            an = (j * Math.PI) / 4;
          x.lineTo(Math.cos(an) * rr, Math.sin(an) * rr);
        }
        x.fill();
      } else {
        x.scale(1, Math.cos(p.f));
        x.fillRect(-p.s, -p.s * 0.6, p.s * 2, p.s * 1.2);
      }
      x.restore();
    }
  }
  function frame(t) {
    requestAnimationFrame(frame);
    if (document.hidden) {
      last = t;
      return;
    }
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    if (fx.length || ps.length || dirtyFx) {
      x.clearRect(0, 0, W, H);
      dirtyFx = fx.length > 0;
    }
    drawFx(dt);
    for (const p of ps) {
      p.y += p.vy * dt * (0.6 + p.z);
      p.x += (p.vx + Math.sin(t / 1900 + p.f) * 0.012) * dt;
      p.a += p.va * dt;
      p.f += p.vf * dt;
      if (p.y > 1.08) Object.assign(p, mk(false));
      const s = (p.gold ? 3.2 : 15) * p.z * D,
        fl = Math.cos(p.f);
      x.save();
      x.translate(p.x * W, p.y * H);
      x.rotate(p.a);
      x.scale(1, p.gold ? 1 : 0.25 + 0.75 * Math.abs(fl));
      x.globalAlpha = (p.gold ? 0.55 : 0.5) * p.z;
      if (p.gold) {
        x.fillStyle = "#c9a460";
        x.beginPath();
        x.arc(0, 0, s, 0, 6.28);
        x.fill();
      } else {
        const g = x.createLinearGradient(0, -s, 0, s);
        g.addColorStop(0, p.hue < 0.5 ? "#f6e3dc" : "#f3ead8");
        g.addColorStop(1, p.hue < 0.5 ? "#e6bdb3" : "#dfd0b2");
        x.fillStyle = g;
        x.beginPath();
        x.moveTo(0, -s);
        x.bezierCurveTo(s * 0.95, -s * 0.55, s * 0.7, s * 0.75, 0, s);
        x.bezierCurveTo(-s * 0.7, s * 0.75, -s * 0.95, -s * 0.55, 0, -s);
        x.fill();
      }
      x.restore();
    }
  }
  requestAnimationFrame(frame);
})();

/* ---------- festett égbolt: rétegzett, párás dombok és alkonyi ég, ami a görgetéssel estébe fordul ---------- */
const Sky = (() => {
  const cv = $("#sky"),
    g = cv.getContext("2d");
  let W = 0,
    H = 0,
    D = 1,
    PQ = 1,
    RQ = 1,
    stars = [],
    flies = [],
    clouds = [],
    shoots = [],
    nextShoot = 0,
    sd = 77;
  const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647,
    cl = (v) => Math.max(0, Math.min(1, v)),
    sm = (t) => t * t * (3 - 2 * t),
    lerp = (a, b, t) => a + (b - a) * t;
  const hx = (h) => [
      parseInt(h.slice(1, 3), 16),
      parseInt(h.slice(3, 5), 16),
      parseInt(h.slice(5, 7), 16),
    ],
    K = (...a) => a.map(hx);
  // kulcsszínek: nappal · aranyóra · alkony · éjszaka
  const C = {
      top: K("#e3edf2", "#f7e3c8", "#c2c3ea", "#040714"),
      up: K("#ecf1ef", "#f8d5b2", "#d9c5e3", "#0b1336"),
      lo: K("#f6eee2", "#f6bd9f", "#f2c0c8", "#231f55"),
      hz: K("#f8ebd8", "#f4a48a", "#f8bf9f", "#5b3a6e"),
      hill: K("#b9c4a8", "#a2645f", "#655f97", "#050814"),
      cloud: K("#ffffff", "#ffd6bd", "#f2a3b4", "#2b3063"),
    },
    CA = [0, 0.62, 0.6, 0.28];
  // hajnal: púderkék ég, barackos horizont (a scroll tetején; a nappali színekbe olvad)
  C.rT = K("#d3e4ea", "#f6bfa6", "#e3b4c6", "#262c5e");
  C.rB = K("#a9c6d6", "#c98d8a", "#7a74a8", "#0a0f2c");
  C.sk = K("#b3bfd0", "#b07880", "#645f8d", "#0a0e22");
  C.tr = K("#9fb592", "#96645f", "#575383", "#0e1630");
  C.rp = K("#ffffff", "#ffd9bf", "#ffd2dc", "#7885c8");
  const TK = [0, 0.3, 0.45, 0.8],
    TAU2 = 6.283185;
  const DW = {
    riT: [250, 216, 190],
    riB: [190, 212, 228],
    sk: [190, 195, 216],
    tr: [176, 196, 170],
    top: [214, 229, 238],
    up: [233, 238, 238],
    lo: [250, 230, 214],
    hz: [251, 208, 176],
    hill: [196, 206, 186],
    sun: [255, 214, 160],
  };
  const BAL = [
      [0.575, 0.2, 1.75, [236, 184, 184], [252, 238, 224]],
      [0.93, 0.46, 0.8, [160, 184, 152], [234, 240, 218]],
      [0.4, 0.05, 0.7, [190, 178, 216], [250, 238, 204]],
    ],
    BALN = [
      [0.86, 0.55, 1.3, [236, 184, 184], [252, 238, 224]],
      [0.1, 0.62, 0.8, [160, 184, 152], [234, 240, 218]],
    ];
  const FP = [0.18, 0.34, 0.6, 1.15],
    LT = [];
  // egyetlen kamera: a görgetés a szakaszok kikötőpontjai közt simán mozgatja a rétegeket, mélység szerint eltérő (k) mértékben
  const KH = [0.18, 0.32, 0.62, 1.8],
    KC = 0.08,
    KF = 0.14,
    KBB = 0.45,
    KMIST = [0.4, 0.4, 0.8],
    KS = 0.02,
    FINE = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const TXS = [
      "h1 .nm",
      "h2",
      ".lead",
      ".eyebrow",
      ".hero-meta",
      ".hero-say",
      ".btn-hero",
      ".fine",
      ".yes",
      ".big-mono",
      ".foot-links",
      ".ribbon",
    ],
    TXB = [".cards", ".sheet", ".prog", ".ph", ".count"];
  let TXT = [],
    TXE = null,
    balA = [1, 1, 1],
    flockA = 1,
    DTt = 0.016,
    frameN = 0;
  const RG = document.createRange();
  const gatherTxt = () => {
    if (!TXE)
      TXE = [
        ...TXS.flatMap((q) => [...document.querySelectorAll(q)].map((e) => [e, 0])),
        ...TXB.flatMap((q) => [...document.querySelectorAll(q)].map((e) => [e, 1])),
      ];
    TXT.length = 0;
    for (const [e, b] of TXE) {
      let r;
      if (b) r = e.getBoundingClientRect();
      else {
        RG.selectNodeContents(e);
        r = RG.getBoundingClientRect();
      }
      if (r.width > 0 && r.bottom > -60 && r.top < innerHeight + 60) TXT.push(r);
    }
  };
  const hitTxt = (x0, y0, x1, y1, pad) => {
    for (const r of TXT)
      if (x1 > r.left - pad && x0 < r.right + pad && y1 > r.top - pad && y0 < r.bottom + pad)
        return true;
    return false;
  };
  let camX = 0,
    VY = 0,
    pcX = 0,
    lastT = 0,
    PMX = 0.5,
    PMY = 0.5,
    SPR = 0,
    MAXS = 6000,
    TRV = 1800,
    ANC = [0, 1, 2, 3, 4, 5],
    VAL = [0, 0, 0, 0, 0, 0],
    SLP = [0, 0, 0, 0, 0, 0];
  const BCOL = [
    [238, 192, 160],
    [200, 186, 228],
    [246, 226, 150],
    [244, 178, 190],
    [176, 208, 226],
  ];
  const mixK = (arr, tau) => {
    const i = Math.min(2, Math.floor(tau)),
      f = cl(tau - i),
      a = arr[i],
      b = arr[i + 1];
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
  };
  const mixC = (a, b, f) => [
      a[0] + (b[0] - a[0]) * f,
      a[1] + (b[1] - a[1]) * f,
      a[2] + (b[2] - a[2]) * f,
    ],
    css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a.toFixed(3)})`;
  const glow = (x, y, r, c, a, sx = 1, sy = 1) => {
    if (a <= 0.003) return;
    g.save();
    g.translate(x, y);
    g.scale(sx, sy);
    const q = g.createRadialGradient(0, 0, 0, 0, 0, r);
    q.addColorStop(0, css(c, a));
    q.addColorStop(0.35, css(c, a * 0.42));
    q.addColorStop(1, css(c, 0));
    g.fillStyle = q;
    g.fillRect(-r, -r, r * 2, r * 2);
    g.restore();
  };
  // dombvonulat: világkoordinátában számolt hullám, így a rétegek tetszőleges távolságra elcsúszhatnak egymáson
  const ridge = (i, wx) => {
    const f = [0.0021, 0.0031, 0.0044, 0.006][i],
      b = [0.735, 0.79, 0.85, 0.955][i],
      a = [0.05, 0.046, 0.04, 0.022][i];
    return (
      H *
      (b +
        a *
          (Math.sin(wx * f + i * 1.7) * 0.6 +
            Math.sin(wx * f * 2.3 + i * 4.1) * 0.28 +
            Math.sin(wx * f * 5.1 + i) * 0.12))
    );
  };
  let flock = null,
    nextFlock = 2.2,
    mist = [],
    flys = [],
    rp = [],
    u = 1,
    hc = 1,
    nar = false,
    stone = null,
    nextStone = 3,
    rips = [];
  const mkFlock = (t0, stat) => {
    const nar = W < 600,
      n = nar ? 4 : 6,
      dir = R() < 0.5 ? 1 : -1,
      sc = nar ? 0.75 : 1;
    return {
      t0,
      dir,
      y: H * (0.1 + R() * 0.2),
      x0: stat ? W * 0.5 : dir > 0 ? -110 : W + 110,
      v: 30 + R() * 14,
      sc,
      b: Array.from({ length: n }, (_, i) => {
        const k = Math.ceil(i / 2),
          side = i % 2 ? 1 : -1;
        return {
          dx: -dir * k * 21 * sc,
          dy: side * k * 9 * sc + (R() - 0.5) * 5,
          ph: R() * 6.28,
          w: 8 + R() * 2.5,
          s: (6 + R() * 2.5) * sc,
        };
      }),
    };
  };
  function build() {
    sd = 77;
    const n = Math.round((W * H) / 4200);
    mist = Array.from({ length: 9 }, (_, k) => ({
      L: k % 3,
      x: R() * 1.4,
      v: 0.0045 + R() * 0.004,
      s: 0.7 + R() * 0.8,
    }));
    flys = Array.from({ length: W < 600 ? 2 : 3 }, (_, i) => ({
      x: 0.12 + R() * 0.76,
      y: 0.6 + R() * 0.11,
      ph: R() * 6.28,
      sp: 0.7 + R() * 0.6,
      c: BCOL[i % BCOL.length],
      s: (W < 600 ? 4.6 : 6) * (0.85 + R() * 0.4),
    }));
    flock = REDUCED ? mkFlock(0, true) : null;
    nextFlock = 2.2;
    u = Math.max(0.62, Math.min(1.05, W / 1300));
    hc = W < 700 ? 0.5 : 1;
    nar = W < 600;
    stone = null;
    rips = [];
    rp = Array.from({ length: Math.round(W / 16) }, () => ({
      x: R() * (W + 80),
      d: R(),
      l: 6 + R() * 16,
      sp: 2 + R() * 5,
    }));
    stars = Array.from({ length: n }, (_, i) => {
      let x, y;
      if (i % 5 < 2) {
        const u = R(),
          o = (R() + R() + R() - 1.5) * H * 0.13;
        x = lerp(W * 0.02, W * 0.98, u) + o * 0.5;
        y = lerp(H * 0.6, H * 0.02, u) + o;
      } else {
        x = R() * W;
        y = R() * H * 0.8;
      }
      return {
        x,
        y,
        r: 0.35 + Math.pow(R(), 3) * 1.6,
        ph: R() * 6.28,
        sp: 0.6 + R() * 2.2,
        warm: R() < 0.3,
      };
    });
    flies = Array.from({ length: Math.round(14 + W / 70) }, () => ({
      x: R(),
      y: 0.56 + R() * 0.4,
      ph: R() * 6.28,
      sp: 0.7 + R() * 1.3,
    }));
    clouds = Array.from({ length: 6 }, (_, i) => ({
      x: R() * 1.4,
      y: 0.1 + R() * 0.42,
      s: 0.6 + R() * 0.9,
      v: 0.0035 + R() * 0.005,
      puffs: Array.from({ length: 6 }, () => [
        (R() - 0.5) * 2.2,
        (R() - 0.5) * 0.5,
        0.6 + R() * 0.7,
      ]),
    }));
  }
  function resize() {
    D = Math.min(1.5, devicePixelRatio || 1);
    W = innerWidth;
    H = innerHeight;
    cv.width = Math.round(W * D * PQ);
    cv.height = Math.round(H * D * PQ);
    fgSize();
    build();
  }
  const updMax = () => {
    MAXS = Math.max(H, document.documentElement.scrollHeight - H);
    TRV = (W < 700 ? 2.2 : 1.25) * W;
    const A = [0];
    for (const id of ["invite", "details", "program", "count-sec", "rsvp", "end"]) {
      const e = document.getElementById(id);
      A.push(
        Math.max(
          A[A.length - 1] + 1,
          e ? e.getBoundingClientRect().top + scrollY : A[A.length - 1] + H,
        ),
      );
    }
    A[6] = Math.max(A[5] + 1, Math.min(A[6], MAXS));
    // keskeny kijelzőn a Kacsakő a visszaszámlálás és az „Ott leszel?” cím alatt teljes egészében a képen marad (a kamera ott megáll), majd az űrlap alatt kicsúszik
    const tc = (A[4] - A[3]) / Math.max(1, A[5] - A[3]),
      hold = Math.min(1.2 * TRV, 1.25 * TRV - 0.78 * W + 124),
      V =
        W < 600
          ? [0, 0.17 * TRV, 0.42 * TRV, 0.58 * TRV, hold, hold, 1.25 * TRV + 190]
          : [0, 0.17, 0.42, 0.58, 0.58 + 0.27 * tc, 0.85, 1.25].map((v) => v * TRV),
      d = [];
    for (let i = 0; i < 6; i++) d.push((V[i + 1] - V[i]) / (A[i + 1] - A[i]));
    SLP = [d[0]];
    for (let i = 1; i < 6; i++)
      SLP.push(d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]));
    SLP.push(0);
    ANC = A;
    VAL = V;
  };
  const camTarget = (sy) => {
    const A = ANC,
      N = A.length - 1;
    if (sy <= A[0]) return VAL[0];
    if (sy >= A[N]) return VAL[N];
    let i = 0;
    while (sy > A[i + 1]) i++;
    const h = A[i + 1] - A[i],
      t = (sy - A[i]) / h,
      t2 = t * t,
      t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * VAL[i] +
      (t3 - 2 * t2 + t) * h * SLP[i] +
      (-2 * t3 + 3 * t2) * VAL[i + 1] +
      (t3 - t2) * h * SLP[i + 1]
    );
  };
  const kk = (k) => (REDUCED ? 1 : k),
    lx = (k) => camX * kk(k) + (REDUCED ? 0 : (PMX - 0.5) * 14 * Math.min(k, 1.55)),
    ly = (k) =>
      REDUCED
        ? 0
        : -(PMY - 0.5) * 5 * Math.min(k, 1.55) +
          (k > 1 ? (k - 1) * 10 : -(1 - k) * 6) * SPR +
          VY * (0.3 + (0.7 * Math.min(k, 1.8)) / 1.8);
  // ---------- előtér: fűzfa, nád, fenyő — gyorsabb (FK) kamera, a szöveges oszlopot elhalványítja a maszk ----------
  const fv = $("#fg"),
    f = fv ? fv.getContext("2d") : null,
    mc = document.createElement("canvas"),
    m2 = mc.getContext("2d");
  let fgC = 0,
    fgDrawn = 1e9,
    fgT = 0,
    fgD = 0,
    FD = 0.8;
  const FK = 1.95,
    hh = (n) => {
      const q = Math.sin(n * 127.1 + 31.7) * 43758.5453;
      return q - Math.floor(q);
    };
  const fgSize = () => {
    fgDrawn = 1e9;
    if (!f) return;
    FD = Math.min(D, 2);
    fv.width = mc.width = Math.round(W * FD);
    fv.height = mc.height = Math.round(H * FD);
    m2.setTransform(FD, 0, 0, FD, 0, 0);
    m2.globalCompositeOperation = "source-over";
    m2.clearRect(0, 0, W, H);
    // a maszk az elfedés mértéke: középen (és mobilon szinte mindenütt) kitörli a rajzot, így a szöveg fölött sosem lóg semmi
    const gr = (x0, y0, x1, y1, st) => {
      const q = m2.createLinearGradient(x0, y0, x1, y1);
      for (const [o, a] of st) q.addColorStop(o, `rgba(0,0,0,${a})`);
      return q;
    };
    if (W >= 700) {
      m2.fillStyle = gr(0, 0, W, 0, [
        [0, 0],
        [0.07, 0],
        [0.17, 1],
        [0.83, 1],
        [0.93, 0],
        [1, 0],
      ]);
      m2.fillRect(0, 0, W, H);
      m2.globalCompositeOperation = "destination-in";
      m2.fillStyle = gr(0, 0, 0, H, [
        [0, 1],
        [0.82, 1],
        [0.865, 0],
        [1, 0],
      ]);
      m2.fillRect(0, 0, W, H);
    } else {
      m2.fillStyle = "#000";
      m2.fillRect(0, 0, W, H);
      m2.globalCompositeOperation = "destination-out";
      m2.fillStyle = gr(0, 0, 0, H, [
        [0, 0],
        [0.89, 0],
        [0.925, 1],
        [1, 1],
      ]);
      m2.fillRect(0, 0, W, H);
      for (const sx of [0, W]) {
        const q = m2.createRadialGradient(sx, 0, W * 0.2, sx, 0, W * 0.46);
        q.addColorStop(0, "rgba(0,0,0,1)");
        q.addColorStop(1, "rgba(0,0,0,0)");
        m2.fillStyle = q;
        m2.fillRect(sx ? W * 0.4 : 0, 0, W * 0.6, H * 0.5);
      }
      m2.globalCompositeOperation = "source-over";
    }
  };
  const fgDraw = (tau, dawn) => {
    if (!f || REDUCED) return;
    fgC = fgDrawn > 1e8 ? camX : fgC + (camX - fgC) * (1 - Math.exp(-DTt / 0.15));
    if (
      Math.abs(fgC - fgDrawn) < 0.02 &&
      Math.abs(tau - fgT) < 0.004 &&
      Math.abs(dawn - fgD) < 0.004
    )
      return;
    fgDrawn = fgC;
    fgT = tau;
    fgD = dawn;
    f.setTransform(FD, 0, 0, FD, 0, 0);
    f.globalCompositeOperation = "source-over";
    f.clearRect(0, 0, W, H);
    const sc = Math.max(0.62, Math.min(1.3, H / 860)),
      P = Math.max(W, 760) * 2.4,
      base = mixC(TRC, [24, 38, 32], 0.5),
      lite = mixC(base, SKC, 0.28),
      X = (fr) => ((((P * fr - fgC * FK) % P) + P) % P) - P * 0.2;
    const edge = (x) => 1 - sm(cl((Math.min(x, W - x) / W - 0.06) / 0.12)),
      reeds = (x, n, hmax, sp, sd) => {
        const e = W < 700 ? 0 : edge(x);
        hmax = W < 700 ? H * 0.07 : hmax * e + H * 0.1 * (1 - e);
        for (let i = 0; i < n; i++) {
          const bx = x + (i - n / 2) * sp * (0.7 + 0.6 * hh(i + sd)),
            h = hmax * (0.5 + 0.5 * hh(i * 3 + sd)),
            ln = (hh(i * 7 + sd) - 0.5) * hmax * 0.3;
          f.fillStyle = css(i % 3 ? base : lite, 0.94);
          f.beginPath();
          f.moveTo(bx - 1.5, H + 3);
          f.quadraticCurveTo(bx + ln * 0.15, H - h * 0.5, bx + ln, H - h);
          f.quadraticCurveTo(bx + ln * 0.15 + 2.6, H - h * 0.5, bx + 2.2, H + 3);
          f.fill();
          if (i % 4 === 1) {
            f.fillStyle = css(mixC(base, [96, 64, 48], 0.35));
            f.beginPath();
            f.ellipse(bx + ln * 0.9, H - h * 0.86, 2.7, 9 * sc, ln * 0.004, 0, TAU2);
            f.fill();
          }
        }
      };
    const willow = (x, sn, sd) => {
      const ax = x - 50 * sc * sn,
        bx = x + 190 * sc * sn,
        by = 46 * sc;
      f.strokeStyle = css(base, 0.95);
      f.lineWidth = 3.4 * sc;
      f.lineCap = "round";
      f.beginPath();
      f.moveTo(ax, -10);
      f.quadraticCurveTo(x + 60 * sc * sn, -14 * sc, bx, by);
      f.stroke();
      for (let k = 0; k <= 15; k++) {
        const t = k / 15,
          px = (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * (x + 60 * sc * sn) + t * t * bx,
          py = (1 - t) * (1 - t) * -10 + 2 * (1 - t) * t * -14 * sc + t * t * by,
          len =
            (60 + 170 * hh(k + sd)) *
            sc *
            (W < 700 ? 0.5 : 1) *
            (0.55 + 0.45 * Math.sin(t * 2.6 + 0.4)),
          dx = (hh(k * 5 + sd) - 0.5) * 26;
        f.strokeStyle = css(k % 2 ? base : lite, 0.9);
        f.lineWidth = 1.3 * sc;
        f.beginPath();
        f.moveTo(px, py);
        f.quadraticCurveTo(px + dx * 0.3, py + len * 0.5, px + dx, py + len);
        f.stroke();
        f.fillStyle = css(k % 2 ? lite : base, 0.9);
        f.beginPath();
        for (let j = 1; j * 12 * sc < len; j++) {
          const q = (j * 12 * sc) / len,
            lx2 = px + dx * (q * q + 0.3 * q),
            ly2 = py + len * q;
          f.ellipse(lx2 + (j % 2 ? 3 : -3), ly2, 1.9 * sc, 6.5 * sc, j % 2 ? 0.35 : -0.35, 0, TAU2);
        }
        f.fill();
      }
    };
    const pine = (x, hgt) => {
      hgt =
        W < 700 ? H * 0.08 * (1 - sm(cl((Math.min(x, W - x) / W - 0.02) / 0.2))) : hgt * edge(x);
      if (hgt < 8) return;
      f.fillStyle = css(mixC(base, SKC, 0.18), 0.86);
      f.beginPath();
      for (let k = 0; k < 4; k++) {
        const yt = H + 6 - hgt * (1 - k * 0.2),
          w = hgt * 0.26 * (1 - k * 0.16),
          yb = H + 6 - hgt * (0.62 - k * 0.2) + (k ? 0 : 40);
        f.moveTo(x - w, Math.min(H + 8, yb + hgt * 0.2));
        f.lineTo(x, yt);
        f.lineTo(x + w, Math.min(H + 8, yb + hgt * 0.2));
      }
      f.fill();
    };
    if (W >= 700) {
      willow(X(0.1), 1, 11);
      willow(X(0.68), -1, 67);
    }
    reeds(X(0.27), 7, H * 0.36, 11 * sc, 27);
    reeds(X(0.83), 8, H * 0.32, 10 * sc, 83);
    reeds(X(0.47), 4, H * 0.12, 14 * sc, 47);
    pine(X(0.54), H * 0.26);
    pine(X(0.95), H * 0.2);
    f.globalCompositeOperation = "destination-out";
    f.drawImage(mc, 0, 0, W, H);
    f.globalCompositeOperation = "source-over";
  };
  {
    const sh = $("#sheet");
    if (fv && sh) {
      const dim = () => {
        const r = sh.getBoundingClientRect();
        fv.classList.toggle(
          "dim",
          innerWidth < 700 && r.top < innerHeight * 0.93 && r.bottom > innerHeight * 0.9,
        );
      };
      addEventListener("scroll", dim, { passive: true });
      addEventListener("resize", dim);
    }
  }
  addEventListener("resize", () => {
    resize();
    updMax();
  });
  resize();
  addEventListener("load", updMax);
  setInterval(updMax, 2000);
  setTimeout(updMax, 300);
  // ---------- budapesti táj: Duna, látkép, Kacsakő, cserkészpark (mind lapos, rétegzett sziluett) ----------
  let T = 0,
    NV = 0,
    HZ = [0, 0, 0],
    SKC = [0, 0, 0],
    TKV = 0,
    YR = 0,
    RH = 0,
    TRC = [0, 0, 0],
    RIPC = [255, 255, 255],
    DAWN = 0,
    TAU = 0;
  const tn = (c) => mixC(c, SKC, TKV),
    kc = (c, a = 1) => css(tn(c), a);
  const lamp = (x, y, ym) => {
    LT.push(x, y, ym);
  };
  const circ = (x, y, r) => {
    g.moveTo(x + r, y);
    g.arc(x, y, r, 0, TAU2);
  };
  const tree = (x, yb, h, r, pop) => {
    g.fillStyle = css(mixC(TRC, SKC, 0.25));
    g.fillRect(x - 1.1, yb - h * 0.5, 2.2, h * 0.5);
    g.fillStyle = css(TRC);
    g.beginPath();
    if (pop) {
      g.moveTo(x + r * 0.5, yb - h * 0.55);
      g.ellipse(x, yb - h * 0.58, r * 0.5, h * 0.5, 0, 0, TAU2);
    } else {
      circ(x, yb - h, r);
      circ(x - r * 0.75, yb - h + r * 0.45, r * 0.78);
      circ(x + r * 0.75, yb - h + r * 0.4, r * 0.82);
      circ(x, yb - h - r * 0.45, r * 0.7);
    }
    g.fill();
  };
  // ---------- látkép: statikus sokszög-készletek (egységkoordináták, felfelé negatív y), egyszer építve ----------
  const mkSet = () => {
    const a = [],
      ar = (p) => {
        let s = 0;
        for (let i = 0, n = p.length; i < n; i++) {
          const q = p[(i + 1) % n];
          s += p[i][0] * q[1] - q[0] * p[i][1];
        }
        return s;
      };
    a.add = (p) => {
      if (ar(p) < 0) p = p.slice().reverse();
      a.push(p.flat());
    };
    a.hole = (p) => {
      if (ar(p) > 0) p = p.slice().reverse();
      a.push(p.flat());
    };
    a.rect = (x0, y0, x1, y1) =>
      a.add([
        [x0, y0],
        [x1, y0],
        [x1, y1],
        [x0, y1],
      ]);
    a.sym = (p) => {
      a.add(p);
      a.add(p.map(([x, y]) => [-x, y]));
    };
    a.rsym = (x0, y0, x1, y1) => {
      a.rect(x0, y0, x1, y1);
      a.rect(-x1, y0, -x0, y1);
    };
    return a;
  };
  const fillSet = (sets, ox, oy, sx, sy) => {
    g.beginPath();
    for (const set of sets)
      for (const p of set) {
        g.moveTo(ox + p[0] * sx, oy + p[1] * sy);
        for (let i = 2; i < p.length; i += 2) g.lineTo(ox + p[i] * sx, oy + p[i + 1] * sy);
        g.closePath();
      }
    g.fill();
  };
  const crs = (pts, n) => {
    const o = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)],
        p1 = pts[i],
        p2 = pts[i + 1],
        p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let k = 0; k < n; k++) {
        const t = k / n,
          t2 = t * t,
          t3 = t2 * t,
          f = (j) =>
            0.5 *
            (2 * p1[j] +
              (-p0[j] + p2[j]) * t +
              (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 +
              (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3);
        o.push([f(0), f(1)]);
      }
    }
    o.push(pts[pts.length - 1]);
    return o;
  };
  const hillY = (pr, x) => {
    for (let i = 0; i < pr.length - 1; i++)
      if (x <= pr[i + 1][0])
        return pr[i][1] + ((pr[i + 1][1] - pr[i][1]) * (x - pr[i][0])) / (pr[i + 1][0] - pr[i][0]);
    return 0;
  };
  // Országház: a folyóparti homlokzat, 1 egység ~ 1,1 m (268 m hosszú, ~100 m magas)
  const PL = (() => {
    const pl = mkSet(),
      wl = mkSet(),
      ra = mkSet(),
      ww = mkSet(),
      pn = mkSet(),
      rb = mkSet(),
      hi = mkSet(),
      pd = mkSet(),
      win = mkSet(),
      bt = mkSet(),
      dm = mkSet(),
      cu = mkSet();
    // csúcsíves ablak; c: középre (nem tükrözve)
    const aw = (x, w, y0, y1, c) => {
      const q = [
        [x - w, y1],
        [x - w, y0 + w * 1.5],
        [x, y0],
        [x + w, y0 + w * 1.5],
        [x + w, y1],
      ];
      c ? win.add(q) : win.sym(q);
    };
    // egyszínű, világos kőhomlokzat; a kiugró pavilonokat sötétebb saroktámpillér, meredek kontytető, rézzöld gerinc és két karcsú rézzöld torony jelzi
    pl.rect(-158, -4, 158, 2);
    wl.rect(-153, -26, 153, -4);
    ra.sym([
      [27, -26],
      [28, -28.2],
      [153, -28.2],
      [153, -26],
    ]);
    for (let x = 30.5; x < 152; x += 5)
      rb.sym([
        [x - 2.5, -26],
        [x, -31],
        [x + 2.5, -26],
      ]);
    // végpavilonok
    wl.rsym(119, -35, 153, -26);
    bt.rsym(119, -39, 121.4, -4);
    bt.rsym(150.6, -39, 153, -4);
    rb.sym([
      [121, -35],
      [125, -43],
      [147, -43],
      [151, -35],
    ]);
    cu.rsym(125, -44, 147, -43);
    for (const x of [120.2, 151.8])
      cu.sym([
        [x - 1.5, -39],
        [x, -51],
        [x + 1.5, -39],
      ]);
    for (const x of [130, 136, 142])
      dm.sym([
        [x - 2.2, -35],
        [x, -40],
        [x + 2.2, -35],
      ]);
    // üléstermi tömbök zászlóval
    wl.rsym(53, -40, 87, -26);
    bt.rsym(53, -45, 55.4, -4);
    bt.rsym(84.6, -45, 87, -4);
    rb.sym([
      [55, -40],
      [59, -49],
      [81, -49],
      [85, -40],
    ]);
    cu.rsym(59, -50, 81, -49);
    for (const x of [54.2, 85.8])
      cu.sym([
        [x - 1.5, -45],
        [x, -60],
        [x + 1.5, -45],
      ]);
    for (const x of [62, 70, 78])
      dm.sym([
        [x - 2.4, -40],
        [x, -46],
        [x + 2.4, -40],
      ]);
    cu.rsym(69.75, -58, 70.25, -50);
    rb.rsym(70.25, -58, 73.4, -56);
    // középrész: kupoladob, két fehér torony
    wl.rect(-27, -32, 27, -26);
    bt.rsym(25.4, -32, 27, -4);
    rb.add([
      [-28, -32],
      [-25, -35.5],
      [25, -35.5],
      [28, -32],
    ]);
    dm.rect(-13, -50, 13, -32);
    for (const x of [2.25, 6.75, 11.25]) bt.rsym(x - 0.35, -50, x + 0.35, -35.5);
    dm.rsym(21.8, -52, 26.2, -32);
    pn.sym([
      [21.5, -52],
      [24, -64],
      [26.5, -52],
    ]);
    for (const x of [13.2, 8.2])
      pn.sym([
        [x - 0.9, -50],
        [x, -55.5],
        [x + 0.9, -50],
      ]);
    const dl = [
      [-12.4, -50],
      [-13, -54],
      [-12.4, -59],
      [-10.4, -63.6],
      [-7.2, -67.2],
      [-3.6, -69.4],
      [0, -70.2],
    ];
    rb.add(
      dl.concat(
        dl
          .slice(0, -1)
          .reverse()
          .map(([x, y]) => [-x, y]),
      ),
    );
    hi.add(dl.concat([[0, -50]]));
    rb.rect(-2, -74.5, 2, -70);
    pd.add([
      [-1.7, -74.5],
      [0, -90],
      [1.7, -74.5],
    ]);
    for (const [a, b] of [
      [30.5, 52],
      [90.5, 117],
    ])
      for (let x = a; x < b; x += 5) {
        aw(x, 0.9, -23, -15.5);
        aw(x, 0.9, -13, -5.5);
      }
    for (let k = 0; k < 6; k++) {
      let x = 124.5 + 4.6 * k;
      aw(x, 1, -23.5, -15.5);
      aw(x, 1, -13, -5.5);
      x = 58.5 + 4.6 * k;
      aw(x, 1, -38.5, -32);
      aw(x, 1, -23.5, -15.5);
      aw(x, 1, -13, -5.5);
    }
    for (const x of [-19.25, -13.75, -8.25, -2.75, 2.75, 8.25, 13.75, 19.25]) {
      aw(x, 1, -24, -15.5, 1);
      aw(x, 1, -13, -5.5, 1);
    }
    for (let x = -9; x <= 9; x += 4.5) aw(x, 0.8, -47.5, -37, 1);
    return {
      pl,
      wl,
      ra,
      ww,
      pn,
      rb,
      hi,
      pd,
      win,
      bt,
      dm,
      cu,
      A: [pl, wl, dm, ra, rb, cu],
      pls: [pl, wl],
      rfs: [ra, rb],
    };
  })();
  // Lánchíd: a torony a deck-szintre (y = 0) van igazítva; E = hídfő, T = tornyok távolsága a középtől
  const BR = (() => {
    const tw = mkSet(),
      tl = mkSet(),
      td = mkSet(),
      ab = mkSet(),
      ln = mkSet(),
      sL = mkSet(),
      sR = mkSet(),
      pt = mkSet(),
      qc = mkSet(),
      qj = mkSet(),
      sl = mkSet(),
      pf = mkSet(),
      tr = mkSet();
    tw.rect(-10, 0, 10, 12);
    tw.rect(-12, 10, 12, 14);
    tw.add([
      [-8, 0],
      [-7.2, -30],
      [-6.6, -44],
      [6.6, -44],
      [7.2, -30],
      [8, 0],
    ]);
    tw.rect(-8.4, -47.5, 8.4, -44);
    tw.add([
      [-6.2, -47.5],
      [-4.4, -51],
      [-1.5, -53.5],
      [1.5, -53.5],
      [4.4, -51],
      [6.2, -47.5],
    ]);
    tw.hole([
      [-4.5, 0],
      [-4.5, -8],
      [-3.9, -10.3],
      [-2.4, -12],
      [-0.8, -12.9],
      [0.8, -12.9],
      [2.4, -12],
      [3.9, -10.3],
      [4.5, -8],
      [4.5, 0],
    ]);
    tl.add([
      [-8, 0],
      [-7.2, -30],
      [-6.6, -44],
      [-4.4, -44],
      [-4.9, -30],
      [-5.6, 0],
    ]);
    td.add([
      [8, 0],
      [7.2, -30],
      [6.6, -44],
      [4.4, -44],
      [4.9, -30],
      [5.6, 0],
    ]);
    ab.rsym(141, -9, 161, 14);
    ab.rsym(139.4, -11.2, 162.6, -9);
    ln.rsym(128.5, -5, 138, 0);
    ln.sym([
      [129.5, -5],
      [130.3, -7.6],
      [132.4, -8.8],
      [135.4, -8.2],
      [137.2, -6.4],
      [137.2, -5],
    ]);
    // partok: alacsony, vékony rakpartsáv; a hídfő mögött lágy, a Várhegy lábába simuló töltés, az Alagút kis kapuzata és összeolvadó lombtömegek
    const ck = (st, x, y, r) => {
      const q = [];
      for (let i = 0; i < 14; i++)
        q.push([x + Math.cos((i * Math.PI) / 7) * r, y + Math.sin((i * Math.PI) / 7) * r]);
      st.add(q);
    };
    sL.add([
      [-150, 3],
      [-262, 3],
      [-272, 14],
      [-150, 14],
    ]);
    qc.add(
      crs(
        [
          [-161, -8],
          [-190, -8],
          [-220, -6],
          [-245, -2],
          [-262, 3],
        ],
        5,
      ).concat([[-161, 3]]),
    );
    sR.add([
      [150, 3],
      [352, 3],
      [362, 14],
      [150, 14],
    ]);
    sl.add(
      crs(
        [
          [161, -8],
          [200, -9],
          [240, -8.5],
          [285, -5],
          [322, -1],
          [352, 3],
        ],
        5,
      ).concat([[161, 3]]),
    );
    pf.rect(215, -24, 239, -7);
    pf.rect(213.8, -25.6, 240.2, -24);
    pf.add([
      [215, -25.6],
      [227, -30],
      [239, -25.6],
    ]);
    pt.add([
      [221, -7],
      [221, -15],
      [222.5, -18.4],
      [225, -20.2],
      [227, -20.6],
      [229, -20.2],
      [231.5, -18.4],
      [233, -15],
      [233, -7],
    ]);
    for (const [x, y, r] of [
      [184, -11, 4.4],
      [190, -14.5, 6],
      [198, -13, 5.6],
      [205, -10.5, 4.2],
      [248, -12, 5.2],
      [255, -15.5, 6.6],
      [263, -13, 6],
      [270, -9.5, 4.4],
      [296, -6.5, 4.2],
      [302, -8.5, 5.2],
      [309, -5, 3.8],
    ])
      ck(tr, x, y, r);
    return {
      tw: [tw],
      tl: [tl],
      td: [td],
      ab: [ab],
      ln: [ln],
      sL: [sL],
      sR: [sR],
      pt: [pt],
      qc: [qc],
      qj: [qj],
      sl: [sl],
      pf: [pf],
      tr: [tr],
    };
  })();
  // Buda: Gellért-hegy (Citadella, Szabadság-szobor) és a Várhegy (palota, Mátyás-templom, Halászbástya)
  const BU = (() => {
    const gel = mkSet(),
      gb = mkSet(),
      ch = mkSet(),
      cb = mkSet(),
      cr2 = mkSet(),
      cw = mkSet();
    const gp = [
      [-215, 0],
      [-190, 12],
      [-150, 44],
      [-110, 82],
      [-70, 100],
      [-20, 106],
      [30, 102],
      [90, 88],
      [160, 62],
      [230, 30],
      [290, 10],
      [330, 0],
    ];
    gel.add(
      crs(gp, 5)
        .map(([x, h]) => [x, -h])
        .concat([
          [330, 16],
          [-215, 16],
        ]),
    );
    gb.add([
      [-40, -103],
      [-37, -111],
      [-31, -113.5],
      [40, -113.5],
      [47, -111],
      [51, -103],
    ]);
    gb.rect(24, -121, 33, -113);
    gb.rect(-12, -118, -4, -113);
    gb.add([
      [-13, -118],
      [-8, -123],
      [-3, -118],
    ]);
    gb.add([
      [23, -121],
      [28.5, -126],
      [34, -121],
    ]);
    gb.rect(-27.5, -128, -20.5, -113);
    gb.add([
      [-26.4, -128],
      [-25.6, -136],
      [-24.6, -139.4],
      [-23.4, -139.4],
      [-22.4, -136],
      [-21.6, -128],
    ]);
    gb.rect(-24.7, -142, -23.3, -139);
    gb.add([
      [-24.1, -138],
      [-23.1, -138],
      [-21.4, -146.4],
      [-22.4, -146.8],
    ]);
    gb.add([
      [-23.6, -146.2],
      [-21, -146.8],
      [-21.8, -149.4],
      [-23.2, -149],
    ]);
    const cp = [
      [-225, 0],
      [-205, 8],
      [-180, 30],
      [-150, 52],
      [-120, 62],
      [-80, 66],
      [60, 67],
      [130, 64],
      [180, 52],
      [215, 30],
      [250, 10],
      [285, 0],
    ];
    ch.add(
      crs(cp, 5)
        .map(([x, h]) => [x, -h])
        .concat([
          [285, 16],
          [-225, 16],
        ]),
    );
    const cn = mkSet(),
      pb = mkSet(),
      cg = mkSet(),
      mr = mkSet(),
      pw = (x, w, y0, y1) =>
        cn.add([
          [x - w, y1],
          [x - w, y0 + w * 1.5],
          [x, y0],
          [x + w, y0 + w * 1.5],
          [x + w, y1],
        ]);
    // Budavári Palota: hosszú, alacsony homlokzat, két végrizalit manzárdtetővel, középen oszlopos dob és kupola
    pb.rect(14, -83, 176, -50);
    pb.rect(14, -84.6, 176, -83.6);
    for (let x = 15; x < 176; x += 3) pb.rect(x, -83.7, x + 0.7, -82.9);
    pb.rect(8, -87, 34, -50);
    pb.rect(156, -87, 182, -50);
    pb.rect(7, -88.6, 35, -87);
    pb.rect(155, -88.6, 183, -87);
    pb.rect(68, -89, 122, -50);
    pb.rect(66.6, -90.8, 123.4, -89);
    pb.add([
      [74, -90.8],
      [95, -98.5],
      [116, -90.8],
    ]);
    pb.rect(83, -110, 107, -96);
    pb.rect(81.4, -111.8, 108.6, -110);
    {
      const d = [
        [82.4, -111.8],
        [82, -116],
        [84, -121.5],
        [87.6, -125.6],
        [91.2, -127.8],
        [95, -128.6],
      ];
      cg.add(
        d.concat(
          d
            .slice(0, -1)
            .reverse()
            .map(([x, y]) => [190 - x, y]),
        ),
      );
    }
    cg.rect(93, -134, 97, -128);
    cg.add([
      [92.4, -134],
      [93.6, -137.5],
      [96.4, -137.5],
      [97.6, -134],
    ]);
    cg.rect(94.7, -143, 95.3, -137.5);
    for (let x = 86; x <= 104; x += 3.6) cn.rect(x - 0.7, -108.5, x + 0.7, -98.5);
    for (let x = 74; x <= 116; x += 6) cn.rect(x - 0.9, -87, x + 0.9, -66);
    for (let x = 39.5; x < 66; x += 6.5)
      for (const m of [x, 190 - x]) {
        cn.rect(m - 1.2, -80, m + 1.2, -70.5);
        cn.rect(m - 1.2, -68, m + 1.2, -64.5);
      }
    for (const x of [14.5, 21, 27.5])
      for (const m of [x, 190 - x]) {
        cn.rect(m - 1.2, -84, m + 1.2, -72.5);
        cn.rect(m - 1.2, -70, m + 1.2, -65);
      }
    // Mátyás-templom: meredek tetős hajó támpillérekkel, szentély, tagolt harangtorony négy fiatoronnyal és tűsisakkal, kis Béla-torony
    cb.rect(-92, -86, -34, -50);
    mr.add([
      [-93.5, -86],
      [-88, -104],
      [-40, -104],
      [-34, -86],
    ]);
    cr2.rect(-88, -105.2, -40, -104);
    cb.rect(-104, -80, -92, -50);
    cr2.add([
      [-105, -80],
      [-102, -91],
      [-94, -93],
      [-92, -80],
    ]);
    for (let x = -86; x <= -44; x += 7) {
      cb.rect(x - 4.3, -90, x - 2.9, -86);
      cr2.add([
        [x - 4.7, -90],
        [x - 3.6, -95],
        [x - 2.5, -90],
      ]);
      pw(x, 1.1, -83, -69);
    }
    cb.rect(-36, -114, -20, -50);
    cb.rect(-37.2, -116.4, -18.8, -114);
    cb.rect(-34, -130, -22, -116.4);
    cb.rect(-35, -131.6, -21, -130);
    cr2.add([
      [-34.4, -131.6],
      [-28, -170],
      [-21.6, -131.6],
    ]);
    for (const x of [-36.2, -19.8]) {
      cb.rect(x - 1.1, -122, x + 1.1, -116.4);
      cr2.add([
        [x - 1.5, -122],
        [x, -131],
        [x + 1.5, -122],
      ]);
    }
    pw(-30.6, 0.9, -111, -98);
    pw(-25.4, 0.9, -111, -98);
    pw(-28, 1.1, -127.5, -119);
    pw(-28, 1.6, -92, -78);
    cb.rect(-17, -94, -8, -50);
    cb.rect(-17.8, -95.6, -7.2, -94);
    cr2.add([
      [-17.4, -95.6],
      [-12.5, -108],
      [-7.6, -95.6],
    ]);
    pw(-12.5, 0.8, -91, -83);
    // Halászbástya: árkádos fal, hét kúpsisakos torony, középen a legmagasabb
    cw.rect(-154, -72, -106, -48);
    cw.rect(-155, -73.4, -105, -72);
    for (const [x, hh] of [
      [-151, 6],
      [-144, 9],
      [-137, 7],
      [-129.5, 18],
      [-122, 7],
      [-115, 9],
      [-108, 6],
    ]) {
      const w = hh > 12 ? 3.6 : 2.6,
        t = -73.4 - hh;
      cw.rect(x - w, t, x + w, -72);
      cw.rect(x - w - 0.7, t - 1.2, x + w + 0.7, t);
      cw.add([
        [x - w - 0.5, t - 1.2],
        [x, t - 1.2 - w * 3.4],
        [x + w + 0.5, t - 1.2],
      ]);
      cn.rect(x - 0.45, t + 2, x + 0.45, t + 2 + Math.min(5, hh * 0.5));
    }
    for (let x = -151.5; x <= -108; x += 3.6) pw(x, 1.1, -69.5, -62.5);
    return { gel, gb, ch, cb, cr2, cw, cn, pb, cg, mr };
  })();
  const parl = (cx, yb, s) => {
    const w0 = SKC,
      lc = mixC(w0, [255, 250, 240], 0.2 - 0.12 * NV),
      rc = mixC(w0, [104, 50, 62], 0.34),
      dc = mixC(w0, [40, 40, 84], 0.3);
    g.fillStyle = css(lc);
    fillSet(PL.pls, cx, yb, s, s);
    fillSet([PL.pl], cx, yb, s, s);
    g.fillStyle = css(rc);
    fillSet([PL.ra], cx, yb, s, s);
    g.fillStyle = css(lc);
    fillSet([PL.pn], cx, yb, s, s);
    g.fillStyle = css(rc);
    fillSet([PL.rb, PL.pd], cx, yb, s, s);
    g.fillStyle = css(w0);
    fillSet([PL.bt], cx, yb, s, s);
    g.fillStyle = css(lc);
    fillSet([PL.dm], cx, yb, s, s);
    g.fillStyle = css(mixC(w0, [74, 124, 110], 0.32));
    fillSet([PL.cu], cx, yb, s, s);
    g.fillStyle = css(mixC(rc, [255, 246, 232], 0.13 - 0.08 * NV));
    fillSet([PL.hi], cx, yb, s, s);
    g.fillStyle = css(dc, 0.5 * (1 - NV * 0.8));
    fillSet([PL.win], cx, yb, s, s);
    if (NV > 0.02) {
      g.fillStyle = "rgb(255,206,124)";
      g.globalAlpha = 0.85 * NV;
      fillSet([PL.win], cx, yb, s, s);
      g.globalAlpha = 1;
      for (let x = -135; x <= 135; x += 30) lamp(cx + x * s, yb - 11 * s, YR);
      lamp(cx, yb - 86 * s, YR);
    }
  };
  const parlR = (cx, yb, s) => {
    const q = g.createLinearGradient(0, yb, 0, yb + 62 * s);
    q.addColorStop(0, css(SKC, 0.34));
    q.addColorStop(1, css(SKC, 0));
    g.fillStyle = q;
    fillSet(PL.A, cx, yb + 1, s, -s * 0.5);
    if (NV > 0.02) {
      g.fillStyle = "rgb(255,196,110)";
      for (let j = 0; j < 8; j++) {
        g.globalAlpha = 0.3 * NV * (1 - j / 9);
        g.fillRect(
          cx - (140 - j * 6) * s + Math.sin(T * 1.2 + j * 2.3) * 4 * s,
          yb + (3 + j * 5.4) * s,
          (280 - j * 12) * s,
          2.4 * s,
        );
      }
      g.globalAlpha = 1;
    }
    g.fillStyle = css(RIPC, 0.3);
    for (let j = 0; j < 9; j++) {
      const y = yb + (3 + j * 6.2) * s * 0.8,
        wb = Math.sin(T * 1.4 + j * 1.9) * 5 * s;
      g.fillRect(cx - (150 - j * 9) * s + wb, y, (300 - j * 18) * s, Math.max(0.8, 1.1 * s));
    }
  };
  const wheel = (cx, yb, s) => {
    const R = 44,
      hx = cx,
      hy = yb - (R + 10) * s,
      rot = T * 0.03;
    g.strokeStyle = css(SKC);
    g.lineWidth = Math.max(1, 1.5 * s);
    g.beginPath();
    g.arc(hx, hy, R * s, 0, TAU2);
    g.moveTo(hx + R * 0.55 * s, hy);
    g.arc(hx, hy, R * 0.55 * s, 0, TAU2);
    for (let k = 0; k < 12; k++) {
      const a = rot + (k * Math.PI) / 6;
      g.moveTo(hx, hy);
      g.lineTo(hx + Math.cos(a) * R * s, hy + Math.sin(a) * R * s);
    }
    g.moveTo(hx - 30 * s, yb);
    g.lineTo(hx, hy);
    g.lineTo(hx + 30 * s, yb);
    g.moveTo(hx - 18 * s, yb - 16 * s);
    g.lineTo(hx + 18 * s, yb - 16 * s);
    g.stroke();
    g.fillStyle = css(SKC);
    g.beginPath();
    for (let k = 0; k < 12; k++) {
      const a = rot + (k * Math.PI) / 6,
        gx = hx + Math.cos(a) * R * s,
        gy = hy + Math.sin(a) * R * s;
      circ(gx, gy + 3.6 * s, 3.4 * s);
      if (NV > 0.02) lamp(gx, gy + 3.6 * s, YR);
    }
    g.fill();
  };
  const qy = (y0, cy, y1, t) => (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1;
  const bridge = (cxN, cxF, s) => {
    const dy = YR + 10 * s,
      base = dy + 14 * s,
      E = 150 * s,
      TW = 105 * s,
      N = SKC,
      Fc = mixC(N, HZ, 0.45),
      fx = cxF + 9 * s,
      fdy = dy - 3.2 * s,
      fs = s * 0.93,
      fT = 105 * fs,
      fE = 150 * fs;
    const cab = (cx, d, k, lw, sw) => {
      const tp = d - 50 * k,
        c = d + 32 * k,
        TT = 105 * k,
        E2 = 150 * k,
        sc = (tp + d - 5 * k) / 2 + 7 * k;
      g.lineWidth = lw;
      g.beginPath();
      g.moveTo(cx - TT, tp);
      g.quadraticCurveTo(cx, c, cx + TT, tp);
      for (const sg of [-1, 1]) {
        g.moveTo(cx + sg * TT, tp);
        g.quadraticCurveTo(cx + (sg * (TT + E2)) / 2, sc, cx + sg * E2, d - 5 * k);
      }
      g.stroke();
      g.lineWidth = sw;
      g.beginPath();
      for (let x = -96; x <= 96; x += 8)
        (g.moveTo(cx + x * k, qy(tp, c, tp, (x + 105) / 210)), g.lineTo(cx + x * k, d));
      for (const sg of [-1, 1])
        for (let x = 113; x < 148; x += 7.5)
          (g.moveTo(cx + sg * x * k, qy(tp, sc, d - 5 * k, (x - 105) / 45)),
            g.lineTo(cx + sg * x * k, d));
      g.stroke();
    };
    // hátsó (távolabbi) lánc- és toronysík: világosabb, kicsit följebb és eltolva
    g.strokeStyle = css(Fc, 0.9);
    g.fillStyle = css(Fc);
    cab(fx, fdy, fs, Math.max(0.9, 1.15 * s), Math.max(0.5, 0.6 * s));
    for (const sg of [-1, 1]) fillSet(BR.tw, fx + sg * fT, fdy, fs, fs);
    g.fillRect(fx - fE, fdy, 2 * fE, 2.6 * s);
    // pályatest: a két sík között világosabb útfelület
    g.fillStyle = css(mixC(N, HZ, 0.28));
    g.beginPath();
    g.moveTo(cxN - E, dy);
    g.lineTo(cxN + E, dy);
    g.lineTo(fx + fE, fdy + 2.6 * s);
    g.lineTo(fx - fE, fdy + 2.6 * s);
    g.closePath();
    g.fill();
    g.fillStyle = css(N);
    g.fillRect(cxN - E, dy, 2 * E, 3.8 * s);
    g.fillRect(cxN - E, dy - 1.1 * s, 2 * E, Math.max(0.7, 0.8 * s));
    // közeli sík
    g.strokeStyle = css(N);
    cab(cxN, dy, s, Math.max(1.1, 1.45 * s), Math.max(0.6, 0.7 * s));
    for (const sg of [-1, 1]) {
      const tx = cxN + sg * TW;
      g.fillStyle = css(N);
      fillSet(BR.tw, tx, dy, s, s);
      g.fillStyle = css(mixC(N, [255, 248, 236], 0.22 - 0.14 * NV));
      fillSet(BR.tl, tx, dy, s, s);
      g.fillStyle = css(mixC(N, [20, 20, 50], 0.25));
      fillSet(BR.td, tx, dy, s, s);
    }
    g.fillStyle = css(N);
    fillSet(BR.ab, cxN, dy, s, s);
    fillSet(BR.ln, cxN, dy, s, s);
    {
      const qw = mixC(mixC(N, [255, 246, 232], 0.28 - 0.18 * NV), HZ, 0.2),
        bk = mixC(N, HZ, 0.42);
      g.fillStyle = css(bk);
      fillSet(BR.sl, cxN, dy, s, s);
      g.fillStyle = css(mixC(mixC(TRC, N, 0.55), HZ, 0.3));
      fillSet(BR.tr, cxN, dy, s, s);
      g.fillStyle = css(mixC(mixC(N, [255, 246, 232], 0.34 - 0.2 * NV), HZ, 0.25));
      fillSet(BR.pf, cxN, dy, s, s);
      g.fillStyle = css(mixC(N, [20, 20, 50], 0.25), 0.8);
      fillSet(BR.pt, cxN, dy, s, s);
      g.fillStyle = css(qw);
      fillSet(BR.sR, cxN, dy, s, s);
      fillSet(BR.sL, cxN, dy, s, s);
      fillSet(BR.qc, cxN, dy, s, s);
    }
    {
      const q = g.createLinearGradient(0, base, 0, base + 22 * s);
      q.addColorStop(0, css(N, 0.26));
      q.addColorStop(1, css(N, 0));
      g.fillStyle = q;
      fillSet(BR.sR, cxN, base, s, -s * 0.6);
      fillSet(BR.sL, cxN, base, s, -s * 0.6);
    }
    // lábazati hab és a pillérek tükörképe
    g.fillStyle = css(RIPC, 0.45);
    for (const sg of [-1, 1]) {
      const tx = cxN + sg * TW;
      g.fillRect(tx - 14 * s, base + 1, 28 * s, Math.max(1, 1.1 * s));
    }
    g.fillStyle = css(N);
    for (const sg of [-1, 1]) {
      const tx = cxN + sg * TW;
      for (let j = 0; j < 7; j++) {
        const ww = (21 - j * 1.4) * s * (0.82 + 0.18 * Math.sin(T * 1.6 + j * 2 + sg));
        g.globalAlpha = 0.22 * (1 - j / 7);
        g.fillRect(
          tx - ww / 2 + Math.sin(T * 1.1 + j) * 1.5 * s,
          base + (2 + j * 3.2) * s,
          ww,
          2.3 * s,
        );
      }
    }
    g.globalAlpha = 0.12;
    g.fillRect(cxN - E, base + 6 * s, 2 * E, 1.6 * s);
    g.globalAlpha = 1;
    if (NV > 0.02) {
      for (let x = -E + 4 * s; x <= E; x += 14 * s) lamp(cxN + x, dy - 3 * s, dy + 6 * s);
      for (const sg of [-1, 1]) {
        lamp(cxN + sg * TW, dy - 7 * s, dy + 10 * s);
        lamp(cxN + sg * TW, dy - 52 * s, dy + 10 * s);
      }
    }
  };
  const mistFoot = (x0, x1, yb, h) => {
    const q = g.createLinearGradient(0, yb - h, 0, yb);
    q.addColorStop(0, css(HZ, 0));
    q.addColorStop(1, css(HZ, 0.38));
    g.fillStyle = q;
    g.fillRect(x0, yb - h, x1 - x0, h + 2);
  };
  const gellert = (x, yb, s) => {
    const c = mixC(SKC, HZ, 0.6);
    g.fillStyle = css(c);
    fillSet([BU.gel], x, yb + 4, s, s);
    g.fillStyle = css(mixC(c, [60, 60, 104], 0.1));
    fillSet([BU.gb], x, yb + 4, s, s);
    mistFoot(x - 215 * s, x + 330 * s, yb, 45 * s);
    if (NV > 0.02) {
      lamp(x + 6 * s, yb - 108 * s, YR);
      lamp(x + 22 * s, yb - 108 * s, YR);
    }
  };
  const castleHill = (x, yb, s) => {
    const c = mixC(SKC, HZ, 0.3),
      b = mixC(c, [255, 250, 242], 0.24 * (1 - NV * 0.9)),
      r = mixC(c, [44, 42, 80], 0.16);
    g.fillStyle = css(b);
    fillSet([BU.cb], x, yb + 4, s, s);
    g.fillStyle = css(mixC(b, [255, 255, 255], 0.3 * (1 - NV)));
    fillSet([BU.cw], x, yb + 4, s, s);
    g.fillStyle = css(r);
    fillSet([BU.cr2], x, yb + 4, s, s);
    g.fillStyle = css(mixC(b, [255, 214, 160], 0.3 * (1 - NV * 0.8)));
    fillSet([BU.pb], x, yb + 4, s, s);
    g.fillStyle = css(mixC(c, [72, 128, 112], 0.34));
    fillSet([BU.cg], x, yb + 4, s, s);
    g.fillStyle = css(mixC(c, [190, 104, 78], 0.32));
    fillSet([BU.mr], x, yb + 4, s, s);
    g.fillStyle = css(mixC(c, [44, 42, 80], 0.5), 0.42 * (1 - NV * 0.8));
    fillSet([BU.cn], x, yb + 4, s, s);
    if (NV > 0.02) {
      g.fillStyle = "rgb(255,206,124)";
      g.globalAlpha = 0.6 * NV;
      fillSet([BU.cn], x, yb + 4, s, s);
      g.globalAlpha = 1;
    }
    g.fillStyle = css(c);
    fillSet([BU.ch], x, yb + 4, s, s);
    mistFoot(x - 225 * s, x + 285 * s, yb, 34 * s);
    if (NV > 0.02) {
      for (const [lx2, ly2] of [
        [40, -72],
        [62, -72],
        [120, -72],
        [150, -72],
        [-70, -72],
        [-58, -72],
        [-128, -74],
        [-110, -74],
        [-26, -100],
      ])
        lamp(x + lx2 * s, yb + ly2 * s, YR);
    }
  };
  const hillR = (set, x, yb, s, h, a) => {
    const q = g.createLinearGradient(0, yb, 0, yb + h);
    q.addColorStop(0, css(SKC, a));
    q.addColorStop(1, css(SKC, 0));
    g.fillStyle = q;
    fillSet(set, x, yb + 1, s, -s * 0.4);
  };
  const pestRow = (yb, sc, x0, x1, ox, W2) => {
    const cw = 11 * sc,
      i0 = Math.max(Math.ceil(x0 / cw), Math.floor((ox - 30) / cw)),
      i1 = Math.min(Math.floor(x1 / cw), Math.ceil((ox + W2 + 30) / cw));
    g.fillStyle = css(mixC(SKC, HZ, 0.3));
    g.beginPath();
    for (let i = i0; i <= i1; i++) {
      const wx = i * cw,
        h1 = Math.sin(i * 127.1) * 43758.5453,
        r = h1 - Math.floor(h1),
        ed = Math.min(1, (wx - x0) / (90 * sc), (x1 - wx) / (90 * sc)),
        h = (7 + r * 17) * sc * (0.35 + 0.65 * ed),
        x = wx - ox;
      g.rect(x, yb - h, cw + 0.6, h + 2);
      if (r > 0.55) {
        g.moveTo(x - 0.5, yb - h);
        g.lineTo(x + cw * 0.5, yb - h - (3 + r * 4) * sc);
        g.lineTo(x + cw + 1, yb - h);
        g.closePath();
      }
    }
    g.fill();
  };
  const quay = (yb, sc, xa, xb, ox, W2) => {
    const a = Math.max(-8, xa - ox),
      b = Math.min(W2 + 8, xb - ox);
    if (b <= a) return;
    const qh = 3.6 * sc,
      dk2 = mixC(SKC, [30, 30, 64], 0.2);
    g.fillStyle = css(mixC(SKC, [255, 246, 232], 0.28 - 0.18 * NV));
    g.fillRect(a, yb - qh, b - a, qh + 1.2);
    g.fillStyle = css(dk2, 0.8);
    g.fillRect(a, yb - 0.4, b - a, 1.6);
    const sp = 44 * sc;
    g.fillStyle = css(dk2);
    g.beginPath();
    for (let k = Math.ceil(Math.max(xa, ox - 10) / sp); k * sp <= Math.min(xb, ox + W2 + 10); k++) {
      const x = k * sp - ox;
      g.rect(x - 0.5 * sc, yb - qh - 6 * sc, Math.max(0.8, sc), 6 * sc);
      circ(x, yb - qh - 7 * sc, 1.5 * sc);
      if (NV > 0.02) lamp(x, yb - qh - 7 * sc, YR);
    }
    g.fill();
  };
  const castle = (x, y, s) => {
    const body = tn(mixC([236, 230, 224], SKC, 0.25));
    g.fillStyle = css(body);
    g.beginPath();
    g.rect(x - 40 * s, y - 9 * s, 80 * s, 10 * s);
    for (const [dx, h] of [
      [-36, 17],
      [-18, 14],
      [0, 24],
      [18, 14],
      [36, 17],
    ]) {
      g.moveTo(x + (dx - 5) * s, y - 8 * s);
      g.lineTo(x + dx * s, y - (8 + h) * s);
      g.lineTo(x + (dx + 5) * s, y - 8 * s);
      g.closePath();
    }
    g.rect(x + 58 * s, y - 40 * s, 10 * s, 41 * s);
    g.moveTo(x + 56 * s, y - 40 * s);
    g.lineTo(x + 63 * s, y - 70 * s);
    g.lineTo(x + 70 * s, y - 40 * s);
    g.closePath();
    g.rect(x + 46 * s, y - 20 * s, 12 * s, 21 * s);
    g.moveTo(x + 44 * s, y - 20 * s);
    g.lineTo(x + 52 * s, y - 33 * s);
    g.lineTo(x + 60 * s, y - 20 * s);
    g.closePath();
    g.fill();
  };
  const house = (x, yb, w, h, rh2, ci, s, gab) => {
    const wc = [
      [238, 208, 160],
      [232, 176, 164],
      [236, 226, 196],
      [176, 202, 182],
      [224, 192, 172],
    ][ci];
    g.fillStyle = kc(wc);
    g.fillRect(x, yb - h * s, w * s, h * s);
    g.fillStyle = kc([188, 108, 94]);
    g.beginPath();
    if (gab) {
      g.moveTo(x - 2 * s, yb - h * s);
      g.lineTo(x + w * s * 0.2, yb - (h + rh2 * 0.7) * s);
      g.quadraticCurveTo(
        x + w * s * 0.5,
        yb - (h + rh2 * 1.5) * s,
        x + w * s * 0.8,
        yb - (h + rh2 * 0.7) * s,
      );
      g.lineTo(x + w * s + 2 * s, yb - h * s);
    } else {
      g.moveTo(x - 2 * s, yb - h * s);
      g.lineTo(x + (w * s) / 2, yb - (h + rh2) * s);
      g.lineTo(x + w * s + 2 * s, yb - h * s);
    }
    g.closePath();
    g.fill();
    const wcol = css(mixC(tn([84, 92, 120]), [255, 206, 118], NV));
    g.fillStyle = wcol;
    for (const fx of [0.2, 0.62]) {
      g.fillRect(x + w * s * fx, yb - (h - 5) * s, 4.2 * s, 6 * s);
      if (NV > 0.02) lamp(x + w * s * fx + 2.1 * s, yb - (h - 8) * s, YR);
    }
  };
  const church = (x, yb, s) => {
    g.fillStyle = kc([236, 226, 200]);
    g.fillRect(x - 15 * s, yb - 30 * s, 30 * s, 30 * s);
    g.fillRect(x - 6 * s, yb - 58 * s, 12 * s, 58 * s);
    g.fillStyle = kc([128, 156, 146]);
    g.beginPath();
    g.moveTo(x - 7 * s, yb - 58 * s);
    g.bezierCurveTo(x - 11 * s, yb - 64 * s, x - 3 * s, yb - 66 * s, x - 1.6 * s, yb - 78 * s);
    g.lineTo(x + 1.6 * s, yb - 78 * s);
    g.bezierCurveTo(x + 3 * s, yb - 66 * s, x + 11 * s, yb - 64 * s, x + 7 * s, yb - 58 * s);
    g.closePath();
    g.fill();
    g.fillStyle = kc([160, 130, 90]);
    g.fillRect(x - 0.7 * s, yb - 90 * s, 1.4 * s, 12 * s);
    g.fillRect(x - 3 * s, yb - 86 * s, 6 * s, 1.3 * s);
    g.fillStyle = css(mixC(tn([84, 92, 120]), [255, 206, 118], NV));
    g.fillRect(x - 2 * s, yb - 50 * s, 4 * s, 7 * s);
    if (NV > 0.02) lamp(x, yb - 47 * s, YR);
  };
  const village = (x0, yb, s) => {
    for (const [dx, h] of [
      [40, 17],
      [118, 20],
      [170, 14],
    ])
      tree(x0 + dx * s, yb, h * s + 8, 8 * s + 3, false);
    church(x0 + 98 * s, yb, s);
    [
      [0, 30, 22, 14, 0, 0],
      [34, 26, 28, 12, 1, 1],
      [64, 32, 22, 16, 2, 0],
      [118, 28, 25, 13, 3, 1],
      [150, 34, 21, 15, 4, 0],
      [186, 28, 26, 12, 0, 1],
    ].forEach(([dx, w, h, r2, ci, gb]) => house(x0 + dx * s, yb, w, h, r2, ci, s, gb));
  };
  // a helyszín: a Csillagfény Bár tóparti, fehér fa szertartás-pergolája (vékony fehér vonalak, függönyök, székek, lombos fák, fűzfa)
  const pergola = (cx, yb, s) => {
    const NW = NV,
      wt = mixC(tn([252, 250, 245]), [226, 228, 250], NW * 0.72),
      wsh = mixC(tn([214, 214, 214]), [120, 126, 176], NW * 0.5),
      P = (x) => cx + x * s,
      Yv = (y) => yb + y * s;
    const lf = css(mixC(tn([150, 188, 120]), SKC, 0.2));
    g.fillStyle = lf;
    g.beginPath();
    g.ellipse(cx, yb, 330 * s, 6 * s, 0, 0, TAU2);
    g.fill();
    // lombos fák és fűzfa
    const big = (x, h, r) => tree(P(x), yb + 2 * s, h * s, r * s, false);
    big(-318, 128, 44);
    big(-262, 92, 30);
    big(318, 138, 46);
    big(268, 96, 32);
    {
      const wx = P(-352),
        wy = Yv(-104),
        wc = css(mixC(TRC, SKC, 0.06));
      g.fillStyle = wc;
      g.beginPath();
      circ(wx, wy, 34 * s);
      circ(wx - 20 * s, wy + 14 * s, 26 * s);
      circ(wx + 22 * s, wy + 12 * s, 26 * s);
      g.fill();
      g.strokeStyle = css(mixC(TRC, [140, 176, 120], 0.25 * (1 - NW)), 0.9);
      g.lineWidth = Math.max(0.8, 1.1 * s);
      g.lineCap = "round";
      g.beginPath();
      for (let k = -5; k <= 5; k++) {
        const x0 = wx + k * 7 * s,
          sw = Math.sin(T * 0.7 + k) * 1.6 * s;
        g.moveTo(x0, wy + 22 * s - Math.abs(k) * 0.8 * s);
        g.quadraticCurveTo(x0 + sw, wy + 52 * s, x0 + sw * 1.6, yb - 6 * s - (k & 1) * 10 * s);
      }
      g.stroke();
    }
    // tető alatti árnyék + a mögötte lévő táj átüt
    g.fillStyle = css(wsh, 0.16);
    g.fillRect(P(-246), Yv(-58), 492 * s, 56 * s);
    g.fillStyle = css(wsh, 0.1);
    g.fillRect(P(-62), Yv(-92), 124 * s, 34 * s);
    // székek: két blokk, középen folyosó
    g.fillStyle = css(wt, 0.96);
    g.strokeStyle = css(wsh, 0.5);
    g.lineWidth = Math.max(0.5, 0.6 * s);
    for (const [ry, cs, n] of [
      [-9, 0.72, 15],
      [-4, 0.86, 16],
      [2, 1, 17],
    ])
      for (const sg of [-1, 1])
        for (let k = 0; k < n; k++) {
          const x = sg * (20 + k * 13.2 * cs),
            cw = 5 * s * cs;
          g.fillRect(P(x) - cw / 2, Yv(ry) - 6.4 * s * cs, cw, 1.1 * s * cs);
          g.fillRect(P(x) - cw / 2, Yv(ry) - 6.4 * s * cs, 0.9 * s * cs, 6.4 * s * cs);
          g.fillRect(P(x) - cw / 2, Yv(ry) - 2.6 * s * cs, cw, 1 * s * cs);
        }
    // oszlopok
    g.fillStyle = css(wt);
    const post = (x, h, w = 3) => g.fillRect(P(x) - (w * s) / 2, Yv(-h), w * s, h * s);
    for (const sg of [-1, 1]) {
      for (const x of [246, 168, 62]) post(sg * x, 58, x === 62 ? 3.4 : 3);
      post(sg * 50, 92, 3.2);
    }
    // tartók / rácsos szarufák
    g.fillStyle = css(wt);
    for (const sg of [-1, 1]) {
      g.fillRect(sg > 0 ? P(62) : P(-250), Yv(-60), 188 * s, 2.6 * s);
      g.fillRect(sg > 0 ? P(62) : P(-250), Yv(-63.4), 188 * s, 1.1 * s);
      for (let x = 70; x < 250; x += 11)
        g.fillRect(P(sg * x) - 0.6 * s, Yv(-66.4), 1.2 * s, 3.4 * s);
    }
    g.fillRect(P(-66), Yv(-93.5), 132 * s, 2.4 * s);
    g.fillRect(P(-66), Yv(-97), 132 * s, 1 * s);
    g.strokeStyle = css(wt);
    g.lineWidth = Math.max(0.8, 1.7 * s);
    g.lineCap = "butt";
    g.beginPath();
    g.moveTo(P(-70), Yv(-94));
    g.lineTo(P(0), Yv(-116));
    g.lineTo(P(70), Yv(-94));
    g.stroke();
    g.lineWidth = Math.max(0.5, 0.9 * s);
    g.beginPath();
    for (let x = -56; x <= 56; x += 14) {
      g.moveTo(P(x), Yv(-95));
      g.lineTo(P(x), Yv(-112 + Math.abs(x) * 0.31));
    }
    g.moveTo(P(-34), Yv(-105));
    g.lineTo(P(34), Yv(-105));
    g.stroke();
    g.lineWidth = Math.max(0.6, 1.2 * s);
    g.beginPath();
    for (const sg of [-1, 1]) {
      g.moveTo(P(sg * 168), Yv(-60));
      g.lineTo(P(sg * 200), Yv(-78) + 0);
      g.moveTo(P(sg * 50), Yv(-84));
      g.lineTo(P(sg * 78), Yv(-64));
    }
    g.stroke();
    // összefogott függönyök
    const cur = (x, h) => {
      g.fillStyle = css(mixC(wt, [255, 255, 255], 0.2 * (1 - NW)), 0.88);
      g.beginPath();
      g.moveTo(P(x - 7), Yv(-60));
      g.lineTo(P(x + 7), Yv(-60));
      g.quadraticCurveTo(P(x + 4), Yv(-42), P(x + 1.5), Yv(-32));
      g.quadraticCurveTo(P(x + 11), Yv(-20), P(x + 9), Yv(-60 + h));
      g.lineTo(P(x - 9), Yv(-60 + h));
      g.quadraticCurveTo(P(x - 11), Yv(-20), P(x - 1.5), Yv(-32));
      g.quadraticCurveTo(P(x - 4), Yv(-42), P(x - 7), Yv(-60));
      g.closePath();
      g.fill();
    };
    for (const sg of [-1, 1]) {
      cur(sg * 242, 56);
      cur(sg * 64, 56);
    }
    // meleg fények a gerendák mentén + csillagfény a tető alatt és fölötte
    if (NW > 0.02) {
      for (let x = -246; x <= 246; x += 12) {
        if (Math.abs(x) < 64) continue;
        lamp(P(x), Yv(-57.5 + Math.sin(x * 0.5) * 0.6), YR + 2);
      }
      for (let x = -66; x <= 66; x += 11) lamp(P(x), Yv(-91), YR + 2);
      for (let x = -60; x <= 60; x += 15)
        lamp(P(x), Yv(-95 - (60 - Math.abs(x)) * 0.36 + 14), YR + 2);
      g.fillStyle = "rgb(255,236,176)";
      for (let k = 0; k < 46; k++) {
        const hx = Math.sin(k * 12.9898) * 43758.5453,
          hy = Math.sin(k * 78.233) * 24634.6345,
          rx = hx - Math.floor(hx),
          ry = hy - Math.floor(hy),
          x = (rx - 0.5) * 500,
          y = -118 + ry * 70,
          a = NW * (0.35 + 0.65 * Math.pow(Math.sin(T * (1 + rx * 1.6) + k * 2.3), 2));
        if (y > -64 && Math.abs(x) > 64 && y > -62) continue;
        g.globalAlpha = a;
        g.beginPath();
        g.arc(P(x), Yv(y), (0.7 + ry * 0.8) * Math.max(0.8, s), 0, TAU2);
        g.fill();
      }
      g.globalAlpha = 1;
      glow(cx, Yv(-62), 300 * s, [255, 206, 130], 0.17 * NW, 1, 0.42);
    }
  };
  const SC = [
    [56, 104, 172],
    [246, 248, 250],
  ];
  const kiosk = (x0, yb, s) => {
    const tk0 = TKV,
      kk = (c, a = 1) => {
        const l = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11;
        return kc([c[0] + (l - c[0]) * 0.3, c[1] + (l - c[1]) * 0.3, c[2] + (l - c[2]) * 0.3], a);
      },
      dz = (c) => {
        const l = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11;
        return [c[0] + (l - c[0]) * 0.3, c[1] + (l - c[1]) * 0.3, c[2] + (l - c[2]) * 0.3];
      };
    TKV = Math.min(TKV, 0.38) * 0.4 + TKV * 0.6;
    const B = (x, y, w, h, c) => {
        g.fillStyle = kk(c);
        g.fillRect(x0 + x * s, yb + y * s, w * s, h * s);
      },
      BL = dz(SC[0]),
      WH = SC[1],
      DK = [44, 46, 58];
    for (const [tx, h, r, pop] of [
      [-22, 48, 18, 0],
      [10, 62, 10, 1],
      [58, 54, 20, 0],
      [96, 66, 11, 1],
      [136, 50, 18, 0],
      [170, 60, 10, 1],
    ])
      tree(x0 + tx * s, yb - 8 * s, h * s, r * s, pop);
    g.fillStyle = kk([236, 222, 190]);
    g.beginPath();
    g.ellipse(x0 + 78 * s, yb - 1, 100 * s, 5 * s, 0, 0, TAU2);
    g.fill();
    B(-4, -10, 158, 3.2, BL);
    B(-4, -6.8, 158, 6.8, [34, 54, 92]);
    for (let k = 0; k < 4; k++)
      B(-2 + k * 1.5, -6.4 + k * 1.8, 154 - k * 3, 1.3, k % 2 ? [88, 138, 202] : [72, 124, 192]);
    for (let i = 0; i < 14; i++) B(i * 4, -34, 4, 24, i % 2 ? WH : BL);
    B(-2, -36.5, 60, 3, [228, 232, 236]);
    B(14, -29, 22, 12, DK);
    B(16, -17.5, 22, 2, [40, 84, 150]);
    g.fillStyle = kk([150, 160, 180]);
    g.beginPath();
    g.moveTo(x0 + 14 * s, yb - 29 * s);
    g.lineTo(x0 + 38 * s, yb - 29 * s);
    g.lineTo(x0 + 35 * s, yb - 35 * s);
    g.lineTo(x0 + 17 * s, yb - 35 * s);
    g.closePath();
    g.fill();
    B(2, -22, 10, 9, DK);
    for (let i = 0; i < 23; i++) B(58 + i * 4, -44, 4, 34, i % 2 ? WH : BL);
    B(56, -47.5, 98, 3.4, [228, 232, 236]);
    B(82, -39, 66, 17, [92, 66, 48]);
    B(80, -22, 70, 3, [40, 84, 150]);
    B(80, -41, 2.2, 22, BL);
    B(147, -41, 2.2, 22, BL);
    B(60, -38, 18, 12, DK);
    B(92, -35, 5, 8, [200, 176, 130]);
    B(104, -35, 4, 9, [180, 150, 110]);
    B(116, -34, 6, 7, [210, 190, 150]);
    B(130, -35, 4, 8, [190, 160, 120]);
    if (NV > 0.05) {
      g.globalAlpha = NV * 0.5;
      B(82, -39, 66, 17, [255, 196, 110]);
      g.globalAlpha = 1;
    }
    B(90, -52.5, 62, 1.2, BL);
    B(90, -52.5, 1.2, 5, BL);
    B(150, -52.5, 1.2, 5, BL);
    const sign = (cx, cy, rx, ry, fs) => {
      g.fillStyle = css(mixC(tn([252, 252, 255]), [188, 176, 152], NV * 0.92));
      g.strokeStyle = css(mixC(tn(dz([48, 92, 160])), [30, 62, 112], NV));
      if (NV > 0.05) glow(x0 + cx * s, yb + cy * s, rx * s * 1.25, [255, 190, 110], 0.045 * NV);
      g.lineWidth = Math.max(0.8, 0.9 * s);
      g.beginPath();
      g.ellipse(x0 + cx * s, yb + cy * s, rx * s, ry * s, 0, 0, TAU2);
      g.fill();
      g.stroke();
      g.fillStyle = css(mixC(tn(dz([44, 96, 168])), [26, 48, 96], NV));
      g.strokeStyle = g.fillStyle;
      g.lineWidth = Math.max(0.4, fs * s * 0.045);
      g.font = `${Math.max(6, fs * s)}px "Pinyon Script",cursive`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.strokeText("Kacsakő", x0 + (cx - rx * 0.06) * s, yb + (cy - ry * 0.12) * s);
      g.fillText("Kacsakő", x0 + (cx - rx * 0.06) * s, yb + (cy - ry * 0.12) * s);
      g.strokeStyle = kk([48, 92, 160]);
      g.lineWidth = Math.max(0.6, 0.7 * s);
      g.beginPath();
      g.ellipse(
        x0 + (cx + rx * 0.56) * s,
        yb + (cy + ry * 0.42) * s,
        rx * 0.17 * s,
        ry * 0.13 * s,
        0,
        0,
        TAU2,
      );
      g.ellipse(
        x0 + (cx + rx * 0.56) * s,
        yb + (cy + ry * 0.42) * s,
        rx * 0.3 * s,
        ry * 0.22 * s,
        0,
        0.2,
        4.6,
      );
      g.stroke();
    };
    B(27, -39, 1.6, 4, BL);
    B(41, -39, 1.6, 4, BL);
    sign(34, -44, 17, 6.5, 9);
    B(110, -53, 1.6, 4, BL);
    B(134, -53, 1.6, 4, BL);
    sign(122, -60, 28, 10.5, 15);
    if (NV > 0.02) {
      for (let x = 0; x <= 152; x += 8) {
        lamp(x0 + x * s, yb + (x < 58 ? -35.5 : -46.5) * s + Math.sin(x * 0.8) * 1.2 * s, YR);
      }
    }
    TKV = tk0;
  };
  // nagykovácsi cserkészpark: erdei tisztás fákkal és égősorokkal, zászlórúd, függőágy, egy sátor, tábortűz ülőrönkökkel fahasábokkal, füst és szikrák — saját tisztáson
  const park = (pc, s) => {
    const Y = () => YR - 1,
      wob = Math.sin(T * 2.2),
      y0 = Y() + 2 * s,
      N = W < 700,
      body = (c) => mixC(c, SKC, TKV * 0.4),
      edge = css(mixC([116, 90, 62], SKC, TKV * 0.4), 0.95);
    g.fillStyle = css(tn([198, 208, 152]), 0.5);
    g.beginPath();
    g.ellipse(pc + (N ? 14 : -20) * s, y0 + 0.6 * s, (N ? 112 : 232) * s, 4.4 * s, 0, 0, TAU2);
    g.fill();
    // erdei tisztás: öreg lombos fák és fenyők, közöttük égősorok, függőágy — az itt tartott erdei fesztiválok hangulata
    const pine = (x, h, w) => {
      g.fillStyle = css(mixC(TRC, SKC, 0.3));
      g.fillRect(x - 0.9 * s, y0 - h * 0.2 * s, 1.8 * s, h * 0.2 * s);
      g.fillStyle = css(mixC(TRC, SKC, 0.14));
      g.beginPath();
      for (const [a0, a1, ww] of [
        [0.12, 0.62, 1],
        [0.38, 0.84, 0.74],
        [0.62, 1, 0.5],
      ]) {
        g.moveTo(x - w * ww * s, y0 - h * a0 * s);
        g.lineTo(x, y0 - h * a1 * s);
        g.lineTo(x + w * ww * s, y0 - h * a0 * s);
        g.closePath();
      }
      g.fill();
    };
    const swag = (xa, ya, xb, yb2, sag, n) => {
      const cy = (ya + yb2) / 2 + sag * 2;
      g.strokeStyle = css(tn([120, 100, 84]), 0.7);
      g.lineWidth = Math.max(0.5, 0.5 * s);
      g.beginPath();
      g.moveTo(xa, ya);
      g.quadraticCurveTo((xa + xb) / 2, cy, xb, yb2);
      g.stroke();
      g.fillStyle = css(mixC(tn([255, 222, 150]), [255, 214, 130], NV));
      g.beginPath();
      for (let i = 1; i < n; i++) {
        const t = i / n,
          x = xa + (xb - xa) * t,
          y = qy(ya, cy, yb2, t) + 1.2 * s;
        circ(x, y, Math.max(0.9, 1.15 * s));
        if (NV > 0.02) lamp(x, y, YR);
      }
      g.fill();
    };
    const TA = pc + (N ? -38 : -146) * s,
      TD = pc + (N ? 24 : -20) * s,
      TE = pc + (N ? 72 : 64) * s,
      hA = (N ? 42 : 54) * s,
      hD = (N ? 38 : 50) * s;
    if (!N) {
      pine(pc - 206 * s, 44, 9);
      tree(pc - 186 * s, y0, 44 * s, 13 * s);
      pine(pc - 166 * s, 60, 11);
      pine(pc - 100 * s, 46, 9);
    }
    pine(pc + (N ? -20 : -122) * s, N ? 46 : 54, N ? 8 : 10);
    tree(TA, y0, hA, (N ? 12 : 16) * s);
    if (!N) {
      const hx0 = pc - 186 * s,
        hx1 = TA,
        hy = y0 - 13 * s;
      g.fillStyle = css(tn([201, 132, 116]));
      g.beginPath();
      g.moveTo(hx0, hy);
      g.quadraticCurveTo((hx0 + hx1) / 2, hy + 15 * s, hx1, hy);
      g.quadraticCurveTo((hx0 + hx1) / 2, hy + 5 * s, hx0, hy);
      g.fill();
    }
    // zászlórúd lengedező, feliratos zászlóval (fecskefarkú, a rúdtól távolodva egyre jobban hullámzik)
    {
      const fx0 = pc - 64 * s,
        ft = y0 - 97 * s,
        fw = 92 * s,
        fh = 25 * s,
        wv = (u) =>
          Math.sin(T * 2.4 - u * 5.2) * 2.6 * s * u + Math.sin(T * 1.3 - u * 2.1) * 1.2 * s * u,
        NS = 22;
      g.fillStyle = css(tn([150, 150, 160]));
      g.fillRect(fx0 - 0.9 * s, ft - 3 * s, 1.8 * s, y0 - ft + 3 * s);
      g.beginPath();
      circ(fx0, ft - 4 * s, 2 * s);
      g.fill();
      g.fillStyle = css(tn([201, 132, 116]));
      g.beginPath();
      g.moveTo(fx0 + 0.9 * s, ft);
      for (let k = 1; k <= NS; k++) {
        const u = k / NS;
        g.lineTo(fx0 + 0.9 * s + fw * u, ft + wv(u));
      }
      g.lineTo(fx0 + 0.9 * s + fw * 0.9, ft + fh * 0.5 + wv(0.9));
      for (let k = NS; k >= 0; k--) {
        const u = k / NS;
        g.lineTo(fx0 + 0.9 * s + fw * u, ft + fh + wv(u));
      }
      g.closePath();
      g.fill();
      g.fillStyle = css(tn([156, 98, 86]), 0.28);
      for (const u0 of [0.3, 0.62]) {
        g.beginPath();
        g.moveTo(fx0 + fw * u0, ft + wv(u0));
        g.lineTo(fx0 + fw * (u0 + 0.1), ft + wv(u0 + 0.1));
        g.lineTo(fx0 + fw * (u0 + 0.1), ft + fh + wv(u0 + 0.1));
        g.lineTo(fx0 + fw * u0, ft + fh + wv(u0));
        g.closePath();
        g.fill();
      }
      const fpx = Math.max(6.4, 7.4 * s);
      g.font = `500 ${fpx}px "Jost",sans-serif`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillStyle = css(mixC([255, 244, 224], SKC, TKV * 0.35));
      for (const [txt, ry] of [
        ["NAGYKOVÁCSI", 0.31],
        ["CSERKÉSZPARK", 0.71],
      ]) {
        const sp = fpx * 0.13,
          ws = [...txt].map((c) => g.measureText(c).width + sp),
          tw = ws.reduce((a, b) => a + b, 0);
        let x = fx0 + fw * 0.455 - tw / 2;
        for (let k = 0; k < txt.length; k++) {
          const cx = x + ws[k] / 2,
            u = (cx - fx0) / fw;
          g.fillText(txt[k], cx, ft + fh * ry + wv(u));
          x += ws[k];
        }
      }
    }
    // sátrak: A-alakú, krémes-khaki vászon, sötét ajtónyílással, gerinc- és kötélvonalakkal
    const tent = (x, w, h, c) => {
      const yb = y0 + (h > 29 ? 1.4 * s : 0);
      g.fillStyle = css(body(c));
      g.beginPath();
      g.moveTo(x - w / 2, yb);
      g.lineTo(x, yb - h);
      g.lineTo(x + w / 2, yb);
      g.closePath();
      g.fill();
      g.fillStyle = css(tn([120, 98, 70]), 0.2);
      g.beginPath();
      g.moveTo(x, yb - h);
      g.lineTo(x + w / 2, yb);
      g.lineTo(x + w * 0.05, yb);
      g.closePath();
      g.fill();
      g.fillStyle = css(mixC([78, 62, 52], SKC, TKV * 0.25));
      g.beginPath();
      g.moveTo(x - w * 0.14, yb);
      g.lineTo(x, yb - h * 0.56);
      g.lineTo(x + w * 0.14, yb);
      g.closePath();
      g.fill();
      if (NV > 0.05) {
        g.fillStyle = `rgba(255,190,104,${(0.62 * NV).toFixed(3)})`;
        g.fill();
      }
      g.strokeStyle = edge;
      g.lineWidth = Math.max(0.8, 0.8 * s);
      g.beginPath();
      g.moveTo(x - w / 2, yb);
      g.lineTo(x, yb - h);
      g.lineTo(x + w / 2, yb);
      g.stroke();
      g.lineWidth = Math.max(0.5, 0.5 * s);
      g.beginPath();
      g.moveTo(x, yb - h);
      g.lineTo(x - w * 0.82, yb + 0.3 * s);
      g.moveTo(x, yb - h);
      g.lineTo(x + w * 0.82, yb + 0.3 * s);
      g.stroke();
      g.fillStyle = edge;
      g.fillRect(x - 0.6 * s, yb - h - 3 * s, 1.2 * s, 3.4 * s);
    };
    tree(TD, y0, hD, (N ? 11 : 15) * s);
    tree(TE, y0, hD * 0.9, (N ? 10 : 14) * s);
    tent(pc + (N ? 48 : 22) * s, (N ? 28 : 36) * s, (N ? 21 : 27) * s, [246, 234, 202]);
    swag(TA, y0 - hA * 0.82, TD, y0 - hD * 0.8, (N ? 6 : 10) * s, N ? 9 : 16);
    swag(TD, y0 - hD * 0.8, TE, y0 - hD * 0.72, 8.5 * s, 10);
    // tábortűz: keresztbe tett farönkök, kőkör, lobogó láng, vékony füst, szikrák
    const fx = pc + 92 * s,
      fy = y0 + 1 * s;
    g.fillStyle = css(tn([132, 96, 70]));
    for (const lx2 of [-21, 17]) {
      g.beginPath();
      g.roundRect(fx + lx2 * s, fy - 3.4 * s, 9 * s, 3.6 * s, 1.6 * s);
      g.fill();
    }
    glow(fx, fy - 9 * s, 52 * s, [255, 170, 70], 0.22 + 0.55 * NV);
    g.fillStyle = css(tn([128, 120, 124]));
    g.beginPath();
    for (let k = 0; k < 9; k++)
      circ(fx + Math.cos(k * 0.7) * 9.5 * s, fy + 0.2 * s + Math.sin(k * 0.7) * 1.4 * s, 1.6 * s);
    g.fill();
    g.strokeStyle = css(tn([92, 64, 44]));
    g.lineWidth = 2.6 * s;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(fx - 9 * s, fy + 0.4 * s);
    g.lineTo(fx + 7 * s, fy - 2.6 * s);
    g.moveTo(fx - 7 * s, fy - 2.6 * s);
    g.lineTo(fx + 9 * s, fy + 0.4 * s);
    g.stroke();
    const fl = Math.sin(T * 13) * 1.5 + Math.sin(T * 8.3) * 1.2,
      flame = (w, h, col, lean) => {
        g.fillStyle = col;
        g.beginPath();
        g.moveTo(fx - w * s, fy - s);
        g.quadraticCurveTo(
          fx - w * 1.1 * s,
          fy - h * 0.5 * s,
          fx + (lean + fl * 0.6) * s,
          fy - (h + fl) * s,
        );
        g.quadraticCurveTo(fx + w * 1.1 * s, fy - h * 0.5 * s, fx + w * s, fy - s);
        g.closePath();
        g.fill();
      };
    flame(6.5, 27, "rgba(255,150,56,.96)", 1.4);
    flame(4.4, 19, "rgba(255,200,92,.97)", -0.8);
    flame(2.2, 11, "rgba(255,240,176,.98)", 0.4);
    g.lineWidth = Math.max(1.2, 2 * s);
    for (let k = 0; k < 9; k++) {
      g.strokeStyle = css([204, 200, 210], 0.34 * (1 - k / 9));
      g.beginPath();
      g.moveTo(
        fx + 2 * s + Math.sin(T * 0.8 + (k - 1) * 0.7) * (k - 1) * 1.7 * s + (k - 1) * 1.2 * s,
        fy - (30 + (k - 1) * 6.5) * s,
      );
      g.lineTo(
        fx + 2 * s + Math.sin(T * 0.8 + k * 0.7) * k * 1.7 * s + k * 1.2 * s,
        fy - (30 + k * 6.5) * s,
      );
      g.stroke();
    }
    g.fillStyle = "rgb(255,200,104)";
    for (let k = 0; k < 6; k++) {
      const ph = REDUCED ? 0.3 + k * 0.1 : (T * 0.55 + k * 0.37) % 1;
      g.globalAlpha = (1 - ph) * (0.35 + 0.65 * NV);
      g.beginPath();
      g.arc(
        fx + Math.sin(k * 7 + ph * 5) * 11 * s * ph,
        fy - 20 * s - ph * 46 * s,
        1.2 * s + 0.3,
        0,
        TAU2,
      );
      g.fill();
    }
    g.globalAlpha = 1;
  };
  // kirándulóhajó: fehér, lassan siklik a folyón, halk hullámnyommal, alkonyatkor meleg ablakfényekkel
  const boat = (x, yb, L, a) => {
    if (a < 0.02) return;
    const s = L / 100,
      bob = REDUCED ? 0 : Math.sin(T * 1.3) * 0.5 * s,
      wc = tn([250, 250, 246]),
      bl = tn([104, 146, 196]);
    g.save();
    g.translate(x, yb + bob);
    g.globalAlpha = a;
    g.fillStyle = css(tn([110, 130, 168]), 0.14);
    g.beginPath();
    g.ellipse(0, 3.4 * s, 50 * s, 2.3 * s, 0, 0, TAU2);
    g.fill();
    g.strokeStyle = css(RIPC, 0.5);
    g.lineWidth = Math.max(0.8, 0.9 * s);
    g.lineCap = "round";
    g.beginPath();
    [
      [1.2, 30],
      [2.4, 52],
      [3.6, 70],
    ].forEach(([dy, l]) => {
      g.moveTo(-47 * s, dy * s);
      g.lineTo(-(47 + l) * s, (dy + 0.1) * s);
    });
    g.moveTo(50 * s, 1.6 * s);
    g.lineTo(60 * s, 2.2 * s);
    g.stroke();
    g.fillStyle = css(wc);
    g.beginPath();
    g.moveTo(-50 * s, -5 * s);
    g.lineTo(54 * s, -6.5 * s);
    g.lineTo(45 * s, 2 * s);
    g.lineTo(-45 * s, 2 * s);
    g.closePath();
    g.fill();
    g.fillStyle = css(bl);
    g.beginPath();
    g.moveTo(-48 * s, -1.4 * s);
    g.lineTo(51 * s, -2.8 * s);
    g.lineTo(48 * s, -0.6 * s);
    g.lineTo(-46 * s, 0.6 * s);
    g.closePath();
    g.fill();
    g.fillStyle = css(wc);
    g.fillRect(-35 * s, -16 * s, 64 * s, 11 * s);
    g.fillRect(-23 * s, -23 * s, 38 * s, 7.2 * s);
    g.fillStyle = css(tn([196, 206, 220]));
    g.fillRect(-38 * s, -17.6 * s, 70 * s, 1.8 * s);
    g.fillRect(-26 * s, -24.6 * s, 44 * s, 1.8 * s);
    g.fillStyle = css(bl);
    g.fillRect(2 * s, -32 * s, 6 * s, 8 * s);
    g.fillStyle = css(wc);
    g.fillRect(2 * s, -29 * s, 6 * s, 1.6 * s);
    const wcl = css(mixC(tn([84, 98, 130]), [255, 208, 120], NV));
    g.fillStyle = wcl;
    for (let k = 0; k < 8; k++) g.fillRect((-31 + k * 8) * s, -13.4 * s, 4.4 * s, 4.2 * s);
    for (let k = 0; k < 4; k++) g.fillRect((-19 + k * 8.4) * s, -21 * s, 4.4 * s, 3.4 * s);
    g.strokeStyle = css(tn([150, 160, 176]));
    g.lineWidth = Math.max(0.5, 0.6 * s);
    g.beginPath();
    g.moveTo(-40 * s, -6 * s);
    g.lineTo(-40 * s, -15 * s);
    g.stroke();
    g.fillStyle = css(tn([214, 90, 84]));
    g.beginPath();
    g.moveTo(-40 * s, -15 * s);
    g.lineTo(-47 * s, -13.4 * s);
    g.lineTo(-40 * s, -11.8 * s);
    g.closePath();
    g.fill();
    g.restore();
    if (NV > 0.02)
      for (const [lx2, ly2] of [
        [-27, -11.4],
        [-11, -11.4],
        [5, -11.4],
        [-9, -19.4],
      ])
        lamp(x + lx2 * s, yb + bob + ly2 * s, yb + 2 * s);
  };
  // a Duna: gradiens, hullámfodrok, a nap/hold fényoszlopa, a lámpák tükröződése, kavicshajítás
  const river = (yR, rh, W2) => {
    const q = g.createLinearGradient(0, yR, 0, yR + rh);
    q.addColorStop(0, css(mixC(mixK(C.rT, TAU), DW.riT, DAWN)));
    q.addColorStop(1, css(mixC(mixK(C.rB, TAU), DW.riB, DAWN)));
    g.fillStyle = q;
    g.fillRect(0, yR, W2, rh + 80);
    g.fillStyle = css(RIPC, 0.22);
    g.fillRect(0, yR, W2, 1.2);
    for (let par = 0; par < 2; par++) {
      g.strokeStyle = css(RIPC, 0.3 * (0.65 + 0.35 * Math.sin(T * 1.3 + par * 3)));
      g.lineWidth = 1.2;
      g.beginPath();
      for (let k = par, RL = Math.ceil(rp.length * RQ); k < RL; k += 2) {
        const o = rp[k],
          y = yR + 5 + (rh - 10) * Math.pow(o.d, 1.3),
          x =
            ((((o.x + T * o.sp * (0.3 + o.d) - camX * kk(1 + 0.8 * o.d)) % (W2 + 80)) + W2 + 80) %
              (W2 + 80)) -
            40,
          l = o.l * (0.5 + o.d);
        g.moveTo(x, y);
        g.lineTo(x + l, y);
      }
      g.stroke();
    }
  };
  const refl = (x, c, al, w, yR, rh) => {
    if (al < 0.02) return;
    g.fillStyle = css(c);
    for (let j = 0; j < 14; j++) {
      const f = j / 13,
        y = yR + 3 + (rh - 8) * f,
        ww = w * (0.35 + f * 0.9) * (0.75 + 0.25 * Math.sin(T * 1.7 + j * 2.1)),
        xo = Math.sin(T * 0.9 + j * 1.3) * (2 + f * 4);
      g.globalAlpha = al * (1 - f * 0.4) * (0.55 + 0.45 * Math.pow(Math.sin(T * 2.3 + j * 1.7), 2));
      g.fillRect(x + xo - ww / 2, y, ww, 1.4 + f * 1.6);
    }
    g.globalAlpha = 1;
  };
  const flush = (yR, rh) => {
    if (NV > 0.02 && LT.length) {
      g.fillStyle = "rgb(255,208,128)";
      g.globalAlpha = 0.2 * NV;
      g.beginPath();
      for (let k = 0; k < LT.length; k += 3) circ(LT[k], LT[k + 1], 3.6);
      g.fill();
      g.globalAlpha = NV;
      g.beginPath();
      for (let k = 0; k < LT.length; k += 3) circ(LT[k], LT[k + 1], 1.25);
      g.fill();
      g.globalAlpha = 0.38 * NV;
      for (let k = 0; k < LT.length; k += 3) {
        const y2 = 2 * LT[k + 2] - LT[k + 1],
          sh = Math.sin(T * 2 + k);
        if (y2 > yR + rh) continue;
        g.fillRect(LT[k] - 0.7 + sh * 1.2, y2, 1.4, 4 + Math.abs(sh) * 4);
      }
      g.globalAlpha = 1;
    }
    LT.length = 0;
  };
  const skip = (kx, yR, rh) => {
    const col = RIPC;
    if (REDUCED) {
      g.strokeStyle = css(col, 0.4);
      g.lineWidth = 1;
      for (let k = 0; k < 3; k++) {
        g.beginPath();
        g.ellipse(kx - 60 * u, yR + rh * 0.45, (8 + k * 8) * u, (2.4 + k * 2.4) * u, 0, 0, TAU2);
        g.stroke();
      }
      return;
    }
    if (!stone && T > nextStone && kx > W * 0.1 && kx < W * 0.92 && AMB.go("stone", 20)) {
      const n = 3 + ((Math.random() * 3) | 0),
        sx = Math.max(24, kx - 170 * u),
        y0 = yR + rh * 0.94,
        dx = Math.min(W * 0.3, 300),
        dy = rh * 0.74,
        tot = (1 - Math.pow(0.62, n)) / 0.38,
        xs = [sx],
        ys = [y0],
        ts = [0];
      let tt = 0;
      for (let k = 1; k <= n; k++) {
        const f = (1 - Math.pow(0.62, k)) / 0.38 / tot;
        xs.push(sx + dx * f);
        ys.push(y0 - dy * Math.pow(f, 0.9));
        tt += 0.62 * Math.pow(0.8, k - 1);
        ts.push(tt);
      }
      stone = { t0: T, xs, ys, ts, n, landed: 1 };
    }
    if (stone) {
      const tt = T - stone.t0,
        n = stone.n;
      while (stone.landed <= n && tt >= stone.ts[stone.landed]) {
        rips.push({ x: stone.xs[stone.landed], y: stone.ys[stone.landed], t0: T });
        stone.landed++;
      }
      if (tt >= stone.ts[n]) {
        stone = null;
        nextStone = T + 6 + Math.random() * 6;
        AMB.end("stone");
      } else {
        let j = 1;
        while (tt > stone.ts[j]) j++;
        const f = (tt - stone.ts[j - 1]) / (stone.ts[j] - stone.ts[j - 1]),
          x = lerp(stone.xs[j - 1], stone.xs[j], f),
          y =
            lerp(stone.ys[j - 1], stone.ys[j], f) -
            4 * f * (1 - f) * 26 * Math.pow(0.62, j - 1) * (0.5 + u * 0.5);
        g.fillStyle = css(tn([88, 90, 102]));
        g.beginPath();
        g.ellipse(x, y, 3.4, 1.7, -0.2, 0, TAU2);
        g.fill();
      }
    }
    rips = rips.filter((r) => T - r.t0 < 1.8);
    g.lineWidth = 1.1;
    for (const r of rips) {
      const a = (T - r.t0) / 1.8,
        rx = (4 + a * 30) * (0.6 + u * 0.4);
      g.strokeStyle = css(col, 0.6 * (1 - a));
      g.beginPath();
      g.ellipse(r.x, r.y, rx, rx * 0.3, 0, 0, TAU2);
      g.stroke();
      if (a > 0.18) {
        g.strokeStyle = css(col, 0.4 * (1 - a));
        g.beginPath();
        g.ellipse(r.x, r.y, rx * 0.55, rx * 0.165, 0, 0, TAU2);
        g.stroke();
      }
    }
  };
  function scene(bv, W2) {
    g.globalAlpha = 1;
    const yb = YR + 1,
      vs = nar ? 0.8 : u,
      ks = Math.max(1, 1.3 * u),
      cx = (w) => (w + 60) * u * hc - lx(1),
      vx = TRV * 1.25 + (nar ? -W2 * 0.78 + 52 : W2 * 0.01) - lx(1),
      kx0 = vx + 228 * vs,
      cs = nar ? 0.8 : 1,
      ps = nar ? 0.72 : 1.15 * u,
      pgx = TRV * 1.25 + (nar ? 0.5 * W2 + 190 : 0.67 * W2) - lx(1);
    const DK = !nar && W2 >= 900,
      bg = DK ? 1.3 : 1,
      sk0 = SKC,
      farC = mixC(SKC, [128, 124, 160], (DK ? 0.42 : 0.3) * DAWN),
      nearC = mixC(SKC, [100, 100, 136], (DK ? 0.6 : 0.45) * DAWN);
    const wX = nar ? cx(110) : W2 * 0.055 - lx(1),
      pS = u * (nar ? 0.62 : 0.78) * bg,
      pX = W2 * (nar ? 0.8 : DK ? 0.355 : 0.22) - lx(1),
      bS = u * (nar ? 0.95 : 0.7) * bg,
      bX0 = W2 * (nar ? 0.26 : DK ? 0.565 : 0.5),
      bXn = bX0 - lx(1.16),
      bXf = bX0 - lx(1.07);
    const hs = u * (nar ? 0.55 : 0.85),
      gX = W2 * (nar ? 0.93 : 0.165) - lx(0.62),
      cX = W2 * (nar ? 0.42 : 0.66) - lx(0.72),
      gS = hs * 0.82,
      o92 = lx(0.92),
      o104 = lx(1.04);
    SKC = farC;
    if (gX > -230 * gS && gX < W2 + 340 * gS) gellert(gX, yb, gS);
    if (cX > -240 * hs && cX < W2 + 300 * hs) castleHill(cX, yb, hs);
    pestRow(yb, u * (nar ? 0.6 : 0.9), -120, bX0 - 70 * bS, o92, W2);
    if (wX > -90 * bg && wX < W2 + 90 * bg) wheel(wX, yb, u * (nar ? 0.66 : 0.85) * bg);
    if (pX > -160 * pS && pX < W2 + 160 * pS) parl(pX, yb, pS);
    SKC = sk0;
    quay(yb, u * (nar ? 0.8 : 1) * bg * 0.8, -240, bX0 + 180 * bS, o104, W2);
    {
      const pcx = (nar ? 0.65 * TRV : 0.8 * TRV - 10) - lx(1);
      if (pcx > -420 && pcx < W2 + 420) park(pcx, nar ? 1.1 : Math.max(0.8, u) * 1.4);
    }
    if (vx < W2 + 20) {
      village(vx, yb, vs);
      kiosk(kx0, yb - 1, ks);
    }
    if (pgx > -330 * ps && pgx < W2 + 400 * ps) pergola(pgx, yb, ps);
    river(YR, RH, W2);
    {
      const Ws = W2 * (nar ? 0.5 : 0.36),
        ph = REDUCED ? 0.5 : ((((T * (nar ? 9 : 11)) / Ws) % 1) + 1) % 1,
        bx = (nar ? 0.35 : 0.2) * W2 + 0.56 * TRV - lx(1.12) + (ph - 0.5) * Ws;
      if (bx > -140 && bx < W2 + 140)
        boat(
          bx,
          YR + RH * (nar ? 0.84 : 0.3),
          nar ? 56 : 96 * Math.max(0.8, u),
          sm(cl(ph / 0.14)) * sm(cl((1 - ph) / 0.14)),
        );
    }
    refl(sunRX, sunRC, sunRA * 0.65, 8 * u, YR, RH);
    refl(W2 * 0.17, [225, 232, 255], moonRA * 0.5, 6 * u, YR, RH);
    SKC = farC;
    if (pX > -160 * pS && pX < W2 + 160 * pS) parlR(pX, yb, pS);
    if (cX > -240 * hs && cX < W2 + 300 * hs) hillR([BU.ch], cX, yb, hs, 40 * hs, 0.14);
    if (gX > -230 * gS && gX < W2 + 340 * gS) hillR([BU.gel], gX, yb, gS, 40 * gS, 0.1);
    SKC = nearC;
    if (bXn > -460 * bS && bXn < W2 + 460 * bS) bridge(bXn, bXf, bS);
    SKC = sk0;
    flush(YR, RH);
    if (vx < W2) skip(kx0 + 40 * ks, YR, RH);
    g.globalAlpha = 1;
  }
  const GL = K("#fcfaf5", "#fff0e2", "#fbeaf0");
  let glassKey = "";
  let shown = false,
    sunRX = 0,
    sunRA = 0,
    sunRC = [255, 240, 200],
    moonRA = 0;
  let veilKey = "",
    castKey = -1,
    castEl = null;
  function draw(t, tau, sy, px, dawn = 0, py = 0) {
    const first = !shown;
    if (first) {
      shown = true;
      cv.style.opacity = 1;
      updMax();
    }
    g.setTransform(D * PQ, 0, 0, D * PQ, 0, 0);
    const yH = H * 0.8,
      U = Math.min(W, H),
      hz = mixC(mixK(C.hz, tau), DW.hz, dawn),
      bv = 1 - cl((tau - 0.45) / 0.5);
    {
      const tq = Math.round(tau * 50) / 50;
      if (tq !== castKey) {
        castKey = tq;
        const i = Math.min(2, Math.floor(tq)),
          f = tq - i,
          L = (v) => v[i] + (v[i + 1] - v[i]) * f,
          br = L([1, 1, 0.92, 0.8]),
          sa = L([1, 1.05, 0.9, 0.78]),
          w = L([0, 0.16, 0, 0]),
          c = L([0, 0, 0.13, 0.25]);
        if (!castEl) castEl = document.querySelector(".cast");
        if (castEl)
          castEl.style.setProperty(
            "--cg",
            tq < 0.02
              ? "none"
              : `brightness(${br.toFixed(3)}) saturate(${sa.toFixed(3)}) sepia(${w.toFixed(3)})`,
          );
      }
    }
    {
      const tc = mixC(mixK(C.top, tau), DW.top, dawn),
        vk = (tc[0] | 0) + "," + (tc[1] | 0) + "," + (tc[2] | 0);
      if (vk !== veilKey) {
        veilKey = vk;
        document.documentElement.style.setProperty("--veil", vk);
      }
    }
    {
      const gc = mixK(GL, Math.min(tau, 1.999)),
        gk = (gc[0] | 0) + "," + (gc[1] | 0) + "," + (gc[2] | 0);
      if (gk !== glassKey) {
        glassKey = gk;
        document.documentElement.style.setProperty("--glass", `rgba(${gk},.74)`);
      }
    }
    {
      const dt = Math.min(0.1, Math.max(0.001, t - lastT));
      DTt = dt;
      if (frameN++ % 3 === 0) gatherTxt();
      lastT = t;
      const tg = camTarget(sy);
      camX = first || REDUCED ? tg : camX + (tg - camX) * (1 - Math.exp(-dt * 8));
      {
        const vt = 0;
        pcX = camX;
        VY += (vt - VY) * (1 - Math.exp(-dt * 5));
        if (Math.abs(VY) < 0.02 && vt === 0) VY = 0;
      }
      const pe = 1 - Math.exp(-dt * 3.6),
        on = FINE && !REDUCED;
      PMX += ((on ? px / W : 0.5) - PMX) * pe;
      PMY += ((on ? py / H : 0.5) - PMY) * pe;
      SPR = Math.min(1, sy / MAXS);
    }
    T = t;
    TAU = tau;
    DAWN = dawn;
    NV = cl((tau - 1.2) / 1);
    SKC = mixC(mixK(C.sk, tau), nar ? [206, 209, 225] : DW.sk, dawn);
    {
      const i = Math.min(2, Math.floor(tau));
      TKV = Math.max(lerp(TK[i], TK[i + 1], cl(tau - i)), dawn * 0.32);
    }
    YR = H * (nar ? 0.875 : 0.85);
    window.WATERY = YR + ly(1);
    RH = H * 0.935 - YR;
    SKC = mixC(SKC, hz, 0.12);
    HZ = hz;
    TRC = mixC(mixK(C.tr, tau), DW.tr, dawn);
    RIPC = mixK(C.rp, tau);
    {
      const q = g.createLinearGradient(0, 0, 0, H);
      q.addColorStop(0, css(mixC(mixK(C.top, tau), DW.top, dawn)));
      q.addColorStop(0.36, css(mixC(mixK(C.up, tau), DW.up, dawn)));
      q.addColorStop(0.64, css(mixC(mixK(C.lo, tau), DW.lo, dawn)));
      q.addColorStop(0.8, css(hz));
      q.addColorStop(1, css(hz));
      g.fillStyle = q;
      g.fillRect(0, 0, W, H);
    }
    // csillagok, tejút, hullócsillagok
    const sv = cl((tau - 1.85) / 0.9);
    if (sv > 0) {
      g.save();
      g.translate(W * 0.5, H * 0.3);
      g.rotate(-Math.atan2(H * 0.58, W));
      glow(0, 0, W * 0.62, [150, 160, 255], 0.16 * sv, 1, 0.2);
      glow(W * 0.1, 0, W * 0.3, [255, 190, 220], 0.08 * sv, 1, 0.22);
      g.restore();
      for (const s of stars) {
        const a =
          sv *
          (0.4 + 0.6 * Math.sin(t * s.sp + s.ph) ** 2) *
          (1 - cl((s.y - H * 0.5) / (H * 0.28)));
        if (a < 0.02) continue;
        const sx = (((s.x - lx(KS)) % W) + W) % W;
        g.globalAlpha = a;
        g.fillStyle = s.warm ? "#ffe6bd" : "#ffffff";
        g.beginPath();
        g.arc(sx, s.y, s.r, 0, 6.283);
        g.fill();
        if (s.r > 1.45) {
          g.globalAlpha = a * 0.5;
          g.fillRect(sx - s.r * 4, s.y - 0.35, s.r * 8, 0.7);
          g.fillRect(sx - 0.35, s.y - s.r * 4, 0.7, s.r * 8);
        }
      }
      g.globalAlpha = 1;
      if (tau > 2.7 && t > nextShoot && t > 0) {
        nextShoot = t + 2.2 + Math.random() * 4;
        shoots.push({
          x: W * (0.25 + Math.random() * 0.7),
          y: H * (0.04 + Math.random() * 0.3),
          vx: -(360 + Math.random() * 260),
          vy: 150 + Math.random() * 120,
          t0: t,
        });
      }
      shoots = shoots.filter((o) => {
        const u = (t - o.t0) / 0.95;
        if (u >= 1 || u < 0) return false;
        const x = o.x + o.vx * (t - o.t0),
          y = o.y + o.vy * (t - o.t0),
          l = 150 + 90 * Math.sin(Math.PI * u),
          n = Math.hypot(o.vx, o.vy),
          tx = x - (o.vx / n) * l,
          ty = y - (o.vy / n) * l,
          a = Math.sin(Math.PI * u) * sv;
        const q = g.createLinearGradient(x, y, tx, ty);
        q.addColorStop(0, `rgba(255,255,255,${a.toFixed(3)})`);
        q.addColorStop(0.3, `rgba(190,210,255,${(a * 0.5).toFixed(3)})`);
        q.addColorStop(1, "rgba(190,210,255,0)");
        g.strokeStyle = q;
        g.lineWidth = 2;
        g.lineCap = "round";
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(tx, ty);
        g.stroke();
        glow(x, y, 10, [255, 255, 255], a);
        return true;
      });
    }
    // nap: a jobb oldalon ereszkedik, és a dombok mögött nyugszik le
    // a felkelő nap balról indul (a scroll tetején), ívben átér a jobb oldali, megszokott helyére
    {
      const s = cl(tau / 2),
        mp = cl(sy / (H * 1.9)),
        ex = sm(mp),
        ey = 1 - (1 - mp) * (1 - mp),
        x0 = W * lerp(0.84, 0.7, s),
        y0 = lerp(H * 0.15, yH + H * 0.07, Math.pow(s, 1.25)),
        x = lerp(W * (nar ? 0.12 : 0.045), x0, ex),
        y = lerp(H * 0.75, y0, ey),
        a = 1 - cl((tau - 1.9) / 0.35),
        c0 =
          s < 0.5
            ? mixC([255, 242, 196], [255, 196, 118], s * 2)
            : mixC([255, 196, 118], [255, 118, 92], s * 2 - 1),
        c = mixC(c0, DW.sun, dawn),
        rs = U * 0.038 * (1 + 0.3 * dawn);
      const bloom = cl((tau - 0.7) / 0.8) * (1 - cl((tau - 2.25) / 0.6));
      glow(x, yH, W * 0.7, [255, 142, 104], 0.5 * bloom, 1, 0.22);
      glow(x, yH + H * 0.02, W * 0.32, [255, 206, 140], 0.55 * bloom, 1, 0.3);
      if (dawn > 0.02) {
        glow(x, H * 0.74, W * 0.62, [255, 176, 130], 0.5 * dawn, 1, 0.26);
        glow(x, H * 0.76, W * 0.3, [255, 214, 160], 0.5 * dawn, 1, 0.3);
      }
      // égből legyezőző fénysugarak
      const rv = Math.pow(dawn, 1.3) * 0.95;
      if (rv > 0.02) {
        const Rr = Math.max(W, H) * 1.15,
          q = g.createRadialGradient(x, y, rs, x, y, Rr);
        q.addColorStop(0, "rgba(255,224,170,.34)");
        q.addColorStop(0.35, "rgba(255,228,184,.13)");
        q.addColorStop(1, "rgba(255,230,190,0)");
        g.fillStyle = q;
        for (let grp = 0; grp < 2; grp++) {
          g.globalAlpha = rv * (0.62 + 0.38 * Math.sin(t * 0.55 + grp * 2.4));
          g.beginPath();
          for (let k = grp; k < 12; k += 2) {
            const an = -Math.PI * (0.04 + (0.92 * k) / 11) + Math.sin(t * 0.13 + k) * 0.012,
              hw = 0.05 + 0.02 * Math.sin(k * 2.7);
            g.moveTo(x, y);
            g.lineTo(x + Math.cos(an - hw) * Rr, y + Math.sin(an - hw) * Rr);
            g.lineTo(x + Math.cos(an + hw) * Rr, y + Math.sin(an + hw) * Rr);
          }
          g.fill();
        }
        g.globalAlpha = 1;
      }
      sunRX = x;
      sunRA = a * (1 - cl((y - yH) / (H * 0.12)));
      sunRC = mixC(c, [255, 255, 255], 0.3);
      glow(x, y, U * 0.36 * (1 + 0.2 * dawn), c, 0.8 * a);
      if (a > 0) {
        g.globalAlpha = a;
        g.fillStyle = css(mixC(mixC([255, 252, 232], c, 0.35), [255, 238, 204], dawn * 0.55));
        g.beginPath();
        g.arc(x, y, rs, 0, 6.283);
        g.fill();
        g.globalAlpha = 1;
      }
    }
    // hold
    {
      const mv = sm(cl((tau - 2.15) / 0.85));
      moonRA = mv;
      if (mv > 0) {
        const x = W * 0.17,
          y = lerp(yH, H * 0.2, mv),
          r = U * 0.042;
        glow(x, y, r * 7, [200, 214, 255], 0.34 * mv);
        g.globalAlpha = mv;
        g.fillStyle = "#fdf6de";
        g.beginPath();
        g.arc(x, y, r, 0, 6.283);
        g.fill();
        g.fillStyle = "rgba(170,160,150,.16)";
        for (const [dx, dy, q] of [
          [-0.3, -0.2, 0.22],
          [0.25, 0.1, 0.3],
          [-0.1, 0.4, 0.16],
          [0.35, -0.4, 0.12],
        ]) {
          g.beginPath();
          g.arc(x + dx * r, y + dy * r, r * q, 0, 6.283);
          g.fill();
        }
        g.globalAlpha = 1;
      }
    }
    // felhők: az alkony fénye alulról festi meg őket
    {
      const col = mixC(mixK(C.cloud, tau), [255, 228, 208], dawn * 0.75),
        i = Math.min(2, Math.floor(tau)),
        ca = lerp(CA[i], CA[i + 1], cl(tau - i)) + 0.4 * dawn * (1 - cl(tau));
      for (const c of clouds) {
        const x = (((((c.x + t * c.v - lx(KC) / W) % 1.5) + 1.5) % 1.5) - 0.25) * W,
          y = c.y * H,
          u = U * 0.09 * c.s;
        for (const [dx, dy, q] of c.puffs) {
          glow(x + dx * u, y + dy * u, u * q * 1.5, col, ca * 0.8, 2.4, 1);
          glow(x + dx * u, y + dy * u + u * 0.3, u * q, hz, ca * 0.35, 2.2, 0.8);
        }
      }
    }
    // távoli hőlégballonok: lassan sodródnak, picit ringanak
    if (bv > 0.02) {
      const nb = W < 600 ? 1 : 2,
        bs0 = Math.max(12, Math.min(28, U * 0.034)),
        BB = W < 600 ? BALN : BAL;
      for (let k = 0; k < nb; k++) {
        const [fx, fy, sc, bc, sc2] = BB[k],
          r = bs0 * sc,
          x =
            (((fx + t * 0.0007 * (1 + k * 0.3) - lx(k ? KF : KBB) / W + 1.1 + 3.6) % 1.2) - 0.1) *
            W,
          y = fy * H + ly(k ? KF : KBB) + Math.sin(t * 0.5 + k * 2.1) * 3;
        balA[k] +=
          ((hitTxt(x - r * 1.15, y - r * 1.2, x + r * 1.15, y + r * 2.4, 16) ? 0 : 1) - balA[k]) *
          (1 - Math.exp(-DTt * 3));
        if (balA[k] < 0.02) continue;
        g.save();
        g.translate(x, y);
        g.rotate(Math.sin(t * 0.35 + k) * 0.035);
        g.globalAlpha = 0.92 * bv * balA[k];
        g.fillStyle = css(bc);
        g.beginPath();
        g.arc(0, 0, r, 0, 6.283);
        g.moveTo(-r * 0.97, r * 0.25);
        g.quadraticCurveTo(-r * 0.6, r * 1.45, -r * 0.3, r * 1.6);
        g.lineTo(r * 0.3, r * 1.6);
        g.quadraticCurveTo(r * 0.6, r * 1.45, r * 0.97, r * 0.25);
        g.closePath();
        g.fill();
        g.save();
        g.clip();
        g.fillStyle = css(sc2);
        for (const rx of [0.8, 0.5, 0.22]) {
          g.beginPath();
          g.ellipse(0, r * 0.3, r * rx, r * 1.5, 0, 0, 6.283);
          g.fill();
          g.fillStyle = css(rx === 0.5 ? sc2 : bc);
        }
        g.restore();
        g.strokeStyle = "rgba(120,100,90,.55)";
        g.lineWidth = 0.7;
        g.beginPath();
        g.moveTo(-r * 0.28, r * 1.6);
        g.lineTo(-r * 0.2, r * 1.95);
        g.moveTo(r * 0.28, r * 1.6);
        g.lineTo(r * 0.2, r * 1.95);
        g.stroke();
        g.fillStyle = "#b99a7c";
        g.fillRect(-r * 0.2, r * 1.95, r * 0.4, r * 0.26);
        g.restore();
      }
    }
    // madárraj: V-alakú, csapkodó szárnyakkal, időnként átszeli az eget
    if (bv > 0.02) {
      if (!flock && t > nextFlock && AMB.go("flock", 40)) flock = mkFlock(t, false);
      if (flock) {
        const fx = flock.x0 + flock.dir * flock.v * (t - flock.t0) - lx(KF);
        if (!REDUCED && (fx < -160 || fx > W + 160)) {
          flock = null;
          nextFlock = t + 8 + Math.random() * 12;
          AMB.end("flock");
        } else {
          flockA +=
            ((hitTxt(fx - 80, flock.y - 40, fx + 80, flock.y + 40, 12) ? 0 : 1) - flockA) *
            (1 - Math.exp(-DTt * 3));
          g.strokeStyle = css([116, 104, 116], 0.5 * bv * flockA);
          g.lineWidth = 1.3;
          g.lineCap = "round";
          g.lineJoin = "round";
          g.beginPath();
          for (const b of flock.b) {
            const f = Math.sin(t * b.w + b.ph),
              x = fx + b.dx,
              y = flock.y + b.dy + Math.sin(t * 0.5 + b.ph) * 2 + ly(KF),
              s2 = b.s;
            g.moveTo(x - s2, y + f * s2 * 0.75);
            g.quadraticCurveTo(x - s2 * 0.45, y - s2 * 0.3 + f * s2 * 0.15, x, y);
            g.quadraticCurveTo(
              x + s2 * 0.45,
              y - s2 * 0.3 + f * s2 * 0.15,
              x + s2,
              y + f * s2 * 0.75,
            );
          }
          g.stroke();
        }
      }
    }
    // rétegzett dombok: a távoliak belevesznek az ég színébe, a közeliek sötétek, fenyőkkel
    {
      const near = mixC(mixK(C.hill, tau), DW.hill, dawn * 0.55),
        hv = 1,
        md = Math.pow(dawn, 0.8) * 0.55;
      for (let i = 0; i < 4; i++) {
        if (i === 3) {
          g.save();
          g.translate(0, ly(1));
          scene(bv, W);
          g.restore();
        }
        g.save();
        g.translate(0, ly(KH[i]));
        const d = (i + 1) / 4,
          off = lx(KH[i]) + i * 900,
          col = mixC(hz, near, [0.45, 0.62, 0.78, 1][i]);
        if (i === 3) {
          col[0] *= 0.94;
          col[1] *= 0.94;
          col[2] *= 0.95;
        }
        g.globalAlpha = hv * lerp([0.5, 0.5, 0.7, 0.92][i], 1, cl(tau - 1.6)) * lerp(0.7, 1, d);
        g.fillStyle = css(col);
        g.beginPath();
        g.moveTo(0, H + 100);
        for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, ridge(i, x + off));
        g.lineTo(W, H + 100);
        g.closePath();
        g.fill();
        if (md > 0.02 && i < 3) {
          g.globalAlpha = 1;
          for (const o of mist)
            if (o.L === i) {
              const mx =
                (((((o.x + (i % 2 ? -1 : 1) * t * o.v * (1 + i * 0.5) - lx(KMIST[i]) / W) % 1.4) +
                  1.4) %
                  1.4) -
                  0.2) *
                W;
              glow(
                mx,
                ridge(i, mx + off) - H * 0.006,
                Math.max(W * 0.3, 280) * o.s,
                [255, 246, 236],
                md,
                1,
                0.2,
              );
            }
          g.globalAlpha = hv * lerp([0.5, 0.5, 0.7, 0.92][i], 1, cl(tau - 1.6)) * lerp(0.7, 1, d);
        }
        if (i > 0) {
          const sp2 = [0, 46, 34, 26][i],
            n0 = Math.floor(off / sp2) - 1,
            n1 = Math.ceil((off + W) / sp2) + 1;
          g.beginPath();
          for (let n = n0; n <= n1; n++) {
            const h1 = Math.sin(n * 127.1 + i * 31.7) * 43758.5453,
              r1 = h1 - Math.floor(h1);
            if (r1 < 0.42) continue;
            const wx = n * sp2 + r1 * sp2 * 0.8,
              x = wx - off,
              y = ridge(i, wx) + 3,
              hh = (9 + r1 * 16) * (0.5 + d * 0.9),
              ww = hh * 0.32;
            g.moveTo(x - ww, y);
            g.lineTo(x, y - hh);
            g.lineTo(x + ww, y);
          }
          g.fill();
        }
        g.globalAlpha = 1;

        g.restore();
      }
      g.globalAlpha = 1;
    }
    // pillangók: késő délelőtt a dombok felett lebegnek
    {
      const fa = cl((0.55 - dawn) / 0.35) * bv;
      if (fa > 0.02)
        for (const b of flys) {
          const x =
              (b.x +
                0.05 * Math.sin(t * 0.13 * b.sp + b.ph) +
                0.02 * Math.sin(t * 0.41 + b.ph * 2)) *
              W,
            y =
              b.y * H +
              Math.sin(t * 0.6 * b.sp + b.ph) * H * 0.02 +
              Math.sin(t * 1.7 + b.ph) * 4 -
              sy * 0.01,
            fl = 0.3 + 0.7 * Math.abs(Math.sin(t * 9 + b.ph)),
            s2 = b.s;
          g.save();
          g.translate(x, y);
          g.rotate(Math.cos(t * 0.6 * b.sp + b.ph) * 0.4);
          g.globalAlpha = 0.85 * fa;
          g.fillStyle = css(b.c);
          g.beginPath();
          for (const m of [-1, 1]) {
            g.ellipse(m * s2 * 0.55 * fl, -s2 * 0.3, s2 * 0.6 * fl, s2 * 0.5, m * -0.5, 0, 6.283);
            g.moveTo(m * s2 * 0.4 * fl + s2 * 0.4 * fl, s2 * 0.3);
            g.ellipse(m * s2 * 0.4 * fl, s2 * 0.35, s2 * 0.4 * fl, s2 * 0.32, m * 0.5, 0, 6.283);
          }
          g.fill();
          g.strokeStyle = "rgba(90,70,70,.7)";
          g.lineWidth = 1;
          g.beginPath();
          g.moveTo(0, -s2 * 0.45);
          g.lineTo(0, s2 * 0.5);
          g.stroke();
          g.restore();
        }
    }
    // szentjánosbogarak
    {
      const fv = cl((tau - 1.35) / 0.8);
      if (fv > 0)
        for (const f of flies) {
          const a = fv * Math.pow(0.5 + 0.5 * Math.sin(t * f.sp + f.ph), 2);
          glow(
            (f.x + Math.sin(t * 0.31 + f.ph) * 0.03) * W,
            (f.y + Math.cos(t * 0.23 + f.ph * 2) * 0.025) * H,
            9,
            [255, 228, 130],
            a * 0.95,
          );
        }
    }
    fgDraw(tau, dawn);
  }
  return {
    setQ(pq, rq) {
      if (pq === PQ && rq === RQ) return;
      RQ = rq;
      if (pq !== PQ) {
        PQ = pq;
        cv.width = Math.round(W * D * PQ);
        cv.height = Math.round(H * D * PQ);
      }
    },
    draw,
    skip: () => {
      nextStone = 0;
    },
    probe: () => ({
      camX,
      fg: fgC,
      maxS: MAXS,
      trv: TRV,
      anc: ANC,
      k: { ridge0: KH[0], ridge1: KH[1], ridge2: KH[2], bank: 1, near: KH[3] },
    }),
  };
})();

