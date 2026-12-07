/* ---------- szövegek ---------- */
{
  const h1 = $("#names"),
    mk = (t, cls, dl) => {
      const l = document.createElement("span");
      l.className = cls;
      l.setAttribute("aria-hidden", "true");
      l.textContent = t;
      if (dl) l.style.setProperty("--dl", dl);
      return l;
    };
  h1.append(mk(K, "nm foil", ".3s"), mk("és", "et"), mk(A, "nm foil", "1.3s"));
  h1.setAttribute("aria-label", `${K} és ${A}`);
}
$("#i-names").textContent = `${K} & ${A}`;
$("#c-names").innerHTML = "";
$("#c-names").append(K, Object.assign(document.createElement("i"), { textContent: "&" }), A);
$("#c-date").textContent = `${CONFIG.date} · ${CONFIG.place}`;
$("#c-mono").textContent = MONO;
$("#bar-mono").textContent = MONO;
$("#big-mono").textContent = MONO;
$$(".fb .m").forEach((e) => (e.textContent = MONO));
$("#h-date").textContent = CONFIG.date;
$("#h-place").textContent = CONFIG.place;
$("#tag-year").textContent = CONFIG.year;
$("#tag-month").textContent = CONFIG.month;
$("#s-date").textContent = CONFIG.dateLong;
$("#d-date").textContent = CONFIG.date;
$("#d-date-n").textContent = CONFIG.dateExact ? "" : "A pontos napot hamarosan megírjuk.";
$("#d-place").textContent = CONFIG.place;
$("#d-place-n").textContent = CONFIG.placeNote;
$("#d-dress").textContent = CONFIG.dress;
$("#d-dress-n").textContent = CONFIG.dressNote;
CONFIG.schedule.forEach(([t, w], i) => {
  const li = document.createElement("li"),
    tm = document.createElement("time"),
    sp = document.createElement("span");
  li.style.setProperty("--i", i);
  tm.textContent = t;
  sp.textContent = w;
  li.append(tm, sp);
  $("#prog").append(li);
});
$("#prog-note").textContent = CONFIG.scheduleFinal ? "" : "Az időpontok még változhatnak.";
$("#count-note").textContent = CONFIG.dateExact
  ? ""
  : "Amíg nincs meg a pontos nap, szeptember elsejéig számolunk.";
$("#rsvp-lead").textContent = `Kérjük, jelezz vissza eddig: ${CONFIG.rsvpBy}`;
$("#end-line").textContent = `${CONFIG.date} · ${CONFIG.place}`;

/* ---------- viaszpecsét ---------- */
{
  let d = "";
  const n = 90;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2,
      r = 53 + 2.6 * Math.sin(a * 5 + 1) + 1.8 * Math.sin(a * 9 + 2.2) + 1.2 * Math.sin(a * 14);
    d +=
      (i ? "L" : "M") + (60 + Math.cos(a) * r).toFixed(1) + " " + (60 + Math.sin(a) * r).toFixed(1);
  }
  const svg = (id) => `<svg viewBox="0 0 120 120" aria-hidden="true"><defs>
    <radialGradient id="wx${id}" cx="36%" cy="30%" r="78%"><stop offset="0" stop-color="#a94552"/><stop offset=".5" stop-color="#7d2733"/><stop offset="1" stop-color="#4c111b"/></radialGradient>
    <radialGradient id="wi${id}" cx="60%" cy="66%" r="70%"><stop offset="0" stop-color="#8a2e3a"/><stop offset="1" stop-color="#6a1d28"/></radialGradient></defs>
    <path d="${d}Z" fill="url(#wx${id})"/>
    <circle cx="60.8" cy="60.8" r="40" fill="none" stroke="#c36a74" stroke-opacity=".5" stroke-width="1.6"/>
    <circle cx="59.2" cy="59.2" r="40" fill="none" stroke="#3a0b13" stroke-opacity=".7" stroke-width="1.6"/>
    <circle cx="60" cy="60" r="39.2" fill="url(#wi${id})"/>
    <circle cx="60" cy="60" r="33" fill="none" stroke="#c98a8f" stroke-opacity=".35" stroke-width=".6" stroke-dasharray="1 3"/>
    <g font-family="Pinyon Script, cursive" font-size="40" text-anchor="middle">
      <text x="61" y="74" fill="#3a0b13" fill-opacity=".85">${MONO.replace("&", "&amp;")}</text>
      <text x="59.2" y="72.2" fill="#e7a9af" fill-opacity=".8">${MONO.replace("&", "&amp;")}</text>
      <text x="60" y="73" fill="#b04f5c">${MONO.replace("&", "&amp;")}</text></g>
    <ellipse cx="42" cy="34" rx="20" ry="9" fill="#fff" fill-opacity=".13" transform="rotate(-32 42 34)"/></svg>`;
  $("#seal").innerHTML =
    `<div class="h1" style="position:absolute;inset:0">${svg(1)}</div><div class="h2" style="position:absolute;inset:0">${svg(2)}</div><div class="glint"></div>`;
}

