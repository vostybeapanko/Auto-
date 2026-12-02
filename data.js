// Data auta. Nový servis = přidej řádek do `servis` (nejnovější nahoru).
// kat: olej | dsg | brzdy | rozvody | stk | pneu | oprava | prohlidka
window.AUTO = {
  nazev: "Škoda Octavia Combi",
  podtitul: "2.0 TDI 110 kW · DSG · Style · 2018",
  spz: "1BU 8608",
  vin: "TMBJJ7NE0J0267333",
  kmPriKoupi: 263000,
  datumKoupe: "2026-10-25",

  technika: [
    ["VIN", "TMBJJ7NE0J0267333"],
    ["Model", "Octavia III Combi facelift (5E548C), Style"],
    ["První registrace", "19. 2. 2018"],
    ["Barva", "Stříbrná Brilliant metalíza (8E8E)"],
    ["Motor", "2.0 TDI CRMB, 1 968 cm³, 110 kW / 3 500 ot."],
    ["Převodovka", "DSG 6st. (SYV), olej 5,2 l"],
    ["Motorový olej", "VW 507 00, 4,7 l"],
    ["Emise", "Euro 6, CO₂ 119 g/km"],
    ["Spotřeba NEDC", "5,3 / 4,2 / 4,6 l/100 km"],
    ["Max. rychlost", "213 km/h"],
    ["Rozměry", "4 667 × 1 814 × 1 455 mm"],
    ["Hmotnost", "1 374 kg provozní, 1 944 kg max."],
    ["Přívěs", "1 600 kg brzděný, 680 kg nebrzděný"],
    ["Pneu", "205/55 R16, povoleno i 225/45 R17"],
    ["Výbava", "Zpětná kamera, rádio"],
    ["Doklady", "TP UI681046, ORV UAT100256"]
  ],

  vlastnici: [
    { obdobi: "2018 – 2024", kdo: "Notino s.r.o., Brno", pozn: "firemní auto" },
    { obdobi: "2025", kdo: "Soukromý majitel", pozn: "servis Újezd u Brna" },
    { obdobi: "od 10/2026", kdo: "Jakub Vostal", pozn: "kupní cena 213 000 Kč" }
  ],

  // interval: měsíce a/nebo km od posledního provedení
  intervaly: [
    { co: "STK + emise", posledni: "2024-02-22", km: 198131, dalsiDatum: "2026-02-22" },
    { co: "Brzdová kapalina", posledni: "2024-11-21", km: 214060, mesice: 24 },
    { co: "Motorový olej + filtr", posledni: "2025-10-27", km: null, mesice: 12, kmInterval: 15000 },
    { co: "Olej DSG + filtr", posledni: "2025-04-25", km: 221708, kmInterval: 60000 },
    { co: "Palivový filtr", posledni: "2025-04-25", km: 221708, kmInterval: 60000 },
    { co: "Vzduchový a kabinový filtr", posledni: "2025-10-27", km: null, mesice: 12 },
    { co: "Rozvody + vodní pumpa", posledni: "2022-10-20", km: 160537, pozn: "interval ověřit dle VIN" },
    { co: "Zadní brzdy", posledni: "2025-04-25", km: 221708, pozn: "podle opotřebení" },
    { co: "Přední brzdy", posledni: null, pozn: "výměna nedoložena" },
    { co: "12V baterie", posledni: null, pozn: "výměna nedoložena" },
    { co: "Dezinfekce klimatizace", posledni: "2021-04-16", km: 115180, mesice: 12 }
  ],

  servis: [
    { d: "2025-10-27", km: null, kde: "Pavel Diviš, Újezd u Brna", kat: ["olej"], co: "Olej Mobil 5W-30, olejový, vzduchový a kabinový filtr, diagnostika, přezutí", cena: 6426 },
    { d: "2025-04-25", km: 221708, kde: "Pavel Diviš, Újezd u Brna", kat: ["olej", "dsg", "brzdy", "oprava"], co: "Olej a všechny filtry vč. palivového, olej DSG, hlavní silentblok motoru, zadní kotouče a destičky, přezutí", cena: 25855 },
    { d: "2024-12-23", km: null, kde: "Pneuservis A, Brno", kat: ["pneu"], co: "4× zimní Riken Snow 225/45 R17 94V, přezutí na ALU 17\"", cena: 8481 },
    { d: "2024-11-21", km: 214060, kde: "VISTA car, Hodonín", kat: ["olej", "brzdy"], co: "Výměna oleje, pylový filtr, brzdová kapalina", cena: null },
    { d: "2024-02-26", km: 198184, kde: "Nezávislý servis", kat: ["olej"], co: "Prohlídka s výměnou oleje", cena: null },
    { d: "2024-02-22", km: 198131, kde: "STK Brno-Přízřenice", kat: ["stk"], co: "STK + emise, 0 závad, kouřivost 0,00", cena: null },
    { d: "2023-09-07", km: 184743, kde: "Nezávislý servis", kat: ["olej"], co: "Výměna oleje", cena: null },
    { d: "2023-01-11", km: 170050, kde: "Nezávislý servis", kat: ["olej", "dsg", "brzdy", "prohlidka"], co: "Olej, pylový, vzduchový a palivový filtr, olej DSG, brzdová kapalina, rozšířená prohlídka", cena: null },
    { d: "2022-10-20", km: 160537, kde: "Auto Bobrava, Modřice", kat: ["rozvody"], co: "Rozvody INA, vodní pumpa, drážkový řemen Continental, chladicí kapalina G12", cena: 13547 },
    { d: "2022-08-17", km: 156024, kde: "Nezávislý servis", kat: ["olej"], co: "Výměna oleje", cena: null },
    { d: "2021-12-21", km: 141935, kde: "Nezávislý servis", kat: ["olej"], co: "Prohlídka s výměnou oleje, pylový filtr", cena: null },
    { d: "2021-11-19", km: 138259, kde: "Auto Bobrava, Modřice", kat: ["oprava"], co: "Podtlaková hadice okousaná kunou, odpuzovač hlodavců, žárovka H7", cena: 2623 },
    { d: "2021-10-18", km: 132947, kde: "Auto Bobrava, Modřice", kat: ["olej"], co: "Olej Total 5W-30 + filtr, baterie v klíči", cena: 3708 },
    { d: "2021-04-16", km: 115180, kde: "Autos Kunštát", kat: ["olej", "dsg", "brzdy", "prohlidka"], co: "Servis 120 tis.: olej, pylový filtr, olej DSG, brzdová kapalina, dezinfekce klimatizace, vrzání přední nápravy", cena: 14671 },
    { d: "2020-11-09", km: 104826, kde: "Autos Kunštát", kat: ["olej", "oprava"], co: "Výměna oleje 0W-30, nefunkční spínač 5. dveří (objednán díl)", cena: 4897 },
    { d: "2020-05-21", km: 86715, kde: "Autos Kunštát", kat: ["olej", "prohlidka"], co: "Servis 90 tis.: olej, vzduchový a palivový filtr", cena: null },
    { d: "2019-07-29", km: 56612, kde: "Autos Kunštát", kat: ["olej", "dsg", "prohlidka"], co: "Servis 60 tis.: olej, pylový filtr, olej DSG, rozšířená prohlídka", cena: null },
    { d: "2018-10-29", km: 28041, kde: "Auto-Spektrum, Brno-Slatina", kat: ["olej"], co: "Servis po 30 tis. km, odhad lakování lemu levého zadního blatníku", cena: null },
    { d: "2018-02-08", km: 0, kde: "Škoda partner", kat: ["prohlidka"], co: "Předprodejní prohlídka", cena: null }
  ],

  pozor: [
    "Olej pod vanou – najít zdroj (zmíněno při koupi).",
    "Lak zadních pravých dveří – známá vada z koupě.",
    "Spínač 5. dveří – v 11/2020 nefunkční, vyzkoušet.",
    "Kuna – v 11/2021 okousaná hadice, ověřit odpuzovač."
  ]
};
