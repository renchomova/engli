# Engli – angličtina každý deň

Statická PWA na učenie angličtiny (bez backendu, bez závislostí). Funguje offline, ukladá pokrok len v zariadení (localStorage) a dá sa nainštalovať na plochu iPhonu ako appka.

**Live:** https://renchomova.github.io/engli/ · **Repo:** https://github.com/renchomova/engli

## Obsah

| Sekcia | Čo obsahuje |
|---|---|
| **Slovíčka** | 16 tém, 199 slovíčok (A1–C1) vrátane **Business English** (korporátna slovná zásoba) – slovenský preklad, slovný druh, príkladová veta. Režimy: **Kartičky** (SRS opakovanie), **Kvíz** (EN → SK, 4 možnosti), **Písanie** (SK → EN). |
| **Gramatika** | 17 tém, 102 otázok (A1–C1). Tri typy cvičení: **výber možnosti**, **doplnenie slova**, **skladanie vety** z tokenov. Po každej odpovedi vysvetlenie po slovensky; téma má zhrnuté pravidlo. |
| **Časy** | 9 kariet časov (present simple/continuous, present perfect (continuous), past simple/continuous/perfect, will, going to) s vysvetlením *kedy*, signálnymi slovami, tvarom, príkladom a častou chybou. **Rozhodovačka** (34 otázok: 26 viet na doplnenie + 8 situácií SK → EN veta) trénuje výber správneho času. **Rozprávanie** (30 drilov: povedz nahlas po anglicky → vzorová odpoveď + TTS, vlastný SRS). Vizuálne porovnanie „Jeden nápad, štyri časy“. |
| **Frázy** | 14 situácií, 112 fráz (A2–B2) vrátane **Korporátnej hovorovej angličtiny, Prezentácií a čísel a Pracovného pohovoru** – preklad, tipy, hlasné čítanie (Prehrať / Pomaly / Prehrať celú sadu). |
| **Počúvanie** | 2 režimy nad frázami: **Výber významu** (vypočuj vetu → vyber preklad) a **Diktát** (vypočuj → napíš vetu). Hlas číta prehliadač (Web Speech API, en-US). |
| **Denný mix** | 10 otázok: 4× slovíčka (prednostne tie, ktoré sú na opakovanie) + 3× gramatika/časy (prednostne chyby) + 3× počúvanie. |
| **Prehľad** | Séria dní (streak), celkové XP, 14-dňový graf aktivity, pokrok po sekciách (vrátane rozprávania), presnosť vo cvičeniach, precvičenie chýb, nastavenia (denný cieľ 30/50/80 XP, rýchlosť hlasu, reset pokroku). |

**Úrovne:** A1, A2, B1, B2, C1 alebo „Všetky úrovne“ – prepína sa v hlavičke (uložené v pokroku). Filtrujú sa slovíčka, gramatika, frázy, otázky na časy, rozprávanie aj denný mix. Karty časov sú vždy všetky (referencia); ak pre úroveň nie sú otázky/drily, časy a rozprávanie sa doplnia z ostatných úrovní. Pre C1 nie sú frázy (počúvanie sa automaticky vypne).

## Ako to funguje

