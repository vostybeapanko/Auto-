(function () {
  const A = window.AUTO;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  // --- odhad aktuálního tachometru: poslední známý stav + průměrný nájezd
  const isoToday = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  let saved = null;
  try {
    const raw = localStorage.getItem("auto-km");
    if (raw) { saved = raw.trim().startsWith("{") ? JSON.parse(raw) : { km: parseInt(raw, 10), d: A.datumKoupe }; }
  } catch (_) {}
  const known = [{ km: A.kmPriKoupi, d: A.datumKoupe, src: "koupě" }]
    .concat(A.servis.filter((x) => x.km != null && x.d.length === 10).map((x) => ({ km: x.km, d: x.d, src: "doklad" })));
  if (saved && saved.km && saved.d) known.push({ km: saved.km, d: saved.d, src: "zadáno" });
  const base = known.reduce((a, b) => (b.d > a.d || (b.d === a.d && b.km > a.km) ? b : a));
  const daysSince = Math.max(0, Math.round((today - new Date(base.d + "T00:00:00")) / 86400000));
  const curKm = Math.round((base.km + daysSince * (A.kmRocne || 30000) / 365) / 100) * 100;
  const kmOdhad = daysSince > 0;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const num = (n) => n.toLocaleString("cs-CZ");
  const parse = (d) => new Date((d.length === 7 ? d + "-01" : d) + "T00:00:00");
  const fmt = (d) => {
    if (typeof d === "string" && d.length === 7) { const x = parse(d); return `${x.getMonth() + 1}/${x.getFullYear()}`; }
    const x = typeof d === "string" ? parse(d) : d; return `${x.getDate()}. ${x.getMonth() + 1}. ${x.getFullYear()}`;
  };
  const addMonths = (d, m) => { const x = parse(d); x.setMonth(x.getMonth() + m); return x; };
  const daysTo = (d) => Math.round((d - today) / 86400000);

  // --- hlavička
  $("nazev").textContent = A.nazev;
  $("podtitul").textContent = A.podtitul;
  $("spz").textContent = A.spz;
  $("spz-mini").textContent = A.spz;

  // --- stav intervalů
  function stav(i) {
    if (!i.posledni) return { lvl: "warn", text: "Nedoloženo", next: "—" };
    let nextDate = i.dalsiDatum ? parse(i.dalsiDatum) : i.mesice ? addMonths(i.posledni, i.mesice) : null;
    const baseKm = i.km != null ? i.km : i.kmOdhad != null ? i.kmOdhad : null;
    const odhad = i.km == null && i.kmOdhad != null;
    let nextKm = baseKm != null && i.kmInterval ? baseKm + i.kmInterval : null;
    const parts = [];
    if (nextDate) parts.push(i.dalsiDatum ? fmt(i.dalsiDatum) : fmt(nextDate));
    if (nextKm) parts.push(`${odhad ? "≈ " : ""}${num(nextKm)} km`);
    if (!nextDate && !nextKm && i.kmInterval) parts.push(`+${num(i.kmInterval)} km`);
    const next = parts.length ? parts.join(" / ") : (i.pozn || "—");

    let lvl = "ok", text = "V pořádku";
    const dd = nextDate ? daysTo(nextDate) : null;
    const dk = nextKm ? nextKm - curKm : null;
    if ((dd !== null && dd < 0) || (dk !== null && dk <= 0)) {
      lvl = "bad";
      text = dd !== null && dd < 0 ? `Prošlé ${fmt(nextDate)}` : "Po termínu";
    } else if ((dd !== null && dd <= 60) || (dk !== null && dk <= 5000)) {
      lvl = "warn";
      text = dd !== null && dd <= 60 ? `Za ${dd} dní` : `Za ${num(dk)} km`;
    } else if (!nextDate && !nextKm) {
      lvl = "ok"; text = "Bez termínu";
    }
    return { lvl, text, next, nextKm, nextDate, odhad, dd };
  }
  const intervaly = A.intervaly.map((i) => ({ ...i, s: stav(i) }));

  // --- statistiky
  const firstReg = parse("2018-02-19");
  const years = Math.floor((today - firstReg) / (365.25 * 86400000));
  const stk = intervaly.find((i) => i.co.startsWith("STK"));
  const faktury = A.servis.filter((s) => s.cena);
  const sumCena = faktury.reduce((a, s) => a + s.cena, 0);
  const stats = [
    { label: "Najeto", value: `${kmOdhad ? "≈ " : ""}${num(curKm)} km`, sub: kmOdhad ? `odhad od ${fmt(base.d)} (${base.src})` : `zadáno ${fmt(base.d)}` },
    { label: "Stáří", value: `${years} let`, sub: "1. registrace 2/2018" },
    { label: "STK", value: stk.s.lvl === "bad" ? "Prošlá" : "Platná", sub: `platnost do ${fmt(stk.dalsiDatum)}`, cls: stk.s.lvl === "bad" ? "bad" : stk.s.lvl === "warn" ? "warn" : "" },
    { label: "Doložené náklady", value: `${num(sumCena)} Kč`, sub: `${faktury.length} faktur` }
  ];
  $("stats").innerHTML = stats.map((s) => `
    <div class="stat ${s.cls || ""}">
      <div class="label">${esc(s.label)}</div>
      <div class="value">${esc(s.value)}</div>
      <div class="sub">${esc(s.sub)}</div>
    </div>`).join("");

  // --- příští údržba (při kolika km / kdy)
  const planItems = intervaly
    .filter((i) => i.kratce && (i.s.nextKm || i.s.nextDate || !i.posledni))
    .map((i) => ({ i, key: i.s.lvl === "bad" ? -1 : (i.s.nextKm || curKm + Math.max(0, i.s.dd || 0) * 75) }))
    .sort((a, b) => a.key - b.key)
    .map(({ i }) => {
      const s = i.s;
      const main = !i.posledni ? "příští servis" : s.nextKm ? `${s.odhad ? "≈ " : ""}${num(Math.round(s.nextKm / 100) * 100)} km` : (i.dalsiDatum ? fmt(i.dalsiDatum) : fmt(s.nextDate));
      const sub = !i.posledni ? (i.pozn || "nedoloženo") : s.nextKm && s.nextDate ? `nebo ${i.dalsiDatum ? fmt(i.dalsiDatum) : fmt(s.nextDate)}` : s.nextKm ? `minule ${s.odhad ? "≈ " : ""}${num(i.km != null ? i.km : i.kmOdhad)} km` : `minule ${fmt(i.posledni)}`;
      const st = s.lvl === "bad" ? "už prošlé" : s.lvl === "warn" ? "brzy" : "v pořádku";
      return `<div class="plan-item"><div class="label">${esc(i.kratce)}</div><div class="value">${esc(main)}</div><div class="sub">${esc(sub)}</div><div class="plan-st ${s.lvl}"><span class="dot ${s.lvl}"></span>${st}</div></div>`;
    });
  $("plan").innerHTML = planItems.join("");
  const kmIn = $("km-input");
  kmIn.value = curKm;
  kmIn.addEventListener("change", () => {
    const v = parseInt(String(kmIn.value).replace(/\s/g, ""), 10);
    try { if (v && v >= A.kmPriKoupi) localStorage.setItem("auto-km", JSON.stringify({ km: v, d: isoToday() })); else localStorage.removeItem("auto-km"); } catch (_) {}
    location.reload();
  });

  // --- co řešit
  const rank = { bad: 0, warn: 1 };
  const alerts = intervaly
    .filter((i) => i.s.lvl === "bad" || i.s.lvl === "warn")
    .sort((a, b) => rank[a.s.lvl] - rank[b.s.lvl])
    .map((i) => `<li><span class="dot ${i.s.lvl}"></span><span><strong>${esc(i.co)}</strong> – ${esc(i.s.text.toLowerCase())}${i.posledni ? `, naposledy ${fmt(i.posledni)}` : ""}</span></li>`);
  const manual = (A.alerty || []).map((a) => ({ lvl: a.lvl, html: `<li><span class="dot ${a.lvl}"></span><span><strong>${esc(a.co)}</strong> – ${esc(a.text)}</span></li>` }));
  const bad = manual.filter((m) => m.lvl === "bad").map((m) => m.html);
  const warn = manual.filter((m) => m.lvl !== "bad").map((m) => m.html);
  const notes = A.pozor.map((p) => `<li><span class="dot"></span><span>${esc(p)}</span></li>`);
  const badAuto = alerts.filter((h) => h.includes("dot bad"));
  const warnAuto = alerts.filter((h) => !h.includes("dot bad"));
  $("alerts").innerHTML = badAuto.concat(bad, warn, warnAuto, notes).join("");

  // --- veřejné zdroje
  $("verejne").innerHTML = (A.verejne || []).map((v) => `
    <li>
      <div>
        <div class="s-name">${v.stav === "warn" || v.stav === "bad" || v.stav === "ok" ? `<span class="dot ${v.stav}"></span>` : ""}${esc(v.nazev)}</div>
        <div class="s-res">${esc(v.vysledek)}</div>
        <div class="s-desc">${esc(v.popis)}</div>
      </div>
      <a class="s-link" href="${esc(v.odkaz)}" target="_blank" rel="noopener">${esc(v.odkazText)} ↗</a>
    </li>`).join("");
  $("copy-vin").addEventListener("click", async (e) => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(A.vin); b.textContent = "VIN zkopírováno"; }
    catch (_) { b.textContent = A.vin; }
    setTimeout(() => { b.textContent = "Zkopírovat VIN"; }, 2000);
  });

  // --- graf kilometrů
  function chart() {
    const pts = A.servis.filter((s) => s.km != null).map((s) => ({ t: parse(s.d).getTime(), km: s.km, d: s.d, kde: s.kde })).sort((a, b) => a.t - b.t);
    const buy = { t: parse(A.datumKoupe).getTime(), km: A.kmPriKoupi, d: A.datumKoupe };
    const W = Math.max(320, $("chart").clientWidth || 760), H = W < 500 ? 220 : 260, L = 52, R = 12, T = 34, B = 30;
    const t0 = pts[0].t, t1 = buy.t;
    const maxKm = Math.ceil(buy.km / 100000) * 100000;
    const x = (t) => L + (t - t0) / (t1 - t0) * (W - L - R);
    const y = (v) => H - B - v / maxKm * (H - T - B);
    const path = pts.map((p, i) => `${i ? "L" : "M"}${x(p.t).toFixed(1)},${y(p.km).toFixed(1)}`).join(" ");
    const last = pts[pts.length - 1];
    let grid = "";
    for (let v = 0; v <= maxKm; v += 100000) {
      grid += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="c-grid"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" class="c-axis">${v / 1000} tis.</text>`;
    }
    let years = "";
    const step = W < 500 ? 2 : 1;
    for (let yr = parse(pts[0].d).getFullYear() + 1; yr <= parse(A.datumKoupe).getFullYear(); yr += step) {
      years += `<text x="${x(new Date(yr, 0, 1).getTime())}" y="${H - 8}" text-anchor="middle" class="c-axis">${yr}</text>`;
    }
    const dots = pts.map((p) => `<circle cx="${x(p.t)}" cy="${y(p.km)}" r="3.5" class="c-pt"><title>${fmt(p.d)}: ${num(p.km)} km – ${esc(p.kde)}</title></circle>`).join("");
    $("chart").innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Stav tachometru podle dokladů">
      ${grid}${years}
      <path d="${path}" fill="none" class="c-line" stroke-width="2"/>
      <line x1="${x(last.t)}" y1="${y(last.km)}" x2="${x(buy.t)}" y2="${y(buy.km)}" class="c-buy" stroke-width="2" stroke-dasharray="5 4"/>
      ${dots}
      <circle cx="${x(buy.t)}" cy="${y(buy.km)}" r="5" class="c-buy"><title>${fmt(buy.d)}: ${num(buy.km)} km – při koupi</title></circle>
      <text x="${x(buy.t) - 10}" y="${y(buy.km) - 10}" text-anchor="end" class="c-buy-text">${num(buy.km)} km při koupi</text>
    </svg>`;
    const perYear = Math.round(last.km / ((last.t - t0) / (365.25 * 86400000)));
    $("km-note").textContent = `průměr ${num(perYear)} km/rok`;
  }
  // --- kilometrová osa údržby
  function ruler() {
    const box = $("ruler");
    const items = intervaly.filter((i) => i.kratce && i.s.nextKm && i.osa !== false);
    if (!items.length) { box.innerHTML = ""; return; }
    const groups = [];
    items.forEach((i) => {
      const k = Math.round(i.s.nextKm / 100) * 100;
      const g = groups.find((g) => g.km === k);
      if (g) { g.names.push(i.kratce); if (rankLvl(i.s.lvl) < rankLvl(g.lvl)) g.lvl = i.s.lvl; g.odhad = g.odhad || i.s.odhad; }
      else groups.push({ km: k, names: [i.kratce], lvl: i.s.lvl, odhad: i.s.odhad });
    });
    groups.sort((a, b) => a.km - b.km);
    const W = Math.max(320, box.clientWidth || 900), L = 8, R = 8;
    const lo = Math.floor((Math.min(curKm, groups[0].km) - 4000) / 10000) * 10000;
    const hi = Math.ceil((Math.max(curKm, groups[groups.length - 1].km) + 4000) / 10000) * 10000;
    const x = (v) => L + (v - lo) / (hi - lo) * (W - L - R);
    const ty = 46, half = W < 500 ? 62 : 78;
    const clamp = (v) => Math.max(L + half, Math.min(W - R - half, v));
    let ticks = "";
    const tstep = W < 500 ? 20000 : 10000;
    for (let v = lo; v <= hi; v += tstep) ticks += `<text x="${x(v)}" y="${ty + 22}" text-anchor="${v === lo ? "start" : v === hi ? "end" : "middle"}" class="r-tick">${v / 1000} tis.</text>`;
    let lastX = -1e9, level = 0, maxLevel = 0;
    const marks = groups.map((g) => {
      const cx = x(g.km), lx = clamp(cx);
      level = lx - lastX < half * 2 + 6 ? level + 1 : 0;
      maxLevel = Math.max(maxLevel, level);
      lastX = lx;
      const ly = ty + 50 + level * 40;
      const name = g.names.join(" + ");
      return `<line x1="${cx}" x2="${cx}" y1="${ty + 8}" y2="${ly - 13}" class="r-stem"/>
        <circle cx="${cx}" cy="${ty}" r="8" class="r-ring"/><circle cx="${cx}" cy="${ty}" r="5" class="r-dot-${g.lvl}"><title>${esc(name)}: ${num(g.km)} km</title></circle>
        <text x="${lx}" y="${ly}" text-anchor="middle" class="r-lbl">${esc(name)}</text>
        <text x="${lx}" y="${ly + 16}" text-anchor="middle" class="r-sub">${g.odhad ? "≈ " : ""}${num(g.km)} km</text>`;
    }).join("");
    const H = ty + 50 + maxLevel * 40 + 24;
    const nx = x(curKm), chipW = 124, chipX = Math.max(L, Math.min(W - R - chipW, nx - chipW / 2));
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Kilometrová osa údržby">
      <line x1="${L}" x2="${W - R}" y1="${ty}" y2="${ty}" class="r-track" stroke-width="6" stroke-linecap="round"/>
      <line x1="${L}" x2="${nx}" y1="${ty}" y2="${ty}" class="r-done" stroke-width="6" stroke-linecap="round"/>
      ${ticks}
      <rect x="${chipX}" y="2" width="${chipW}" height="24" rx="12" class="r-now"/>
      <text x="${chipX + chipW / 2}" y="18.5" text-anchor="middle" class="r-now-text">Teď ${kmOdhad ? "≈ " : ""}${num(curKm)} km</text>
      <line x1="${nx}" x2="${nx}" y1="26" y2="${ty}" class="r-now" stroke="currentColor" style="stroke:var(--text)" stroke-width="2"/>
      ${marks}
    </svg>`;
  }
  function rankLvl(l) { return l === "bad" ? 0 : l === "warn" ? 1 : 2; }
  function redraw() { chart(); ruler(); }
  redraw();
  let rz; window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(redraw, 150); });

  // --- servisní historie
  const KAT = [["vse", "Vše"], ["olej", "Olej"], ["dsg", "DSG"], ["brzdy", "Brzdy"], ["rozvody", "Rozvody"], ["oprava", "Opravy"], ["pneu", "Pneu"], ["stk", "STK"]];
  let active = "vse";
  function renderTimeline() {
    const rows = A.servis.filter((s) => active === "vse" || s.kat.includes(active));
    $("timeline").innerHTML = rows.map((s) => `
      <li>
        <div class="t-left"><div class="t-date">${fmt(s.d)}</div><div class="t-km">${s.km != null ? num(s.km) + " km" : "km neuvedeno"}</div></div>
        <div class="t-body"><div class="t-what">${esc(s.co)}</div><div class="t-where">${esc(s.kde)}</div></div>
        <div class="t-price">${s.cena ? num(s.cena) + " Kč" : ""}</div>
      </li>`).join("");
    $("servis-sum").textContent = `${rows.length} ${rows.length === 1 ? "záznam" : rows.length < 5 ? "záznamy" : "záznamů"}`;
    [...$("filters").children].forEach((b) => b.setAttribute("aria-selected", b.dataset.k === active));
  }
  $("filters").innerHTML = KAT.map(([k, l]) => `<button type="button" role="tab" data-k="${k}">${l}</button>`).join("");
  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    active = b.dataset.k;
    renderTimeline();
  });
  renderTimeline();

  // --- intervaly
  $("intervaly").querySelector("tbody").innerHTML = intervaly.map((i) => `
    <tr>
      <td>${esc(i.co)}${i.zdroj ? `<div class="muted small">${esc(i.zdroj)}</div>` : ""}</td>
      <td>${i.posledni ? fmt(i.posledni) + (i.km != null ? `<div class="muted small">${num(i.km)} km</div>` : "") : '<span class="muted">—</span>'}</td>
      <td>${esc(i.s.next)}</td>
      <td><span class="status"><span class="dot ${i.s.lvl}"></span>${esc(i.s.text)}</span></td>
    </tr>`).join("");

  // --- technika a vlastníci
  $("vybava").innerHTML = (A.vybava || []).map((v) => `<li>${esc(v)}</li>`).join("");
  $("technika").innerHTML = A.technika.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("");
  $("vlastnici").innerHTML = A.vlastnici.map((o) => `
    <li><div class="o-when">${esc(o.obdobi)}</div><div class="o-who">${esc(o.kdo)}</div><div class="o-note">${esc(o.pozn)}</div></li>`).join("");
})();
