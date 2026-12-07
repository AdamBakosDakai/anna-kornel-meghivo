/* háttér-események (madárraj, kavicshajítás, csokordobás): egyszerre csak egy fut, köztük legalább AMB.gap másodperc szünet */
window.AMB = {
  until: 0,
  gap: 5,
  go(n, dur) {
    const t = performance.now() / 1000;
    if (t < this.until) return false;
    this.who = n;
    this.until = t + dur;
    return true;
  },
  end(n) {
    if (this.who === n) {
      this.who = "";
      this.until = performance.now() / 1000 + this.gap;
    }
  },
};
/* ---------- görgetés + beforduló elemek ---------- */
let lenis = null;
if (window.Lenis && !REDUCED) {
  try {
    lenis = new Lenis({ lerp: 0.1 });
  } catch {
    lenis = null;
  }
}
function goTo(el) {
  if (lenis) lenis.scrollTo(el, { duration: 1.5, offset: -20 });
  else el.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
}
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const t = $(a.getAttribute("href"));
  if (!t) return;
  e.preventDefault();
  goTo(t);
});
function lockScroll(v) {
  document.documentElement.classList.toggle("locked", v);
  if (lenis) v ? lenis.stop() : lenis.start();
}
/* Előtűnés: minden [data-p] elem egyszer, időalapon (nem a görgetéssel) kel át --p 0→1-be, a CSS --ease görbéjével.
   Közepes időtartam (T_M) mindenkinek; csak a nagy belépők (idővonal, "Igen!") hosszúak (T_L). A szakaszon belül előbb a fejléc-sor
   (kis, egyenletes ~80 ms lépcsővel), utána a szakasz főszereplője (fotó / kártyák / idővonal / számok); a finálén az "Igen!" az első. */
$$(".fc, #prog li, .cu").forEach((e) => e.setAttribute("data-p", ""));
$$(".cu").forEach((e) => e.classList.add("rise"));
const pEls = $$("[data-p]"),
  T_M = 600,
  T_L = 1200,
  GAP = 80,
  RVT = new Map();
const bez = (() => {
  const x1 = 0.22,
    y1 = 0.61,
    x2 = 0.36,
    y2 = 1,
    cx = 3 * x1,
    bx = 3 * (x2 - x1) - cx,
    ax = 1 - cx - bx,
    cy = 3 * y1,
    by = 3 * (y2 - y1) - cy,
    ay = 1 - cy - by;
  const X = (t) => ((ax * t + bx) * t + cx) * t,
    Y = (t) => ((ay * t + by) * t + cy) * t,
    dX = (t) => (3 * ax * t + 2 * bx) * t + cx;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const e = X(t) - x,
        d = dX(t);
      if (Math.abs(e) < 1e-5 || Math.abs(d) < 1e-6) break;
      t -= e / d;
    }
    return Y(t);
  };
})();
pEls.forEach((e) => {
  e._k = "x";
  e._sd = 0;
  e._dur = T_M;
});
{
  const LEAD = {
      invite: ".ph",
      details: ".fc",
      program: "#prog",
      "count-sec": ".cu",
      rsvp: "",
      end: ".yes",
    },
    kid = ".fc,.cu,#prog li";
  for (const id in LEAD) {
    const s = document.getElementById(id);
    if (!s) continue;
    const all = [...s.querySelectorAll("[data-p]")],
      solo = all.filter((e) => !e.matches(kid));
    const lead = LEAD[id] ? solo.filter((e) => e.matches(LEAD[id])) : [],
      rest = solo.filter((e) => !lead.includes(e)),
      fin = id === "end",
      leadSd = fin ? 0 : LEAD[id] ? rest.length * GAP + 160 : 0;
    rest.forEach((e, i) => {
      e._k = id;
      e._sd = (fin ? 700 : 0) + i * GAP;
    });
    lead.forEach((e) => {
      e._k = id;
      e._sd = leadSd;
      if (e.id === "prog" || e.classList.contains("yes")) e._dur = T_L;
    });
    all
      .filter((e) => e.matches(kid))
      .forEach((e) => {
        const g = e.closest(".cards,.count,#prog");
        e._k = id;
        e._gk = g;
        e._j = [...g.children].indexOf(e);
        e._sd = leadSd;
      });
  }
}
const rvRun = [];
let rvY = -1,
  rvH = 0,
  rvN = 0;