- **Čistý statický web** – `web/index.html` + `style.css` + `app.js` + 4 dátové súbory. Žiadny build, žiadne knižnice.
- **Routing** – hash (`#/`, `#/slovicka`, `#/slovicka/0`, `#/gramatika/0`, `#/casy`, `#/frazy/0`, `#/pocuvanie`, `#/prehlad`, `#/session`).
- **SRS (kartičky)** – box 0–7, intervaly `0, 1, 2, 4, 7, 15, 30, 60` dní. Správne → box +1, neviem → box 0 a karta sa vráti na koniec cvičenia. „Zvládnutá“ karta = box ≥ 3. Kartička sa ukladá kľúčom `w:<slug(en)>`; rozprávací dril `s:<id>` (rovnaký SRS, uložené v `speak`).
- **XP** – kartička „viem“ +5 („neviem“ +1), kvíz/písanie/gramatika/rozhodovačka +10, diktát +15, rozprávanie „vedel/a“ +10 („ešte nie“ +2). Denný cieľ = 30/50/80 XP (default 50). Séria dní sa počíta, ak je deň splnený; dnešný nesplnený deň sériu nepretrhne, kým neuplynie.
- **Štatistiky** – `days` (XP po dňoch), `srs` (karty), `gstat` (správne/chyby na otázku; gramatika aj `tq:<id>` otázky z časov), `gdone` (najlepší výsledok témy), `heard` (vypočuté frázy), `speak` (rozprávacie drily).
- **Klávesnica v cvičení** – `1–4` výber možnosti, `Enter` skontrolovať / ďalej, `medzerník` otočiť kartičku, `Esc` ukončiť cvičenie.
- **Offline** – service worker `sw.js` (network-first s obídením HTTP cache, fallback na cache). **Pri každej zmene webu zvyš `CACHE` v `sw.js`** (napr. `engli-v2` → `engli-v3`), inak by staré cache mohli prežiť.
- **Téma** – svetlá/tmavá podľa `prefers-color-scheme`, rešpektuje `prefers-reduced-motion`, safe-area insets pre iPhone, dotykové ciele ≥ 44 px.
- **PWA** – `manifest.webmanifest` (ikony 192/512/maskable, shortcuts na Slovíčka/Gramatiku/Počúvanie), `apple-touch-icon.png`, `icon.svg`, `og.png` (1200×630).

## Štruktúra

```
engli/
├─ .github/workflows/pages.yml   # deploy web/ na GitHub Pages pri pushi
├─ publish.sh                    # create repo + push + zapnutie Pages
├─ web/
│  ├─ index.html                 # shell, hlavička (séria + úroveň), spodná navigácia
│  ├─ style.css                  # tokeny, komponenty, responzivita, tmavá téma
│  ├─ app.js                     # router, views, SRS, XP, session engine, TTS
│  ├─ data-vocab.js              # 16 tém / 199 slovíčok (vrát. Business English)
│  ├─ data-grammar.js            # 17 tém / 102 otázok
│  ├─ data-phrases.js            # 14 situácií / 112 fráz (vrát. korporátnych)
│  ├─ data-tenses.js             # 9 časov / 34 otázok / 30 rozprávacích drilov / kontrast
│  ├─ sw.js                      # service worker (CACHE = 'engli-v2')
│  ├─ manifest.webmanifest
│  ├─ icon.svg / icon-192.png / icon-512.png / icon-maskable-512.png / apple-touch-icon.png / og.png
└─ README.md
```

## Formát dát

**`data-vocab.js`**

```js
ENG_DATA.vocabTopics = [{ name: "Základy", emoji: "👋", desc: "…" }, …];
ENG_DATA.vocab = [
  { topic: "Základy", level: "A1", en: "house", sk: "dom", pos: "n.", ex: "We live in a small house near the park." },
  …
];
```
`level` ∈ A1..C1, `topic` sa musí zhodovať s `vocabTopics.name`, `en` musí byť unikátne (tvorí kľúč SRS).

**`data-grammar.js`**

```js
ENG_DATA.grammar = [{
  id: "present-simple", title: "Present simple", level: "A1", rule: "…",
  questions: [
    { type: "choice", q: "She ___ to school every morning.", options: ["go","goes","going","went"], answer: 1, why: "…" },
    { type: "fill",   q: "My brother ___ TV in the morning.", hint: "not / watch", accept: ["doesn't watch", "does not watch"], why: "…" },
    { type: "order",  sk: "Každú sobotu upratujeme dom.", answer: "We clean the house every Saturday.", why: "…" },
  ]
}];
```
`choice.answer` je index (0–3); `fill.accept` je zoznam akceptovaných odpovedí (porovnáva sa normalizovane – bez veľkých písmen, diakritiky, interpunkcie a apostrofov); `order.answer` sa delí medzerami na tokeny.

**`data-phrases.js`**

```js
ENG_DATA.phraseSituations = [{ name: "Small talk", emoji: "👋", desc: "…" }, …];
ENG_DATA.phrases = [{ situation: "Small talk", level: "A2", en: "How are you doing?", sk: "Ako sa máš?", tip: "…" }, …];
```
`tip` je nepovinný; `en` je unikátne (kľúč `heard`).

**`data-tenses.js`**

