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
    ["Převodovka", "DSG DQ250, 6 stupňů (SYV), olej 5,2 l"],
    ["Servisní režim", "LongLife QI6 – 30 000 km / 2 roky"],
    ["Motorový olej", "VW 507 00, 4,7 l"],
    ["Emise", "Euro 6, CO₂ 119 g/km"],
    ["Spotřeba NEDC", "5,3 / 4,2 / 4,6 l/100 km"],
    ["Max. rychlost", "213 km/h"],
    ["Rozměry", "4 667 × 1 814 × 1 455 mm"],
    ["Hmotnost", "1 374 kg provozní, 1 944 kg max."],
    ["Přívěs", "1 600 kg brzděný, 680 kg nebrzděný"],
    ["Kola z výroby", "ALU TRIUS 7J×17, 225/45 R17 91W"],
    ["Baterie z výroby", "70 Ah, 420 A"],
    ["Výbava", "Style PLUS"],
    ["Doklady", "TP UI681046, ORV UAT100256"]
  ],

  vlastnici: [
    { obdobi: "2/2018 – 12/2024", kdo: "Notino s.r.o., Brno", pozn: "firemní auto; 11/2024 inzerováno za 276 064 Kč" },
    { obdobi: "12/2024 – 10/2026", kdo: "Soukromý majitel", pozn: "servis Újezd u Brna" },
    { obdobi: "od 10/2026", kdo: "Jakub Vostal", pozn: "kupní cena 213 000 Kč" }
  ],

  // interval: měsíce a/nebo km od posledního provedení
  // Průměrný roční nájezd pro odhad tachometru
  kmRocne: 30000,

  // Intervaly podle researche 12/2026 (praxe pro EA288 CRMB + DQ250; v `zdroj` oficiální údaj Škody)
  // osa: false = nezobrazovat na kilometrové ose
  intervaly: [
    { co: "STK + emise", kratce: "STK", posledni: "2026-02", km: 242681, dalsiDatum: "2028-02", zdroj: "zákon: 2 roky", pozn: "dle carVertical; přesný den ověřit v ORV" },
    { co: "Brzdová kapalina", kratce: "Brzdová kapalina", posledni: "2024-11-21", km: 214060, mesice: 24, zdroj: "Škoda: 2 roky" },
    { co: "Olej DSG DQ250 + filtr, adaptace", kratce: "Olej DSG", posledni: "2025-04-25", km: 221708, kmInterval: 45000, zdroj: "Škoda: 60 000 km; praxe 40–50 tis." },
    { co: "Motorový olej + filtr (VW 507 00)", kratce: "Olej + filtr", posledni: "2026-12-04", km: null, kmOdhad: 263000, mesice: 12, kmInterval: 15000, zdroj: "Škoda QI4: 15 000 km / 1 rok (LongLife až 30 000 / 2 roky)" },
    { co: "Kabinový (pylový) filtr", kratce: "Kabinový filtr", posledni: "2026-12-04", km: null, mesice: 12, zdroj: "Škoda: 2 roky; praxe ročně" },
    { co: "Palivový filtr", kratce: "Palivový filtr", posledni: "2026-12-04", km: null, kmOdhad: 263000, kmInterval: 60000, zdroj: "Škoda: 90 000 km; praxe 30–60 tis." },
    { co: "Vzduchový filtr", kratce: "Vzduchový filtr", posledni: "2026-12-04", km: null, kmOdhad: 263000, kmInterval: 60000, mesice: 72, zdroj: "Škoda: 90 000 km / 6 let" },
    { co: "Diagnostika: popel v DPF, EGR, korekce vstřiků, žhavicí svíčky", kratce: "Diagnostika DPF", posledni: null, pozn: "udělat při příštím servisu, pak každých 30 000 km", zdroj: "Škoda: kontrola DPF od 180 000 km každých 30 000 km" },
    { co: "Rozvody + vodní pumpa", kratce: "Rozvody", osa: false, posledni: "2026-12-04", km: null, kmOdhad: 263000, kmInterval: 150000, mesice: 60, zdroj: "Škoda: 210 000 km; servisy 120–150 tis. / 5–6 let", pozn: "předtím 10/2022 při 160 537 km" },
    { co: "Drážkový řemen", posledni: "2026-12-04", km: null, kmOdhad: 263000, kmInterval: 150000, mesice: 60, zdroj: "Škoda: jen kontrola; měnit s rozvody" },
    { co: "Řemen čerpadla (olejového?)", posledni: "2026-12-04", km: null, kmOdhad: 263000, kmInterval: 150000, mesice: 60, zdroj: "mokrý řemen olejového čerpadla EA288, měnit s rozvody", pozn: "na účtu „řemen čerpadlo“ – ověřit u servisu" },
    { co: "Chladicí kapalina", posledni: "2026-12-04", km: null, mesice: 60, zdroj: "Škoda: jen kontrola; měnit s rozvody", pozn: "hladinu kontrolovat měsíčně" },
    { co: "Zadní brzdy", posledni: "2025-04-25", km: 221708, pozn: "podle opotřebení" },
    { co: "Přední brzdy", posledni: null, pozn: "výměna nedoložena" },
    { co: "12V baterie", posledni: null, pozn: "výměna nedoložena" },
    { co: "Dezinfekce klimatizace", posledni: "2021-04-16", km: 115180, mesice: 12 }
  ],

  servis: [
    { d: "2026-12-04", km: null, kde: "Díly: Truck Motor Třebíč, faktura 264113009 z 1. 12. 2026", kat: ["olej"], co: "Palivový filtr Bosch 1 457 070 014 (431 Kč), vzduchový filtr Bosch F 026 400 287 (217 Kč), kabinový filtr Bosch 0 986 628 630 (294 Kč); ceny s DPH, jen kusy pro Octavii", cena: 942 },
    { d: "2026-12-04", km: null, kde: "Servis (ruční účet, cena s DPH)", kat: ["olej", "rozvody"], co: "Rozvodová sada 8 100, řemen čerpadla 1 000, drážkový řemen 380, olej 2 430, olejový filtr 390, chladicí kapalina (Fridex) 450, práce 5 400", cena: 18150 },
    { d: "2026-07", km: 252530, kde: "Záznam km (carVertical)", kat: ["km"], co: "Poslední veřejný záznam tachometru před koupí", cena: null },
    { d: "2026-02", km: 242681, kde: "STK (carVertical)", kat: ["stk"], co: "STK úspěšně, platnost tedy do 2/2028", cena: null },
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
    { d: "2021-05", km: null, kde: "Pojistná událost (carVertical)", kat: ["oprava"], co: "Poškození čelního skla, odhad opravy 5–10 tis. Kč (2 % hodnoty vozu)", cena: null },
    { d: "2021-04-16", km: 115180, kde: "Autos Kunštát", kat: ["olej", "dsg", "brzdy", "prohlidka"], co: "Servis 120 tis.: olej, pylový filtr, olej DSG, brzdová kapalina, dezinfekce klimatizace, vrzání přední nápravy", cena: 14671 },
    { d: "2020-11-09", km: 104826, kde: "Autos Kunštát", kat: ["olej", "oprava"], co: "Výměna oleje 0W-30, nefunkční spínač 5. dveří (objednán díl)", cena: 4897 },
    { d: "2020-05-21", km: 86715, kde: "Autos Kunštát", kat: ["olej", "prohlidka"], co: "Servis 90 tis.: olej, vzduchový a palivový filtr", cena: null },
    { d: "2019-07-29", km: 56612, kde: "Autos Kunštát", kat: ["olej", "dsg", "prohlidka"], co: "Servis 60 tis.: olej, pylový filtr, olej DSG, rozšířená prohlídka", cena: null },
    { d: "2018-10-29", km: 28041, kde: "Auto-Spektrum, Brno-Slatina", kat: ["olej"], co: "Servis po 30 tis. km, odhad lakování lemu levého zadního blatníku", cena: null },
    { d: "2018-02-08", km: 0, kde: "Škoda partner", kat: ["prohlidka"], co: "Předprodejní prohlídka", cena: null }
  ],

  // Ručně sledované body pro "Co řešit" (lvl: bad | warn)
  alerty: [
    { lvl: "warn", co: "Svolávací akce – šroub řízení", text: "Octavie 2014–2024, výměna zdarma; ověřit VIN v autorizovaném servisu" },
    { lvl: "warn", co: "Ověřit u servisu", text: "obsahovala rozvodová sada vodní pumpu? Je „řemen čerpadlo“ mokrý řemen olejového čerpadla?" }
  ],

  // Veřejné zdroje podle VIN / SPZ
  verejne: [
    {
      nazev: "carVertical – report z 25. 10. 2026",
      stav: "ok",
      vysledek: "Skóre 82/100. Bez krádeže (8 zemí), bez taxi/půjčovny, bez právních vad, 17 záznamů km bez známek stočení.",
      popis: "Jediná škoda 05/2021: čelní sklo, oprava 5–10 tis. Kč. Změna vlastníka 2/2018 a 12/2024, inzerce 11/2024. Ojeté 83 % doby běžně (600–3 000 km/měsíc).",
      odkaz: "https://www.carvertical.com/cz/provereni-vin",
      odkazText: "carvertical.com"
    },
    {
      nazev: "Tržní cena (carVertical)",
      stav: "ok",
      vysledek: "2026: průměr 274 217 Kč, rozpětí 184 225 – 369 154 Kč. Koupeno za 213 000 Kč.",
      popis: "Odhad na 2027: 259 764 Kč, na 2028: 219 721 Kč. Podobné vozy se prodávají zhruba do 11 dní.",
      odkaz: "https://www.carvertical.com/cz/provereni-vin",
      odkazText: "carvertical.com"
    },
    {
      nazev: "Svolávací akce Škoda – šroub řízení",
      stav: "warn",
      vysledek: "Auto (2018) spadá do rozmezí 2014–2024. Report carVertical akci neuvádí; zda se týká přímo tohoto VIN, nevíme.",
      popis: "Od 16. 11. 2026 Škoda zdarma mění upevňovací šroub převodky řízení, který může zkorodovat. Podle VIN to zdarma ověří autorizovaný servis Škoda.",
      odkaz: "https://www.ceskenoviny.cz/zpravy/2882599",
      odkazText: "Zpráva ČTK"
    },
    {
      nazev: "Kontrola tachometru (Ministerstvo dopravy)",
      stav: "info",
      vysledek: "Měly by tam být STK 2/2024 (198 131 km) a 2/2026 (242 681 km).",
      popis: "Stavy km ze všech STK a měření emisí. Zdarma, zadává se VIN a opisuje kód z obrázku.",
      odkaz: "https://www.kontrolatachometru.cz/",
      odkazText: "kontrolatachometru.cz"
    },
    {
      nazev: "Registr vozidel – Datová kostka",
      stav: "info",
      vysledek: "Ověřit přesné datum platnosti STK (podle carVertical 2/2026 → 2/2028).",
      popis: "Veřejné údaje z Registru silničních vozidel podle VIN: technika, registrace, platnost technické prohlídky.",
      odkaz: "https://www.dataovozidlech.cz/",
      odkazText: "dataovozidlech.cz"
    },
    {
      nazev: "Pátrání po vozidlech (Policie ČR)",
      stav: "info",
      vysledek: "carVertical nic nenašel; oficiální ověření zdarma podle VIN nebo SPZ.",
      popis: "Databáze vozidel a značek, jejichž odcizení bylo nahlášeno policii.",
      odkaz: "https://policie.gov.cz/patrani-vozidla/default.aspx",
      odkazText: "policie.gov.cz"
    }
  ],

  // Výbava podle výrobních kódů (carVertical)
  vybava: [
    "Navigace Amundsen, SmartLink+, Bluetooth s hlasovým ovládáním",
    "KESSY – bezklíčové odemykání a startování, alarm",
    "LED světlomety s AFS, Auto Light Assist, mlhovky s Corner",
    "Climatronic dvouzónový, vyhřívané čelní sklo",
    "Vyhřívaná přední sedadla, bederní opěrky",
    "Parkovací senzory vpředu i vzadu, zadní kamera",
    "Tempomat, Hill Hold, XDS+, Servotronic, kontrola tlaku v pneu",
    "Elektricky sklopná, vyhřívaná a stmívací zrcátka, stmívací vnitřní zrcátko",
    "Dešťový senzor, ostřikovače světlometů, střešní ližiny",
    "Elektrické otevírání pátých dveří, dálkové sklápění opěradel z kufru",
    "Kolenní airbagy řidiče i spolujezdce, hlavové airbagy",
    "Balíček Sunset (tónovaná okna), Chrome, sportovní nárazníky"
  ],

  pozor: [
    "Chladicí kapalina – hladinu kontrolovat jednou měsíčně; úbytek bez stopy = chladič EGR nebo vodní pumpa.",
    "Motorový olej – zapisovat dolitý olej; nad ~1 l / 3–5 tis. km řešit.",
    "Olej pod vanou – najít zdroj (zmíněno při koupi).",
    "Lak zadních pravých dveří – známá vada z koupě.",
    "Spínač 5. dveří – v 11/2020 nefunkční, vyzkoušet.",
    "Kuna – v 11/2021 okousaná hadice, ověřit odpuzovač."
  ]
};