const rvFresh = (k, now) => {
  const t = RVT.get(k);
  if (t === undefined || now - t > 1500) {
    RVT.set(k, now);
    return now;
  }
  return t;
};
const rvDone = (el) => {
  el._st = 2;
  el.style.setProperty("--p", "1");
  el.dataset.pd = "1";
};
function updateP() {
  if (REDUCED) return;
  const now = performance.now(),
    vh = innerHeight,
    sy = scrollY;
  if (sy !== rvY || vh !== rvH || ++rvN % 30 === 0) {
    rvY = sy;
    rvH = vh;
    for (const el of pEls) {
      if (el._st) continue;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0) {
        rvDone(el);
        continue;
      }
      if (r.top > vh * 0.9) continue;
      const s0 = rvFresh(el._k, now);
      let at = now;
      if (el._gk) at = Math.max(now, rvFresh(el._gk, now) + el._j * GAP, s0 + el._sd);
      else at = Math.max(now, s0 + el._sd);
      el._st = 1;
      el._t0 = at;
      rvRun.push(el);
    }
  }
  for (let i = rvRun.length - 1; i >= 0; i--) {
    const el = rvRun[i],
      x = (now - el._t0) / el._dur;
    if (x <= 0) continue;
    if (x >= 1) {
      rvDone(el);
      rvRun.splice(i, 1);
      continue;
    }
    const v = bez(x).toFixed(3);
    if (v !== el._pv) {
      el._pv = v;
      el.style.setProperty("--p", v);
    }
  }
}
/* Igen! a vízből: maszk a vízvonal (Sky: window.WATERY) alatt + tükörkép */
const Rise = (() => {
  const nop = { update() {} };
  if (REDUCED || !CSS.supports("mask-image", "linear-gradient(#000,transparent)")) return nop;
  const yes = $(".yes"),
    end = $("#end");
  if (!yes || !end) return nop;
  const rf = document.createElement("div");
  rf.className = "yes-rf";
  rf.setAttribute("aria-hidden", "true");
  rf.innerHTML = '<b><i style="--p:1">Igen!</i></b>';
  document.body.appendChild(rf);
  const sv = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  sv.setAttribute("width", 0);
  sv.setAttribute("height", 0);
  sv.style.cssText = "position:absolute;pointer-events:none";
  sv.innerHTML =
    '<filter id="rfrip" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.09" numOctaves="1" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G"/></filter>';
  document.body.appendChild(sv);
  let endTop = 0,
    n = 0,
    on = false,
    lastP = "";
  const off = () => {
    if (on) {
      on = false;
      yes.classList.remove("dm");
      rf.classList.remove("on");
    }
  };
  return {
    update() {
      const Y = window.WATERY,
        vh = innerHeight;
      if (!Y) return;
      if (n++ % 30 === 0) endTop = end.getBoundingClientRect().top + scrollY;
      if (
        scrollY + vh < endTop - 80 ||
        yes.style.translate ||
        yes.style.rotate ||
        yes.dataset.off
      ) {
        off();
        return;
      }
      const r = yes.getBoundingClientRect();
      if (r.bottom <= Y + 1) {
        off();
        return;
      }
      on = true;
      yes.classList.add("dm");
      if (r.top >= Y) {
        yes.style.setProperty("--cut", "0px");
        rf.classList.remove("on");
        return;
      }
      const cut = Y - r.top;
      yes.style.setProperty("--cut", cut.toFixed(1) + "px");
      rf.style.setProperty("--c0", cut.toFixed(1) + "px");
      rf.style.transform = `translate(${r.left.toFixed(1)}px,${(2 * Y - r.bottom).toFixed(1)}px)`;
      rf.style.width = r.width + "px";
      rf.style.height = r.height + "px";
      const p = yes.style.getPropertyValue("--p");
      if (p !== lastP) {
        lastP = p;
        rf.firstChild.firstChild.style.setProperty("--p", p || 1);
      }
      rf.classList.add("on");
    },
  };
})();
/* tipográfiai parallax: a szakaszok szemöldök-, cím- és bevezető sora egy kicsit eltérő sebességgel úszik át a képernyőn (csak translate, nincs elrendezés) */
const TY = ["invite", "details", "program", "count-sec", "rsvp", "end"]
  .map((id) => {
    const s = document.getElementById(id);
    return (
      s && {
        s,
        e: [s.querySelector(".eyebrow"), s.querySelector("h2"), s.querySelector(".lead")],
        k: [-0.6, -0.22, 0.32],
        last: [NaN, NaN, NaN],
      }
    );
  })
  .filter(Boolean);
