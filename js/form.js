/* ---------- űrlap ---------- */
const ALLERGENS = [
  "Glutén",
  "Laktóz",
  "Tojás",
  "Diófélék",
  "Földimogyoró",
  "Szója",
  "Hal",
  "Rákfélék",
];
ALLERGENS.forEach((a) => {
  const l = document.createElement("label");
  l.className = "chip";
  const i = document.createElement("input");
  i.type = "checkbox";
  i.name = "allergens";
  i.value = a;
  const s = document.createElement("span");
  s.textContent = a;
  l.append(i, s);
  $("#allergens").append(l);
});
const form = $("#form"),
  F = form.elements,
  KEY = "ka-rsvp",
  sheet = $("#sheet");
let urlCode = "";
const sync = () => {
  $("#yes-only").style.display = F.attending.value === "yes" ? "grid" : "none";
  const tv = F.travel.value,
    car = tv === "Autó",
    ride = tv === "Fuvar kellene";
  $("#ride-box").style.display = car || ride ? "" : "none";
  $("#seats-f").style.display = car ? "" : "none";
  $("#ride-note").style.display = car || ride ? "" : "none";
  $("#ride-note").textContent = car
    ? "Ha van szabad helyed, szólunk, ha valakinek fuvar kell."
    : "Megpróbálunk találni valakit, aki a közeledből indul autóval.";
};
form.addEventListener("change", sync);
sync();
form.addEventListener("change", (e) => {
  if (e.target.name === "menu") Cast.menu(e.target.value, e.target.closest("label"));
});
function collect() {
  const yes = F.attending.value === "yes",
    r = {
      name: F.name.value.trim(),
      email: F.email.value.trim(),
      attending: yes,
      message: F.message.value.trim(),
    };
  if (yes)
    Object.assign(r, {
      plusOne: F.plusOne.value.trim(),
      menu: F.menu.value,
      allergens: [...form.querySelectorAll("input[name=allergens]:checked")].map((i) => i.value),
      dietNotes: F.dietNotes.value.trim(),
      travel: F.travel.value,
      seats:
        F.travel.value === "Autó" ? Math.max(0, Math.min(8, parseInt(F.seats.value, 10) || 0)) : 0,
      from: F.travel.value === "Tömegközlekedés" ? "" : F.from.value.trim(),
      needsRoom: F.needsRoom.checked,
      song: F.song.value.trim(),
    });
  return r;
}
function summaryText(r) {
  const L = [
    `${K.toUpperCase()} & ${A.toUpperCase()} ESKÜVŐ · VISSZAJELZÉS ${r.code}`,
    `Név: ${r.name}`,
    `E-mail: ${r.email}`,
    `Ott lesz: ${r.attending ? "IGEN" : "nem"}`,
  ];
  if (r.attending) {
    L.push(
      `Kísérő: ${r.plusOne || "—"}`,
      `Főétel: ${r.menu}`,
      `Allergiák: ${r.allergens && r.allergens.length ? r.allergens.join(", ") : "nincs"}`,
    );
    if (r.dietNotes) L.push(`A konyhának: ${r.dietNotes}`);
    L.push(`Érkezés: ${r.travel}`);
    if (r.travel === "Autó") L.push(`Szabad hely az autóban: ${r.seats || 0} fő`);
    if (r.from) L.push(`Indulás innen: ${r.from}`);
    L.push(`Szállás kell: ${r.needsRoom ? "igen" : "nem"}`);
    if (r.song) L.push(`Dal: ${r.song}`);
  }
  if (r.message) L.push(`Üzenet: ${r.message}`);
  return L.join("\n");
}
function fillDone(r) {
  $("#tk-status").textContent = r.sent ? "Elküldve" : "Még el kell küldened";
  $("#tk-title").innerHTML = r.attending
    ? "Köszönjük, <em>várunk!</em>"
    : "Hiányozni <em>fogsz</em>";
  $("#tk-code").textContent = r.code;
  $("#send-hint").textContent = r.sent
    ? "A visszajelzésed megérkezett hozzánk. E-mailben küldtünk egy linket, amivel később módosíthatod."
    : `Utolsó lépés: másold ki a visszajelzésed, és küldd el ${CONFIG.sendTo}.`;
  const dl = $("#tk-dl");
  dl.textContent = "";
  const rows = [
    ["Vendég", r.name],
    ["Válasz", r.attending ? "Ott leszek" : "Nem tudok eljönni"],
  ];
  if (r.attending) {
    if (r.plusOne) rows.push(["Kísérő", r.plusOne]);
    rows.push(
      ["Főétel", r.menu],
      ["Allergiák", r.allergens && r.allergens.length ? r.allergens.join(", ") : "Nincs"],
    );
  }
  rows.push(["Dátum", CONFIG.date], ["Helyszín", CONFIG.place]);
  rows.forEach(([k, v]) => {
    const dt = document.createElement("dt"),
      d = document.createElement("dd");
    dt.textContent = k;
    d.textContent = v;
    dl.append(dt, d);
  });
  $("#summary").textContent = summaryText(r);
  $("#summary").hidden = !!r.sent;
  $("#copy-btn").hidden = !!r.sent;
  $("#copy-msg").textContent = "";
}
function flipTo(showDone) {
  const swap = () => {
    $("#formwrap").hidden = showDone;
    $("#done").hidden = !showDone;
  };
  if (REDUCED || !sheet.animate) {
    swap();
    return;
  }
  sheet.animate([{ transform: "rotateY(0deg)" }, { transform: "rotateY(90deg) scale(.94)" }], {
    duration: 380,
    easing: "cubic-bezier(.5,0,1,.6)",
  }).onfinish = () => {
    swap();
    goTo($("#rsvp"));
    sheet.animate([{ transform: "rotateY(-90deg) scale(.94)" }, { transform: "rotateY(0deg)" }], {
      duration: 620,
      easing: "cubic-bezier(.1,.7,.2,1)",
    });
  };
}
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const err = $("#form-err");
  err.textContent = "";
  const r = collect();
  if (!r.name) {
    err.textContent = "Írd be a neved, hogy tudjuk, ki jön.";
    F.name.focus();
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)) {
    err.textContent = "Adj meg egy érvényes e-mail-címet, például nev@pelda.hu.";
    F.email.focus();
    return;
  }
  const prev = store.get(KEY),
    newCode = () =>
      `${CONFIG.code}-${Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "X")}`;
  r.code = urlCode || (prev && prev.code) || newCode();
  r.at = new Date().toISOString();
  r.sent = false;
  if (CONFIG.submitUrl) {
    const post = async () => {
      try {
        const res = await fetch(CONFIG.submitUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(r),
        });
        const j = await res.json().catch(() => null);
        return { ok: !!(res.ok && j && j.ok === true), error: j && j.error };
      } catch {
        return { ok: false };
      }
    };
    let out = await post();
    if (!out.ok && out.error === "code_taken") {
      r.code = newCode();
      urlCode = "";
      out = await post();
    }
    r.sent = out.ok;
  }
  store.set(KEY, r);
  fillDone(r);
  flipTo(true);
  if (r.attending) setTimeout(() => Cast.celebrate(), 1100);
});
$("#copy-btn").addEventListener("click", () => {
  const text = $("#summary").textContent,
    msg = $("#copy-msg");
  const fb = () => {
    const s = getSelection(),
      rg = document.createRange();
    rg.selectNodeContents($("#summary"));
    s.removeAllRanges();
    s.addRange(rg);
    msg.textContent = "Kijelöltük. Másold ki Ctrl+C vagy ⌘C billentyűvel.";
  };
  try {
    navigator.clipboard.writeText(text).then(() => {
      msg.textContent = "Kimásolva. Illeszd be egy üzenetbe, és küldd el a párnak.";
    }, fb);
  } catch {
    fb();
  }
});
function fillForm(r) {
  F.name.value = r.name;
  F.email.value = r.email;
  F.attending.value = r.attending ? "yes" : "no";
  if (r.attending) {
    F.plusOne.value = r.plusOne || "";
    if (r.menu) F.menu.value = r.menu;
    form
      .querySelectorAll("input[name=allergens]")
      .forEach((i) => (i.checked = (r.allergens || []).includes(i.value)));
    F.dietNotes.value = r.dietNotes || "";
    F.song.value = r.song || "";
    if (["Autó", "Tömegközlekedés", "Fuvar kellene"].includes(r.travel)) F.travel.value = r.travel;
    F.seats.value = r.seats || 0;
    F.from.value = r.from || "";
    F.needsRoom.checked = !!r.needsRoom;
  }
  F.message.value = r.message || "";
  sync();
}
$("#edit-btn").addEventListener("click", () => {
  const r = store.get(KEY);
  if (!r) return;
  fillForm(r);
  flipTo(false);
});
$("#new-btn").addEventListener("click", () => {
  store.del(KEY);
  form.reset();
  sync();
  flipTo(false);
});
{
  const saved = store.get(KEY);
  if (saved && saved.code && saved.name) {
    fillDone(saved);
    $("#formwrap").hidden = true;
    $("#done").hidden = false;
  }
}
/* szerkesztő link: ?k=KÓD – az e-mail-cím a második zár */
{
  const k = (new URLSearchParams(location.search).get("k") || "").toUpperCase();
  if (CONFIG.submitUrl && /^[A-Z0-9]{2,8}-[A-Z0-9]{4}$/.test(k)) {
    urlCode = k;
    $("#formwrap").hidden = false;
    $("#done").hidden = true;
    const note = document.createElement("p");
    note.className = "hint";
    note.id = "edit-note";
    note.setAttribute("aria-live", "polite");
    note.textContent = "A válaszod módosításához írd be az e-mail-címed, amivel visszajeleztél.";
    form.querySelector("fieldset legend").after(note);
    F.email.focus({ preventScroll: true });
    F.email.addEventListener("change", async () => {
      const em = F.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return;
      let j = null;
      try {
        const res = await fetch(
          `${CONFIG.submitUrl}${CONFIG.submitUrl.includes("?") ? "&" : "?"}k=${encodeURIComponent(k)}&e=${encodeURIComponent(em)}`,
        );
        j = await res.json();
      } catch {}
      if (j && j.ok && j.name !== undefined) {
        const r = Object.assign({}, j);
        delete r.ok;
        r.code = k;
        r.sent = true;
        store.set(KEY, r);
        fillForm(r);
        note.textContent = "Betöltöttük a korábbi válaszod. Módosítsd, majd küldd el újra.";
      } else note.textContent = "Ehhez az e-mail-címhez nem találtunk választ ezzel a kóddal.";
    });
  }
}
