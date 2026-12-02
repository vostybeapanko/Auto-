# Kniha auta – Škoda Octavia 1BU 8608

Jednoduchý přehled o autě: stav intervalů, servisní historie, kilometry a technické údaje.
Statická stránka bez buildu (HTML + CSS + JS), běží na GitHub Pages.

## Úpravy

Všechna data jsou v `data.js`.

- **Nový servis:** přidej řádek nahoru do pole `servis` (`d` = datum `RRRR-MM-DD`, `km`, `kde`, `kat`, `co`, `cena`).
- **Hotový úkon:** u příslušné položky v `intervaly` přepiš `posledni` a `km`.
- **Nová STK:** v `intervaly` nastav `posledni` a `dalsiDatum`.

Stavy (prošlé / brzy / v pořádku) se počítají automaticky podle dnešního data.

## Lokálně

Stačí otevřít `index.html` v prohlížeči.
