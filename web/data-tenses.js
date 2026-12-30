/* Engli – Časy (kedy ktorý čas použiť): 10 kariet časov, 42 otázok, 42 rozprávacích drilov
   + vizuálne porovnanie „jeden nápad, štyri časy“ */
window.ENG_DATA = window.ENG_DATA || {};

ENG_DATA.tenses = [
  {
    id: "present-simple",
    name: "Present simple",
    level: "A1",
    time: "present",
    summary: "rutiny, fakty a rozvrhy",
    when: [
      "Zvyky a rutiny: every day, usually, always, on Mondays",
      "Fakty a všeobecné pravdy: Water boils at 100 °C.",
      "Rozvrhy a programy: The train leaves at 7:15.",
      "Trvalé situácie: I live in Košice."
    ],
    signals: ["every day", "usually", "often", "always", "sometimes", "never", "on Mondays"],
    form: "I / you / we / they work · he / she / it works · don't / doesn't work · Do / Does … work?",
    exEn: "I usually start work at nine.",
    exSk: "Zvyčajne začínam pracovať o deviatej.",
    trap: "Častá chyba: ❌ I have 30 years. → ✅ I am 30 (years old). Pri veku sa používa be, nie have.",
    trick: "Zvyk = signál. Keď vidíš every day / usually, hľadaj -s (he works), nie -ing."
  },
  {
    id: "present-continuous",
    name: "Present continuous",
    level: "A1",
    time: "present",
    summary: "teraz prebieha, dočasné veci, dohodnuté plány",
    when: [
      "Dej, ktorý prebieha práve teraz: now, right now, at the moment, Look!, Listen!",
      "Dočasná situácia v tomto období: I'm working from home this week.",
      "Dohodnuté plány v blízkej budúcnosti: I'm meeting the client tomorrow at ten."
    ],
    signals: ["now", "right now", "at the moment", "Look!", "Listen!", "this week", "tomorrow (plán)"],
    form: "am / is / are + sloveso s -ing (I'm working, she's working) · zápor: isn't / aren't + -ing · otázka: Are you working…?",
    exEn: "We're launching the new product next week.",
    exSk: "Budúci týždeň uvádzame na trh nový produkt.",
    trap: "Častá chyba: ❌ I am knowing him. → ✅ I know him. Slovesá know, like, want, need, believe sa v priebehu nepoužívajú.",
    trick: "Pýtaj sa: deje sa to TERAZ? → am/is/are + -ing. „Look!“ a „now“ sú ako zvonček."
  },
  {
    id: "present-perfect",
    name: "Present perfect",
    level: "B1",
    time: "present",
    summary: "skúsenosť, výsledok teraz, trvá od minulosti (for / since)",
    when: [
      "Skúsenosť v živote – bez konkrétneho času: I've been to London.",
      "Výsledok je dôležitý teraz: I've lost my keys – I can't get in.",
      "Dej, ktorý začal v minulosti a trvá do teraz: for, since",
      "Nedávna minulosť: just, already, yet"
    ],
    signals: ["ever", "never", "just", "already", "yet", "since", "for", "so far", "recently"],
    form: "have / has + 3. tvar (I've worked, she's gone) · zápor: haven't / hasn't + 3. tvar · otázka: Have you ever…?",
    exEn: "I've worked in this team for three years.",
    exSk: "V tomto tíme pracujem už tri roky.",
    trap: "Častá chyba: ❌ I am here since Monday. → ✅ I have been here since Monday. Trvanie so since / for volá present perfect.",
    trick: "Most medzi minulosťou a teraz: have/has + 3. tvar. Keď povieš presný čas (yesterday), most spadne → past simple."
  },
  {
    id: "present-perfect-continuous",
    name: "Present perfect continuous",
    level: "B2",
    time: "present",
    summary: "trvá od minulosti do teraz (zdôrazňuje trvanie)",
    when: [
      "Dej trvá od minulosti do teraz a zdôrazňuješ, ako dlho: for, since, all day, how long",
      "Vysvetľuje viditeľný výsledok v prítomnosti: I've been running – I'm out of breath.",
      "Nedávno skončená činnosť s výsledkom: Why are you so dirty? – I've been working in the garden."
    ],
    signals: ["for", "since", "all day", "all morning", "lately", "how long", "the whole morning"],
    form: "have / has been + sloveso s -ing (I've been waiting) · zápor: haven't / hasn't been + -ing",
    exEn: "I've been preparing the report all morning.",
    exSk: "Celé ráno pripravujem tú správu.",
    trap: "Častá chyba: ❌ since three years → ✅ since 2019 (since + bod v čase) alebo for three years (for + dĺžka).",
    trick: "Trvá to a vidno výsledok? have/has been + -ing: I've been waiting = čakám už nejakú dobu."
  },
  {
    id: "past-simple",
    name: "Past simple",
    level: "A2",
    time: "past",
    summary: "ukončená minulosť s časom, dejová línia príbehu",
    when: [
      "Ukončený dej v minulosti s konkrétnym časom: yesterday, last week, in 2020, two days ago",
      "Postupnosť dejov v príbehu: I came, I saw, I left.",
      "Krátke ukončené činnosti: The meeting ended at five."
    ],
    signals: ["yesterday", "last week", "ago", "in 2019", "when I was…", "then"],
    form: "pravidelné slovesá + -ed · nepravidelné 2. tvar (go → went) · zápor: didn't + základný tvar · otázka: Did you…?",
    exEn: "We signed the contract last Friday.",
    exSk: "Minulý piatok sme podpísali zmluvu.",
    trap: "Častá chyba: ❌ Did you went…? → ✅ Did you go…? Po did je vždy základný tvar slovesa.",
    trick: "Did je šéf – po did/didn't ide sloveso v základnom tvare (Did you go?)."
  },
  {
    id: "past-continuous",
    name: "Past continuous",
    level: "B1",
    time: "past",
    summary: "prebiehalo v minulosti, pozadie príbehu",
    when: [
      "Dej prebiehal v určitom čase v minulosti: At 8 p.m. I was still working.",
      "Pozadie príbehu, ktoré prerušil iný dej: I was having lunch when my boss called.",
      "Dva deje prebiehajúce súčasne: While I was cooking, he was working."
    ],
    signals: ["while", "when", "at that moment", "at 8 p.m.", "all day yesterday"],
    form: "was / were + sloveso s -ing (I was working, they were waiting) · zápor: wasn't / weren't + -ing",
    exEn: "I was talking to a client when the fire alarm went off.",
    exSk: "Hovoril som s klientom, keď sa spustil požiarny alarm.",
    trap: "Častá chyba: ❌ When I came home, she watched TV. → ✅ …she was watching TV. Pozadie dlhšieho deja je v past continuous.",
    trick: "Pozadie príbehu: was/were + -ing. „I was having lunch when…“ = dlhý dej, ktorý niečo prerušilo."
  },
  {
    id: "past-perfect",
    name: "Past perfect",
    level: "B2",
    time: "past",
    summary: "stalo sa pred inou minulosťou",
    when: [
      "Dej, ktorý sa stal pred iným minulým dejom: When I arrived, the meeting had already started.",
      "Skúsenosť „do“ určitého bodu v minulosti: By 2020 I had worked in three countries.",
      "Tretí kondicionál a nepriama reč: If I had known…; He said he had finished."
    ],
    signals: ["already", "before", "by the time", "after", "never … before", "when"],
    form: "had + 3. tvar (I had finished) · zápor: hadn't + 3. tvar",
    exEn: "By the time I called, they had already sent the offer.",
    exSk: "Keď som zavolal, už mi boli poslali ponuku.",
    trap: "Častá chyba: ❌ When I arrived, the meeting already started. → ✅ …had already started. Krok pred minulosťou si vyžaduje had + 3. tvar.",
    trick: "Krok späť: had + 3. tvar = stalo sa PRED inou minulosťou (When I arrived, they had left)."
  },
  {
    id: "future-will",
    name: "Future: will",
    level: "A2",
    time: "future",
    summary: "rozhodnutie hneď, sľub a predpoveď bez dôkazov",
    when: [
      "Rozhodnutie urobené hneď počas reči: I'll send it now.",
      "Sľub a ponuka: I'll help you with that.",
      "Predpoveď bez dôkazov – po I think, I hope, probably, maybe"
    ],
    signals: ["I think", "I hope", "probably", "maybe", "I promise", "I'll (spontánne)"],
    form: "will + základný tvar (I'll call, won't call) · otázka: Will you…?",
    exEn: "Don't worry – I'll send you the file right away.",
    exSk: "Neboj sa – hneď ti pošlem ten súbor.",
    trap: "Častá chyba: ❌ I think it is going to work. (po I think) → ✅ I think it will work. Po „I think“ použi will.",
    trick: "Rozhoduješ sa TERAZ? will. Sľub a „I think“ tiež will."
  },
  {
    id: "future-going-to",
    name: "Future: going to",
    level: "A2",
    time: "future",
    summary: "plán vopred a predpoveď podľa dôkazov",
    when: [
      "Plán alebo úmysel, ktorý si sa rozhodol/a už predtým: I'm going to apply for that job.",
      "Predpoveď podľa dôkazov, ktoré vidíš: Look at the numbers – we're going to miss the target."
    ],
    signals: ["Look!", "plán vopred", "už sa rozhodol/a", "dôkaz pred očami"],
    form: "am / is / are + going to + základný tvar (I'm going to start, she's going to leave)",
    exEn: "We're going to hire two more people next quarter.",
    exSk: "V budúcom kvartáli prijmeme dvoch ďalších ľudí.",
    trap: "Častá chyba: ❌ Look at those clouds – it will rain. → ✅ It's going to rain. Pri dôkaze, ktorý vidíš, použi going to.",
    trick: "Plán z hlavy, dôkaz pred očami? going to. (Careful! You're going to fall.)"
  },
  {
    id: "future-perfect",
    name: "Future perfect & continuous",
    level: "B2",
    time: "future",
    summary: "do budúcna dokončené alebo práve prebiehajúce",
    when: [
      "Future perfect: dej bude hotový pred určitým bodom v budúcnosti: By Friday I will have finished the report.",
      "Future continuous: dej bude práve prebiehať v určitom čase v budúcnosti: This time tomorrow I'll be flying to London.",
      "Často s by, by the time, this time next week a s for + dĺžka"
    ],
    signals: ["by", "by the time", "by Friday", "this time tomorrow", "this time next week", "for + dĺžka"],
    form: "will have + 3. tvar (I'll have done) · will be + sloveso s -ing (I'll be working)",
    exEn: "By Friday, we'll have sent the proposal.",
    exSk: "Do piatku budeme mať odoslanú ponuku.",
    trap: "Častá chyba: ❌ Till Friday I will finish it. → ✅ By Friday I will have finished it. „By“ + budúce dokončenie si žiada will have + 3. tvar.",
    trick: "By + čas = will have + 3. tvar (do piatku hotové). This time tomorrow = will be + -ing."
  }
];

