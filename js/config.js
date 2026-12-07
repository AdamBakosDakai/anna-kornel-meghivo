/* ============ MINDEN ADAT ITT SZERKESZTHETŐ ============ */
const CONFIG = {
  couple: ["Anna", "Kornél"],
  date: "2027. szeptember", // TODO: pontos nap, pl. "2027. szeptember 18."
  dateLong: "2027 szeptemberében",
  dateExact: false, // állítsd true-ra, ha megvan a pontos nap
  countdownTo: "2027-09-01T00:00:00+02:00", // TODO: a szertartás pontos időpontja
  year: "2027",
  month: "szeptember",
  place: "Csillagfény Bár",
  placeNote: "Vízparti helyszín",
  rsvpBy: "2027. május 1.", // TODO: visszajelzési határidő
  dress: "Elegáns",
  dressNote: "Olyan cipőben gyere, amiben táncolni is tudsz.",
  schedule: [
    // TODO: valódi időpontok
    ["15:00", "Szertartás"],
    ["16:00", "Koccintás és csoportkép"],
    ["18:30", "Vacsora"],
    ["21:00", "Torta"],
    ["21:30", "Megnyílik a táncparkett"],
  ],
  scheduleFinal: false,
  code: "KA27",
  submitUrl: "", // a visszajelzés-háttér címe; üresen az űrlap csak helyben ment
  sendTo: "Annának vagy Kornélnak",
  // Zene: ha üres, a böngésző játssza Pachelbel D-dúr kánonját (közkincs).
  // Saját felvételhez adj meg egy mp3 útvonalat, pl. "zene.mp3".
  musicUrl: "",
  softAnimals: true, // a macska és a kutya tompított színei; false = eredeti színek
};
/* ====================================================== */