/* ---------- díszsarkok, címer, szalag ---------- */
{
  const c = `<svg viewBox="0 0 54 54" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" aria-hidden="true"><path d="M2 52V20C2 10 10 2 20 2H52"/><path d="M8 52V24C8 15 15 8 24 8H52" stroke-opacity=".5"/><path d="M14 30c0-7 5-12 11-12c5 0 8 3 8 7c0 3-2 6-6 6c-3 0-5-2-5-4"/><path d="M30 14c7 0 12 5 12 11" stroke-opacity=".6"/><circle cx="20" cy="20" r="1.6" fill="currentColor" stroke="none"/><path d="M2 14l3-3l3 3l-3 3zM14 2l3 3l-3 3l-3-3z" fill="currentColor" stroke="none"/></svg>`;
  const txt = `${K} & ${A} · ${CONFIG.date} · ${CONFIG.place} · `.toUpperCase();
  $("#crest").innerHTML =
    `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="crp" d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1-152 0"/><radialGradient id="crg" cx="40%" cy="32%" r="80%"><stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#f3ead8"/></radialGradient></defs>
    <circle cx="100" cy="100" r="98" fill="url(#crg)"/><circle cx="100" cy="100" r="96" fill="none" stroke="#b28a4f" stroke-width="1.2"/><circle cx="100" cy="100" r="60" fill="none" stroke="#b28a4f" stroke-width=".8"/><circle cx="100" cy="100" r="56" fill="none" stroke="#b28a4f" stroke-opacity=".4" stroke-width=".6" stroke-dasharray="1 3"/>
    <g class="ring"><text font-family="Jost, sans-serif" font-weight="500" font-size="12" letter-spacing="2.4" fill="#8c6a34"><textPath href="#crp" textLength="470">${txt.replace(/&/g, "&amp;")}</textPath></text></g>
    <text x="100" y="121" text-anchor="middle" font-family="Pinyon Script, serif" font-size="62" fill="#b28a4f">${MONO.replace("&", "&amp;")}</text></svg>`;
  /* a forgó körfelirat külön SVG-be kerül, amit a böngésző saját rétegként, a GPU-n forgat (az SVG-n belüli forgatás minden képkockán újrarajzolta a címert) */
  {
    const cr = $("#crest"),
      g0 = cr.querySelector(".ring"),
      NS = "http://www.w3.org/2000/svg";
    if (g0) {
      const s2 = document.createElementNS(NS, "svg"),
        df = document.createElementNS(NS, "defs");
      s2.setAttribute("viewBox", "0 0 200 200");
      s2.setAttribute("aria-hidden", "true");
      s2.setAttribute("class", "rsv");
      df.appendChild(cr.querySelector("#crp"));
      g0.removeAttribute("class");
      s2.append(df, g0);
      cr.appendChild(s2);
    }
  }
  const unit = `<b class="foil">${K} &amp; ${A}</b><i>✦</i><span>${CONFIG.date}</span><i>✦</i><span>${CONFIG.place}</span><i>✦</i>`;
  $("#rb").innerHTML = unit.repeat(6);
}