ENG_DATA.contrast = [
  { tag: "Present simple", en: "I work in Košice.", sk: "Pracujem v Košiciach – všeobecne, kde mám prácu." },
  { tag: "Present continuous", en: "I'm working from home this week.", sk: "Tento týždeň pracujem z domu – dočasne, práve teraz." },
  { tag: "Present perfect", en: "I've worked here for five years.", sk: "Pracujem tu už päť rokov – trvá to od minulosti do teraz." },
  { tag: "Past simple", en: "I worked in Bratislava in 2020.", sk: "V roku 2020 som pracoval v Bratislave – skončené obdobie." }
];

/* Otázky „Ktorý čas?“:
   - type "form": veta s ___ (kontextové slovo rozhoduje o čase)
   - type "situation": slovenská situácia → vyber vetu, ktorá k nej sedí */
ENG_DATA.tenseQuestions = [
  // A1
  { id: "tq-01", level: "A1", tense: "present-simple", type: "form", q: "She ___ to work by bus every day.", options: ["goes", "is going", "went", "has gone"], answer: 0, why: "„Every day“ = rutina → present simple (she goes)." },
  { id: "tq-02", level: "A1", tense: "present-continuous", type: "form", q: "Look! The bus ___.", options: ["comes", "is coming", "came", "has come"], answer: 1, why: "„Look!“ = dej práve teraz → present continuous (is coming)." },
  { id: "tq-03", level: "A1", tense: "present-continuous", type: "situation", sk: "Práve teraz varíš večeru.", options: ["I cook dinner.", "I'm cooking dinner.", "I cooked dinner.", "I've cooked dinner."], answer: 1, why: "„Práve teraz“ → dej prebieha → present continuous: I'm cooking." },
  { id: "tq-04", level: "A1", tense: "present-simple", type: "form", q: "He usually ___ at seven o'clock.", options: ["gets up", "is getting up", "got up", "has got up"], answer: 0, why: "„Usually“ = zvyk → present simple (gets up)." },
  { id: "tq-05", level: "A1", tense: "present-simple", type: "situation", sk: "Každý deň chodíš do práce autobusom.", options: ["I go to work by bus every day.", "I'm going to work by bus every day.", "I went to work by bus every day.", "I have gone to work by bus every day."], answer: 0, why: "„Každý deň“ = rutina → present simple." },
  { id: "tq-06", level: "A1", tense: "present-continuous", type: "form", q: "Listen! Somebody ___ the piano.", options: ["plays", "is playing", "played", "has played"], answer: 1, why: "„Listen!“ → dej práve teraz → present continuous." },
  { id: "tq-07", level: "A1", tense: "present-continuous", type: "form", q: "They ___ from home this week.", options: ["work", "are working", "worked", "have worked"], answer: 1, why: "„This week“ = dočasná situácia → present continuous (are working)." },
  { id: "tq-08", level: "A1", tense: "present-simple", type: "form", q: "The film ___ at 8 p.m. tonight.", options: ["starts", "is starting", "started", "has started"], answer: 0, why: "Rozvrh (kino, vlak, program) → present simple: The film starts at 8." },
  { id: "tq-09", level: "A1", tense: "present-continuous", type: "situation", sk: "Zajtra máš v kalendári meeting s klientom.", options: ["I meet a client tomorrow.", "I'm meeting a client tomorrow.", "I've met a client tomorrow.", "I met a client tomorrow."], answer: 1, why: "Dohodnutý plán v budúcnosti → present continuous: I'm meeting." },
  // A2
  { id: "tq-10", level: "A2", tense: "past-simple", type: "form", q: "I ___ my keys yesterday.", options: ["lose", "lost", "have lost", "was losing"], answer: 1, why: "„Yesterday“ = ukončená minulosť → past simple (lost)." },
  { id: "tq-11", level: "A2", tense: "past-simple", type: "form", q: "We ___ a new client last week.", options: ["sign", "signed", "have signed", "were signing"], answer: 1, why: "„Last week“ → past simple (signed)." },
  { id: "tq-12", level: "A2", tense: "past-simple", type: "situation", sk: "Včera som bol na obede s klientom.", options: ["I was at lunch with a client yesterday.", "I have been at lunch with a client yesterday.", "I am at lunch with a client yesterday.", "I had been at lunch with a client yesterday."], answer: 0, why: "Konkrétny minulý čas (yesterday) → past simple." },
  { id: "tq-13", level: "A2", tense: "future-going-to", type: "form", q: "Look at those clouds! It ___.", options: ["will rain", "is going to rain", "rains", "rained"], answer: 1, why: "Vidíš dôkaz (mraky) → predpoveď s going to." },
  { id: "tq-14", level: "A2", tense: "future-will", type: "form", q: "I think the idea ___.", options: ["will work", "is going to work", "works", "worked"], answer: 0, why: "Po „I think“ predpoveď bez dôkazu → will." },
  { id: "tq-15", level: "A2", tense: "future-will", type: "form", q: "Wait, I ___ you with that bag.", options: ["help", "will help", "helped", "have helped"], answer: 1, why: "Rozhodnutie hneď počas reči → will help (I'll help)." },
  { id: "tq-16", level: "A2", tense: "future-going-to", type: "situation", sk: "Už si sa rozhodol, že si kúpiš nový laptop.", options: ["I'll buy a new laptop.", "I'm going to buy a new laptop.", "I buy a new laptop.", "I bought a new laptop."], answer: 1, why: "Plán urobený vopred → going to." },
  { id: "tq-17", level: "A2", tense: "past-simple", type: "form", q: "When I was a child, I ___ football every weekend.", options: ["play", "played", "was playing", "have played"], answer: 1, why: "Zvyk v minulosti → past simple (played)." },
  { id: "tq-18", level: "A2", tense: "present-continuous", type: "form", q: "I ___ dinner with my family tonight, so I can't come.", options: ["have", "am having", "had", "have had"], answer: 1, why: "Dohodnutý plán na dnes večer → present continuous (am having)." },
  { id: "tq-19", level: "A2", tense: "past-simple", type: "form", q: "I ___ in Bratislava for two years, then I moved to Košice.", options: ["live", "lived", "have lived", "had lived"], answer: 1, why: "Ukončené obdobie (then I moved) → past simple (lived)." },
  // B1
  { id: "tq-20", level: "B1", tense: "present-perfect", type: "form", q: "I ___ in this company since 2019.", options: ["work", "worked", "have worked", "am working"], answer: 2, why: "„Since 2019“ = trvá od minulosti do teraz → present perfect." },
  { id: "tq-21", level: "B1", tense: "present-perfect", type: "form", q: "She ___ her keys – she can't get in.", options: ["loses", "lost", "has lost", "was losing"], answer: 2, why: "Výsledok je viditeľný teraz → present perfect (has lost)." },
  { id: "tq-22", level: "B1", tense: "present-perfect", type: "form", q: "___ you ever been to London?", options: ["Did", "Have", "Do", "Were"], answer: 1, why: "„Ever“ + skúsenosť → present perfect: Have you ever been…?" },
  { id: "tq-23", level: "B1", tense: "present-perfect", type: "situation", sk: "Žiješ v Košiciach už päť rokov.", options: ["I live in Košice for five years.", "I'm living in Košice for five years.", "I've lived in Košice for five years.", "I lived in Košice for five years."], answer: 2, why: "„For five years“ + trvá do teraz → present perfect." },
  { id: "tq-24", level: "B1", tense: "past-simple", type: "situation", sk: "Minulý rok som zmenil prácu.", options: ["I have changed my job last year.", "I changed my job last year.", "I was changing my job last year.", "I change my job last year."], answer: 1, why: "„Last year“ = ukončený čas → past simple, nie present perfect." },
  { id: "tq-25", level: "B1", tense: "past-continuous", type: "form", q: "I ___ for the meeting when the fire alarm went off.", options: ["prepared", "was preparing", "have prepared", "had prepared"], answer: 1, why: "Prebiehajúci dej prerušený iným dejom (when went off) → past continuous." },
  { id: "tq-26", level: "B1", tense: "past-continuous", type: "form", q: "While I ___, my colleague was answering emails.", options: ["cooked", "was cooking", "have cooked", "had cooked"], answer: 1, why: "Dva súbežné deje v minulosti (while) → past continuous." },
  { id: "tq-27", level: "B1", tense: "past-continuous", type: "form", q: "At 8 p.m. yesterday I ___ the report.", options: ["wrote", "was writing", "have written", "had written"], answer: 1, why: "Prebiehalo v konkrétnom čase v minulosti → past continuous." },
  { id: "tq-28", level: "B1", tense: "past-perfect", type: "situation", sk: "Keď si prišiel na meeting, už začali bez teba.", options: ["When I arrived, the meeting already started.", "When I arrived, the meeting had already started.", "When I arrived, the meeting has already started.", "When I arrived, the meeting was already starting."], answer: 1, why: "Dej pred iným minulým dejom → past perfect." },
  { id: "tq-29", level: "B1", tense: "past-perfect", type: "form", q: "By the time we arrived, the presentation ___.", options: ["started", "had started", "was starting", "has started"], answer: 1, why: "„By the time“ + minulosť → past perfect (had started)." },
  // B2
  { id: "tq-30", level: "B2", tense: "present-perfect-continuous", type: "form", q: "I ___ the report all morning and I'm still working on it.", options: ["prepare", "am preparing", "have been preparing", "had prepared"], answer: 2, why: "Trvá celé ráno až do teraz → present perfect continuous." },
  { id: "tq-31", level: "B2", tense: "present-perfect-continuous", type: "form", q: "How long ___ you ___ for this company?", options: ["do … work", "have … been working", "did … work", "are … working"], answer: 1, why: "„How long“ + trvanie do teraz → present perfect continuous." },
  { id: "tq-32", level: "B2", tense: "present-perfect-continuous", type: "form", q: "I'm sorry I'm late – I ___ for the bus for twenty minutes.", options: ["wait", "am waiting", "have been waiting", "waited"], answer: 2, why: "Trvá do teraz a stále → present perfect continuous." },
  { id: "tq-33", level: "B2", tense: "past-perfect", type: "form", q: "She was out of breath because she ___.", options: ["ran", "runs", "had been running", "has been running"], answer: 2, why: "Príčina pred minulým dejom → past perfect continuous (had been running)." },
  { id: "tq-34", level: "B2", tense: "past-perfect", type: "form", q: "When I got to the office, everyone ___ home.", options: ["went", "has gone", "had gone", "goes"], answer: 2, why: "Dej pred príchodom → past perfect (had gone)." },
  // B2–C1 – zložené budúce časy a mixed conditionals
  { id: "tq-35", level: "B2", tense: "future-perfect", type: "form", q: "By the end of the month, we ___ the new website.", options: ["launch", "will launch", "will have launched", "have launched"], answer: 2, why: "„By the end of the month“ → dej bude dokončený do toho času → future perfect." },
  { id: "tq-36", level: "B2", tense: "future-perfect", type: "form", q: "Don't worry – I ___ the report by Friday.", options: ["will finish", "will have finished", "finish", "have finished"], answer: 1, why: "By Friday → future perfect (will have finished)." },
  { id: "tq-37", level: "B2", tense: "future-perfect", type: "form", q: "This time tomorrow, I ___ to London.", options: ["fly", "am flying", "will be flying", "will fly"], answer: 2, why: "„This time tomorrow“ = dej bude prebiehať → future continuous (will be flying)." },
  { id: "tq-38", level: "C1", tense: "future-perfect", type: "form", q: "By next June, she ___ at the company for ten years.", options: ["will work", "will be working", "will have been working", "works"], answer: 2, why: "Trvanie „for ten years“ do bodu v budúcnosti → future perfect continuous." },
  { id: "tq-39", level: "C1", tense: "third-conditional", type: "situation", sk: "Keby si bol prijal tú ponuku, teraz by si pracoval v Londýne.", options: ["If you accepted that offer, you would work in London now.", "If you had accepted that offer, you would be working in London now.", "If you had accepted that offer, you will work in London now.", "If you accept that offer, you would have worked in London now."], answer: 1, why: "Minulá podmienka (had accepted) + prítomný výsledok (would be working now) → mixed conditional." },
  { id: "tq-40", level: "C1", tense: "third-conditional", type: "form", q: "If we ___ more time, we would have finished yesterday.", options: ["had", "have", "had had", "would have"], answer: 2, why: "Minulá podmienka → if + past perfect (had had)." },
  { id: "tq-41", level: "B2", tense: "future-perfect", type: "form", q: "At this time next week, we ___ on a beach.", options: ["will lie", "will be lying", "lie", "will have lain"], answer: 1, why: "This time next week = prebiehajúci dej v budúcnosti → future continuous." },
  { id: "tq-42", level: "C1", tense: "past-perfect", type: "situation", sk: "Bol unavený, pretože celú noc pracoval.", options: ["He was tired because he worked all night.", "He was tired because he had been working all night.", "He was tired because he has been working all night.", "He was tired because he works all night."], answer: 1, why: "Príčina pred minulým dejom a trvanie → past perfect continuous (had been working)." },
  { id: "tq-43", level: "B1", tense: "present-simple", type: "form", q: "Water ___ at 100 degrees Celsius.", options: ["boils", "is boiling", "boiled", "has boiled"], answer: 0, why: "Všeobecná pravda (zákon) → present simple." },
  { id: "tq-44", level: "B1", tense: "present-continuous", type: "form", q: "Look! The baby ___ .", options: ["is smiling", "smiles", "smiled", "has smiled"], answer: 0, why: "„Look!“ = dej práve teraz → present continuous." },
  { id: "tq-45", level: "B2", tense: "present-perfect", type: "form", q: "She ___ just finished her homework.", options: ["has", "have", "is", "did"], answer: 0, why: "Just + present perfect: has just finished." },
  { id: "tq-46", level: "B2", tense: "present-perfect-continuous", type: "form", q: "We ___ for the bus for twenty minutes.", options: ["have been waiting", "are waiting", "wait", "waited"], answer: 0, why: "for + trvanie až do teraz → present perfect continuous." },
  { id: "tq-47", level: "B1", tense: "past-simple", type: "situation", sk: "Včera som si kúpil nový notebook.", options: ["I bought a new laptop yesterday.", "I have bought a new laptop yesterday.", "I buy a new laptop yesterday.", "I was buying a new laptop yesterday."], answer: 0, why: "Yesterday = ukončený minulý dej → past simple." },
  { id: "tq-48", level: "B1", tense: "past-continuous", type: "situation", sk: "Keď som prišiel domov, robila si večeru.", options: ["When I came home, she was cooking dinner.", "When I came home, she cooked dinner.", "When I was coming home, she cooks dinner.", "When I come home, she was cooking dinner."], answer: 0, why: "Jeden dej prerušil druhý → past continuous + past simple." },
  { id: "tq-49", level: "B2", tense: "past-perfect", type: "form", q: "By the time we got to the cinema, the film ___ .", options: ["had already started", "already started", "has already started", "was already starting"], answer: 0, why: "Dej skorší ako minulý → past perfect." },
  { id: "tq-50", level: "B1", tense: "future-will", type: "form", q: "I don't think he ___ the exam.", options: ["will pass", "passes", "is passing", "passed"], answer: 0, why: "Predpoveď po I don't think → will pass." },
  { id: "tq-51", level: "B1", tense: "future-going-to", type: "form", q: "Look at those clouds – it ___ rain.", options: ["is going to", "will", "goes", "would"], answer: 0, why: "Dôkaz prítomný (obloha) → going to." },
  { id: "tq-52", level: "C1", tense: "future-perfect", type: "form", q: "By 2030, scientists ___ a cure for many diseases.", options: ["will have found", "will find", "have found", "are finding"], answer: 0, why: "By + budúci čas → future perfect (will have found)." },
  { id: "tq-53", level: "C1", tense: "third-conditional", type: "form", q: "___ I known earlier, I would have changed my plans.", options: ["Had", "If", "Have", "Did"], answer: 0, why: "Inverzia namiesto if: Had I known = Keby som bol vedel." },
  { id: "tq-54", level: "C1", tense: "past-perfect", type: "situation", sk: "Keď som prišiel na stanicu, vlak už odišiel.", options: ["When I got to the station, the train had already left.", "When I got to the station, the train already left.", "When I had got to the station, the train already left.", "When I get to the station, the train had already left."], answer: 0, why: "Vlak odišiel pred mojím príchodom → past perfect (had left)." },
  { id: "tq-55", level: "C1", tense: "present-perfect", type: "form", q: "This is the first time I ___ to London.", options: ["have been", "am", "was", "had been"], answer: 0, why: "This is the first time + present perfect (have been)." },
  { id: "tq-56", level: "C1", tense: "future-perfect", type: "form", q: "By the end of this year, she ___ her degree.", options: ["will have completed", "will complete", "has completed", "completes"], answer: 0, why: "By + budúci termín → future perfect (will have completed)." },
  { id: "tq-57", level: "B2", tense: "future-perfect", type: "form", q: "By the time you arrive, I ___ dinner.", options: ["will have cooked", "will cook", "cook", "have cooked"], answer: 0, why: "Dej skončí pred tvojím príchodom → future perfect." },
  { id: "tq-58", level: "C1", tense: "third-conditional", type: "form", q: "If it hadn't been for your help, I ___ failed.", options: ["would have", "had", "will have", "would"], answer: 0, why: "If it hadn't been for… = nebyť… → would have failed." },
  { id: "tq-59", level: "B1", tense: "past-simple", type: "situation", sk: "Keď som bol malý, každé leto sme chodili k moru.", options: ["When I was little, we went to the sea every summer.", "When I was little, we were going to the sea every summer.", "When I have been little, we went to the sea every summer.", "When I was little, we go to the sea every summer."], answer: 0, why: "Zvyk v minulosti → past simple." },
  { id: "tq-60", level: "B2", tense: "present-perfect", type: "form", q: "I ___ never been to Asia.", options: ["have", "has", "am", "did"], answer: 0, why: "I + have never been (present perfect)." }
];