function typo() {
  if (REDUCED) return;
  const vh = innerHeight,
    A = innerWidth < 700 ? 9 : 18;
  {
    const h = TY[2] && TY[2].e[1];
    if (h) {
      const r = h.getBoundingClientRect(),
        f = (r.top + r.height / 2) / vh;
      if (f > -0.3 && f < 1.3) {
        const sm3 = (x) => x * x * (3 - 2 * x),
          lit = sm3(Math.max(0, Math.min(1, 1 - Math.abs(f - 0.45) / 0.4))),
          sx = 100 - 100 * Math.max(0, Math.min(1, (0.85 - f) / 0.7));
        h.style.setProperty("--lit", lit.toFixed(3));
        h.style.setProperty("--sx", sx.toFixed(1) + "%");
      }
    }
  }
  for (const o of TY) {
    const r = o.s.getBoundingClientRect();
    if (r.bottom < -100 || r.top > vh + 100) continue;
    const q = Math.max(-1, Math.min(1, (r.top + Math.min(160, r.height * 0.2) - vh * 0.5) / vh));
    o.e.forEach((el, i) => {
      if (!el) return;
      const v = Math.round(q * A * o.k[i] * 4) / 4;
      if (v !== o.last[i]) {
        o.last[i] = v;
        el.style.translate = `0 ${v}px`;
      }
    });
  }
}
/* adaptív minőség-szabályozó (biztonsági háló): ha az átlagos képkockaidő egy másodpercig 24 ms fölött marad, apró, alig látható lépésekben csökkenti a háttér-vászon felbontását, a hullámfodrok és szikrák számát; csak hosszan tartó tartalék után lép vissza, és ha a visszalépés után újra lassul, a szintet véglegesen rögzíti (nincs oszcilláció) */
const Gov = (() => {
  const PQs = [1, 0.86, 0.74, 0.64],
    RQs = [1, 1, 0.75, 0.55],
    FXs = [260, 260, 150, 80];
  let lvl = 0,
    last = 0,
    sum = 0,
    n = 0,
    t0 = 0,
    good = 0,
    cool = 4,
    upAt = -1e9,
    locked = false;
  const apply = () => {
    window.FXCAP = FXs[lvl];
    try {
      Sky.setQ(PQs[lvl], RQs[lvl]);
    } catch {}
  };
  const win = (avg, t) => {
    if (cool > 0) {
      cool--;
      good = 0;
      return;
    }
    if (avg > 24) {
      good = 0;
      if (lvl < 3) {
        if (t - upAt < 30000) locked = true;
        lvl++;
        cool = 2;
        apply();
      }
    } else if (avg < 18.5 && lvl > 0 && !locked) {
      if (++good >= 10) {
        good = 0;
        lvl--;
        cool = 3;
        upAt = t;
        apply();
      }
    } else good = 0;
  };
  return {
    get level() {
      return lvl;
    },
    tick(t) {
      if (document.hidden) {
        last = 0;
        return;
      }
      if (last) {
        const d = t - last;
        if (d < 400) {
          sum += d;
          n++;
        }
      }
      last = t;
      if (!t0) t0 = t;
      if (t - t0 >= 1000) {
        if (n > 20) win(sum / n, t);
        sum = 0;
        n = 0;
        t0 = t;
      }
    },
  };
})();
/* ---------- hero: a kép követi az egeret ---------- */
{
  const arch = $("#arch");
  setTimeout(() => arch.classList.add("live"), 3900);
  if (!REDUCED)
    addEventListener(
      "pointermove",
      (e) => {
        if (!arch.classList.contains("live")) return;
        const r = arch.getBoundingClientRect();
        const x = Math.max(-1, Math.min(1, ((e.clientX - r.left - r.width / 2) / innerWidth) * 2)),
          y = Math.max(-1, Math.min(1, ((e.clientY - r.top - r.height / 2) / innerHeight) * 2));
        arch.style.setProperty("--ay", (x * 14).toFixed(2) + "deg");
        arch.style.setProperty("--ax", (-y * 10).toFixed(2) + "deg");
      },
      { passive: true },
    );
}

/* ---------- visszaszámláló ---------- */
{
  const T = new Date(CONFIG.countdownTo).getTime(),
    p2 = (n) => String(n).padStart(2, "0"),
    last = {};
  const set = (id, v) => {
    if (last[id] === v) return;
    last[id] = v;
    const e = $(id);
    e.textContent = v;
    e.classList.remove("flip");
    void e.offsetWidth;
    e.classList.add("flip");
  };
  const tick = () => {
    let s = Math.max(0, Math.floor((T - Date.now()) / 1000));
    set("#c-d", String(Math.floor(s / 86400)));
    s %= 86400;
    set("#c-h", p2(Math.floor(s / 3600)));
    s %= 3600;
    set("#c-m", p2(Math.floor(s / 60)));
    set("#c-s", p2(s % 60));
  };
  tick();
  setInterval(tick, 1000);
}

