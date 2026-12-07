/* ---------- zene: Pachelbel – D-dúr kánon, a böngésző szólaltatja meg ---------- */
const Music = (() => {
  let ctx,
    master,
    timer,
    next = 0,
    step = 0,
    on = false,
    audioEl = null;
  const N = (n) => {
    const m = /^([A-G])(#?)(\d)$/.exec(n);
    return (
      440 *
      Math.pow(
        2,
        ({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] +
          (m[2] ? 1 : 0) +
          (m[3] - 4) * 12 -
          9) /
          12,
      )
    );
  };
  const CH = [
    ["D3", "D4", "F#4", "A4"],
    ["A2", "C#4", "E4", "A4"],
    ["B2", "B3", "D4", "F#4"],
    ["F#2", "A3", "C#4", "F#4"],
    ["G2", "B3", "D4", "G4"],
    ["D2", "A3", "D4", "F#4"],
    ["G2", "B3", "D4", "G4"],
    ["A2", "C#4", "E4", "A4"],
  ];
  const V = [
    null,
    ["F#5", "E5", "D5", "C#5", "B4", "A4", "B4", "C#5"],
    ["D5", "C#5", "B4", "A4", "G4", "F#4", "G4", "E4"],
    [
      "D4",
      "F#4",
      "A4",
      "G4",
      "F#4",
      "D4",
      "F#4",
      "E4",
      "D4",
      "B3",
      "D4",
      "A4",
      "G4",
      "B4",
      "A4",
      "G4",
    ],
    [
      "F#4",
      "D4",
      "E4",
      "C#5",
      "D5",
      "F#5",
      "A5",
      "A4",
      "B4",
      "G4",
      "A4",
      "F#4",
      "D4",
      "D5",
      "D5",
      "C#5",
    ],
    ["F#5", "E5", "D5", "C#5", "B4", "A4", "B4", "C#5"],
  ];
  const BEAT = 2.1;
  function pluck(f, t, dur, vol, bright) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(master);
    [
      [1, "sine", 1],
      [2, "sine", 0.32 * bright],
      [3, "sine", 0.1 * bright],
      [4.01, "sine", 0.04 * bright],
    ].forEach(([m, type, a]) => {
      if (!a) return;
      const o = ctx.createOscillator(),
        og = ctx.createGain();
      o.type = type;
      o.frequency.value = f * m;
      og.gain.setValueAtTime(a, t);
      og.gain.exponentialRampToValueAtTime(a * 0.05 + 0.0001, t + dur * (m > 1 ? 0.45 : 1));
      o.connect(og);
      og.connect(g);
      o.start(t);
      o.stop(t + dur + 0.05);
    });
  }
  function sched() {
    while (next < ctx.currentTime + 0.7) {
      const c = step % 8,
        round = Math.floor(step / 8) % V.length,
        ch = CH[c],
        t = next;
      pluck(N(ch[0]), t, 4.2, 0.2, 0.4);
      pluck(N(ch[0]) * 2, t, 3.4, 0.06, 0);
      [1, 2, 3, 2].forEach((k, i) => pluck(N(ch[k]), t + (i * BEAT) / 4 + 0.01, 2.2, 0.055, 0.7));
      const v = V[round];
      if (v) {
        if (v.length === 8) pluck(N(v[c]), t, 3.6, 0.15, 1);
        else {
          pluck(N(v[c * 2]), t, 2.4, 0.13, 1);
          pluck(N(v[c * 2 + 1]), t + BEAT / 2, 2.4, 0.13, 1);
        }
        if (round === 5) pluck(N(V[2][c]), t, 3.6, 0.09, 1);
      }
      step++;
      next += BEAT;
    }
  }
  function build() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const out = ctx.createGain();
    out.gain.value = 0;
    out.connect(ctx.destination);
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 4800;
    lp.connect(out);
    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(lp);
    const len = Math.floor(ctx.sampleRate * 3.2),
      ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
    const cv = ctx.createConvolver();
    cv.buffer = ir;
    const wet = ctx.createGain();
    wet.gain.value = 0.5;
    master.connect(cv);
    cv.connect(wet);
    wet.connect(lp);
    Music._out = out;
  }
  function start() {
    if (on) return;
    on = true;
    ui();
    if (CONFIG.musicUrl) {
      if (!audioEl) {
        audioEl = new Audio(CONFIG.musicUrl);
        audioEl.loop = true;
        audioEl.volume = 0.6;
      }
      audioEl.play().catch(() => {
        on = false;
        ui();
      });
      return;
    }
    try {
      if (!ctx) build();
      ctx.resume();
      next = ctx.currentTime + 0.15;
      Music._out.gain.cancelScheduledValues(ctx.currentTime);
      Music._out.gain.setTargetAtTime(0.85, ctx.currentTime, 0.8);
      sched();
      timer = setInterval(sched, 200);
    } catch {
      on = false;
      ui();
    }
  }
  function stop() {
    if (!on) return;
    on = false;
    ui();
    if (audioEl) {
      audioEl.pause();
      return;
    }
    clearInterval(timer);
    if (ctx) {
      Music._out.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
      setTimeout(() => {
        if (!on) ctx.suspend();
      }, 1200);
    }
  }
  function ui() {
    const b = $("#music");
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", String(on));
  }
  return {
    start,
    stop,
    toggle: () => (on ? stop() : start()),
    get on() {
      return on;
    },
  };
})();
$("#music").addEventListener("click", () => Music.toggle());
document.addEventListener("visibilitychange", () => {
  if (document.hidden && Music.on) {
    Music.stop();
    Music._auto = true;
  } else if (!document.hidden && Music._auto) {
    Music._auto = false;
    Music.start();
  }
});