/* Rozprávacie drily: slovenská inštrukcia → povedz nahlas po anglicky → vzorová odpoveď + TTS */
ENG_DATA.speakingDrills = [
  { id: "sp-01", level: "A1", tense: "present-simple", sk: "Povedz, že každý deň chodíš do práce autobusom.", model: "I go to work by bus every day." },
  { id: "sp-02", level: "A1", tense: "present-continuous", sk: "Povedz, že práve teraz čakáš na odpoveď od klienta.", model: "I'm waiting for a reply from the client right now." },
  { id: "sp-03", level: "A1", tense: "present-simple", sk: "Povedz, že v nedeľu zvyčajne navštevuješ rodičov.", model: "I usually visit my parents on Sunday." },
  { id: "sp-04", level: "A2", tense: "past-simple", sk: "Povedz, že včera si mal večeru s klientom.", model: "I had dinner with a client yesterday." },
  { id: "sp-05", level: "A2", tense: "past-simple", sk: "Povedz, že minulý piatok si podpísal zmluvu.", model: "I signed the contract last Friday." },
  { id: "sp-06", level: "A2", tense: "future-will", sk: "Povedz, že dnes odídeš z práce skôr – rozhodol si sa práve teraz.", model: "I'll leave work early today." },
  { id: "sp-07", level: "A2", tense: "future-will", sk: "Povedz, že mu zavolám neskôr.", model: "I'll call him later." },
  { id: "sp-08", level: "A2", tense: "future-going-to", sk: "Povedz, že si sa už rozhodol kúpiť si nový laptop.", model: "I'm going to buy a new laptop." },
  { id: "sp-09", level: "A2", tense: "present-continuous", sk: "Povedz, že zajtra o desiatej máš meeting s tímom.", model: "I'm meeting the team at ten tomorrow." },
  { id: "sp-10", level: "A1", tense: "present-continuous", sk: "Povedz, že teraz nemôžeš hovoriť, lebo pracuješ na správe.", model: "I can't talk right now – I'm working on a report." },
  { id: "sp-11", level: "A2", tense: "present-simple", sk: "Povedz, že každý pondelok máte tímový meeting.", model: "We have a team meeting every Monday." },
  { id: "sp-12", level: "A2", tense: "past-simple", sk: "Povedz, že včera si celý deň pracoval z domu.", model: "I worked from home all day yesterday." },
  { id: "sp-13", level: "B1", tense: "present-perfect", sk: "Povedz, že si ešte nebol v Londýne.", model: "I've never been to London." },
  { id: "sp-14", level: "B1", tense: "present-perfect", sk: "Povedz, že pracuješ v tejto firme už tri roky.", model: "I've worked at this company for three years." },
  { id: "sp-15", level: "B1", tense: "present-perfect", sk: "Povedz, že si práve dokončil tú správu.", model: "I've just finished the report." },
  { id: "sp-16", level: "B1", tense: "present-perfect", sk: "Povedz, že si ten problém už nahlásil IT.", model: "I've already reported the issue to IT." },
  { id: "sp-17", level: "B1", tense: "past-continuous", sk: "Povedz, že si mal obed, keď ti zavolal šéf.", model: "I was having lunch when my boss called me." },
  { id: "sp-18", level: "B1", tense: "past-continuous", sk: "Povedz, že zatiaľ čo si ty varil, kolega odpovedal na e-maily.", model: "While I was cooking, my colleague was answering emails." },
  { id: "sp-19", level: "B1", tense: "present-perfect", sk: "Povedz, že sa ti to ešte nikdy nestalo.", model: "That has never happened to me." },
  { id: "sp-20", level: "B2", tense: "past-perfect", sk: "Povedz, že keď si prišiel na meeting, prezentácia už začala.", model: "When I arrived, the presentation had already started." },
  { id: "sp-21", level: "B2", tense: "present-perfect-continuous", sk: "Povedz, že celé dopoludnie pripravuješ túto prezentáciu.", model: "I've been preparing this presentation all morning." },
  { id: "sp-22", level: "B2", tense: "past-perfect", sk: "Povedz, že predtým, než si prišiel, už odišli domov.", model: "Before you came, they had already gone home." },
  { id: "sp-23", level: "B2", tense: "third-conditional", sk: "Povedz, že keby si to bol vedel, bol by si to urobil inak.", model: "If I had known, I would have done it differently." },
  { id: "sp-24", level: "B1", tense: "present-simple", sk: "Povedz, že zákaznícky servis je vaša najvyššia priorita.", model: "Customer service is our top priority." },
  { id: "sp-25", level: "B2", tense: "present-continuous", sk: "Povedz, že momentálne pracujeme na novej verzii produktu.", model: "We're currently working on a new version of the product." },
  { id: "sp-26", level: "B2", tense: "present-perfect", sk: "Povedz, že si už hovoril s klientom o tom.", model: "I've already talked to the client about it." },
  { id: "sp-27", level: "B2", tense: "past-simple", sk: "Povedz, že minulý mesiac ste prekročili cieľ o 12 %.", model: "Last month we exceeded the target by 12%." },
  { id: "sp-28", level: "B2", tense: "future-will", sk: "Povedz, že mu pošlem súhrn do konca dňa.", model: "I'll send him a summary by the end of the day." },
  { id: "sp-29", level: "B2", tense: "future-going-to", sk: "Povedz, že v budúcom kvartáli spustíme novú kampaň (je to už naplánované).", model: "We're going to launch a new campaign next quarter." },
  { id: "sp-30", level: "B2", tense: "present-perfect-continuous", sk: "Povedz, že na tom projekte pracuješ od januára.", model: "I've been working on that project since January." },
  { id: "sp-31", level: "B2", tense: "future-perfect", sk: "Povedz, že do piatku budeš mať dokončenú tú správu.", model: "I'll have finished the report by Friday." },
  { id: "sp-32", level: "B2", tense: "future-perfect", sk: "Povedz, že do konca týždňa budeme mať podpísanú zmluvu.", model: "We'll have signed the contract by the end of the week." },
  { id: "sp-33", level: "B2", tense: "future-perfect", sk: "Povedz, že zajtra touto dobou budeš sedieť na porade.", model: "This time tomorrow, I'll be sitting in a meeting." },
  { id: "sp-34", level: "B2", tense: "future-perfect", sk: "Povedz, že do konca roka budeš v tejto firme pracovať päť rokov.", model: "By the end of the year, I'll have been working at this company for five years." },
  { id: "sp-35", level: "C1", tense: "third-conditional", sk: "Povedz, že keby si bol prijal tú ponuku, teraz by si pracoval v zahraničí.", model: "If I had taken that offer, I'd be working abroad now." },
  { id: "sp-36", level: "C1", tense: "past-perfect", sk: "Povedz, že keď si prišiel na poradu, všetci už odišli.", model: "When I arrived at the meeting, everyone had already left." },
  { id: "sp-37", level: "C1", tense: "present-perfect-continuous", sk: "Povedz, že celý týždeň sa snažíš dokončiť túto prezentáciu.", model: "I've been trying to finish this presentation all week." },
  { id: "sp-38", level: "C1", tense: "", sk: "Povedz, že by sme sa mali najprv zladiť na rozsahu projektu.", model: "We should align on the scope of the project first." },
  { id: "sp-39", level: "C1", tense: "present-continuous", sk: "Povedz, že tento problém eskalujeme na manažment.", model: "We're escalating this issue to management." },
  { id: "sp-40", level: "C1", tense: "", sk: "Povedz, že ak to do piatku nepotvrdia, budeme musieť zmeniť plán.", model: "If they don't confirm by Friday, we'll have to change the plan." },
  { id: "sp-41", level: "B1", tense: "past-simple", sk: "Povedz, že sa nám podarilo dokončiť projekt o dva týždne skôr.", model: "We managed to finish the project two weeks ahead of schedule." },
  { id: "sp-42", level: "B1", tense: "present-continuous", sk: "Povedz, že si dávaš opraviť auto.", model: "I'm having my car repaired." },
  { id: "sp-43", level: "B1", tense: "present-simple", sk: "Povedz, že voda vrie pri 100 stupňoch Celzia.", model: "Water boils at 100 degrees Celsius." },
  { id: "sp-44", level: "B1", tense: "present-continuous", sk: "Povedz, že práve teraz varíš večeru.", model: "I'm cooking dinner right now." },
  { id: "sp-45", level: "B2", tense: "present-perfect", sk: "Povedz, že si práve dokončil správu.", model: "I've just finished the report." },
  { id: "sp-46", level: "B2", tense: "present-perfect-continuous", sk: "Povedz, že už hodinu čakáš na autobus.", model: "I've been waiting for the bus for an hour." },
  { id: "sp-47", level: "B1", tense: "past-simple", sk: "Povedz, že včera si išiel do kina.", model: "I went to the cinema yesterday." },
  { id: "sp-48", level: "B1", tense: "past-continuous", sk: "Povedz, že keď si zaspával, zvonil telefón.", model: "The phone rang while I was falling asleep." },
  { id: "sp-49", level: "B2", tense: "past-perfect", sk: "Povedz, že keď si prišiel, všetci už odišli.", model: "When I arrived, everybody had already left." },
  { id: "sp-50", level: "A2", tense: "future-will", sk: "Povedz, že mu zavoláš zajtra.", model: "I'll call him tomorrow." },
  { id: "sp-51", level: "B1", tense: "future-going-to", sk: "Povedz, že sa zajtra chystáš upratovať dom.", model: "I'm going to clean the house tomorrow." },
  { id: "sp-52", level: "C1", tense: "future-perfect", sk: "Povedz, že do piatku skončíš správu.", model: "By Friday I will have finished the report." },
  { id: "sp-53", level: "C1", tense: "third-conditional", sk: "Povedz, že keby si bol vedel, bol by si prišiel skôr.", model: "If I had known, I would have come earlier." },
  { id: "sp-54", level: "C1", tense: "past-perfect", sk: "Povedz, že keď si prišiel na stanicu, vlak už odišiel.", model: "When I got to the station, the train had already left." },
  { id: "sp-55", level: "C1", tense: "present-perfect", sk: "Povedz, že toto je prvýkrát, čo si v Londýne.", model: "This is the first time I've been to London." },
  { id: "sp-56", level: "C1", tense: "future-perfect", sk: "Povedz, že do konca roka dokončíš diplomovku.", model: "By the end of the year, I will have finished my thesis." },
  { id: "sp-57", level: "B2", tense: "future-perfect", sk: "Povedz, že kým prídeš, uvaríš večeru.", model: "By the time you arrive, I'll have cooked dinner." },
  { id: "sp-58", level: "C1", tense: "third-conditional", sk: "Povedz, že nebyť tvojej pomoci, bol by si to vzdal.", model: "If it hadn't been for your help, I would have given up." },
  { id: "sp-59", level: "B1", tense: "past-simple", sk: "Povedz, že keď si bol malý, chodili ste každé leto k moru.", model: "When I was little, we went to the sea every summer." },
  { id: "sp-60", level: "B2", tense: "present-perfect", sk: "Povedz, že si ešte nikdy nebol v Ázii.", model: "I've never been to Asia." }
];