```js
ENG_DATA.tenses = [{ id: "present-simple", name: "Present simple", level: "A1", time: "present"|"past"|"future",
  summary: "…", when: ["…"], signals: ["every day", …], form: "…", exEn: "…", exSk: "…", trap: "…" }];
ENG_DATA.contrast = [{ tag: "Present simple", en: "I work in Košice.", sk: "…" }, …]; // 4 riadky
ENG_DATA.tenseQuestions = [
  { id: "tq-01", level: "A1", tense: "present-simple", type: "form", q: "She ___ …", options: ["goes","is going","went","has gone"], answer: 0, why: "…" },
  { id: "tq-03", level: "A1", tense: "present-continuous", type: "situation", sk: "Práve teraz varíš večeru.",
    options: ["I cook dinner.","I'm cooking dinner.","I cooked dinner.","I've cooked dinner."], answer: 1, why: "…" }
];
ENG_DATA.speakingDrills = [{ id: "sp-01", level: "A1", tense: "present-simple", sk: "Povedz, že …", model: "I go to work by bus every day." }];
```
`tense` sa musí zhodovať s `tenses[].id` (alebo `"third-conditional"`); `type` je `form` (veta s `___`, 4 možnosti) alebo `situation` (SK situácia → vyber vetu). Otázky sa štatisticky ukladajú pod kľúč `tq:<id>`, drily pod `s:<id>`.

### Ako pridať obsah
1. Pridaj záznam do príslušného `data-*.js` (dodrž formát a unikátne `en` / `id`).
2. Ak je nová téma/situácia, pridaj ju aj do `vocabTopics` / `phraseSituations`.
3. Skontroluj dáta (unikátne `en`/`id`, `answer` v rozsahu, `___` v otázke, `accept` neprázdne, `tense` existuje).
4. Zmeň `CACHE` v `sw.js` (`engli-v2` → `engli-v3`), commitni a pushni – GitHub Actions nasadí web.

## Lokálne spustenie

```bash
cd web
python3 -m http.server 8765
# otvor http://127.0.0.1:8765/
```
Service worker potrebuje `http://localhost` alebo HTTPS (na `file://` sa neregistruje).

## Deploy

```bash
./publish.sh
```
Skript cez `gh` vytvorí/vytlačí repo, zapne GitHub Pages (build_type=workflow). Workflow `.github/workflows/pages.yml` nasadí `web/` pri každom pushi do `main` (paths: `web/**`). URL: `https://renchomova.github.io/engli/`.

## Testovanie / checklist pri zmene

- [ ] Úvodná obrazovka: denný cieľ, séria, slovo dňa, 4 dlaždice + široká dlaždica Časy
- [ ] Slovíčka: zoznam tém → téma → Kartičky (otočenie, Viem/Neviem, opakovanie „neviem“ na konci), Kvíz, Písanie; Business English téma (25 slovíčok)
- [ ] Gramatika: výber / doplnenie / skladanie vety, spätná väzba s vysvetlením, najlepší výsledok po dokončení; CTA „Kedy ktorý čas?“
- [ ] Časy: 9 kariet (Prítomnosť/Minulosť/Budúcnosť), detail karty, „Precvičiť tento čas“, Rozhodovačka (form aj situácia, správne vysvetlenie, `tq:` štatistika), Rozprávanie (odhalenie vzoru, TTS, Vedel/a som / Ešte nie, SRS)
- [ ] Frázy: sada, Prehrať / Pomaly / Prehrať celú sadu, počítadlo vypočutých; nové situácie (Korporátna hovorová angličtina, Prezentácie a čísla, Pracovný pohovor)
- [ ] Počúvanie: Výber významu aj Diktát, automatické prehratie vety
- [ ] Denný mix: 10 položiek (4 slovíčka + 3 gramatika/časy + 3 počúvanie), C1 = 7 položiek bez počúvania
- [ ] Prehľad: graf 14 dní, štatistiky, Rozprávanie (časy) progress, Precvičiť chyby z cvičení (vrátane časov), zmena cieľa, rýchlosť hlasu, reset
- [ ] Prepnutie úrovne vo hlavičke filtruje všetky sekcie (časové otázky/drily sa pri prázdnej úrovni doplnia); C1 vypne počúvanie
- [ ] Mobil 390×844 aj desktop: žiadne horizontálne pretečenie, tabbar neskladá obsah
- [ ] SW: po reloadi `caches.keys()` obsahuje aktuálnu verziu (engli-v2), offline reload funguje
