/* Engli – Tipy a triky na zapamätanie gramatiky
   kind: "duel"     – dvojica javov vedľa seba (rozhodovacia otázka + príklady + chyba)
         "trick"    – mnemotechnika / fígeľ (hook + riadky + príklad)
         "bloopers" – typické slovenské chyby (❌ → ✅ + prečo) */
window.ENG_DATA = window.ENG_DATA || {};

ENG_DATA.tips = [
  // ================= DUELY =================
  {
    kind: "duel",
    id: "will-vs-going-to",
    title: "will alebo going to?",
    accent: "alebo",
    question: "Opýtaj sa: Kedy padlo rozhodnutie?",
    left: {
      label: "Práve teraz, v rozhovore",
      word: "will",
      when: ["Náhle rozhodnutie, sľub, predpoveď podľa názoru"],
      form: "S + will + sloveso",
      examples: [
        { en: "It's cold. I'll close the window.", sk: "Je zima. Zatvorím okno." },
        { en: "I think it will be fine.", sk: "Myslím, že to dobre dopadne." }
      ]
    },
    right: {
      label: "Už predtým",
      word: "be going to",
      when: ["Hotový plán, zámer, predpoveď podľa toho, čo vidno"],
      form: "S + am/is/are going to + sloveso",
      examples: [
        { en: "I'm going to start a course next month.", sk: "Budúci mesiac začínam kurz." },
        { en: "Careful! You're going to fall.", sk: "Pozor! Spadneš." }
      ]
    },
    trap: {
      context: "„Predáme auto.“ (už je to naplánované)",
      wrong: "We'll sell our car.",
      right: "We're going to sell our car."
    }
  },
  {
    kind: "duel",
    id: "ps-vs-pc",
    title: "present simple alebo present continuous?",
    accent: "alebo",
    question: "Opýtaj sa: Je to zvyk, alebo sa to deje práve teraz?",
    left: {
      label: "Zvyk, rutina, fakt",
      word: "present simple",
      when: ["Robíš to pravidelne: every day, usually, always", "Fakty a rozvrhy: The train leaves at 7."],
      form: "S + sloveso (he / she / it + -s)",
      examples: [
        { en: "I drink coffee every morning.", sk: "Každé ráno pijem kávu." },
        { en: "She works from home on Fridays.", sk: "V piatky pracuje z domu." }
      ]
    },
    right: {
      label: "Práve teraz, dočasne",
      word: "present continuous",
      when: ["Deje sa to teraz: now, right now, Look!", "Dočasná situácia alebo dohodnutý plán: this week, tomorrow"],
      form: "am / is / are + sloveso s -ing",
      examples: [
        { en: "I'm drinking coffee right now.", sk: "Práve teraz pijem kávu." },
        { en: "We're meeting the client tomorrow.", sk: "Zajtra sa stretneme s klientom." }
      ]
    },
    trap: {
      context: "„Každý deň chodím do práce autobusom.“",
      wrong: "I'm going to work by bus every day.",
      right: "I go to work by bus every day."
    }
  },
  {
    kind: "duel",
    id: "past-simple-vs-present-perfect",
    title: "past simple alebo present perfect?",
    accent: "alebo",
    question: "Opýtaj sa: Viem povedať presne kedy?",
    left: {
      label: "Presný čas v minulosti",
      word: "past simple",
      when: ["Ukončené a viem kedy: yesterday, last week, in 2020, ago", "Používa sa v príbehoch a dejovej línii"],
      form: "sloveso + -ed / 2. tvar (went)",
      examples: [
        { en: "I saw him yesterday.", sk: "Videl som ho včera." },
        { en: "We signed the contract last Friday.", sk: "Minulý piatok sme podpísali zmluvu." }
      ]
    },
    right: {
      label: "Bez presného času / výsledok teraz / trvá",
      word: "present perfect",
      when: ["Skúsenosť v živote: ever, never", "Výsledok vidno teraz: just, already, yet", "Trvá od minulosti: for, since"],
      form: "have / has + 3. tvar (seen, done)",
      examples: [
        { en: "I've never seen that film.", sk: "Ten film som ešte nevidel." },
        { en: "I've lost my keys – I can't get in.", sk: "Stratil som kľúče – nedostanem sa dnu." }
      ]
    },
    trap: {
      context: "„Videl som ho včera.“",
      wrong: "I've seen him yesterday.",
      right: "I saw him yesterday."
    }
  },
  {
    kind: "duel",
    id: "for-vs-since",
    title: "for alebo since?",
    accent: "alebo",
    question: "Opýtaj sa: Ako dlho, alebo odkedy?",
    left: {
      label: "Ako dlho? (dĺžka, číslo)",
      word: "for",
      when: ["for three years, for a week, for ages"],
      form: "for + dĺžka obdobia",
      examples: [
        { en: "I've lived here for five years.", sk: "Žijem tu päť rokov." },
        { en: "She's been waiting for twenty minutes.", sk: "Čaká už dvadsať minút." }
      ]
    },
    right: {
      label: "Odkedy? (bod v čase)",
      word: "since",
      when: ["since 2019, since Monday, since I was a child"],
      form: "since + bod v čase",
      examples: [
        { en: "I've lived here since 2019.", sk: "Žijem tu od roku 2019." },
        { en: "We've known each other since school.", sk: "Poznáme sa už zo školy." }
      ]
    },
    trap: {
      context: "„Pracujem tu už tri roky.“",
      wrong: "I've worked here since three years.",
      right: "I've worked here for three years."
    }
  },

  // ================= FÍGLE A MNEMOTECHNIKY =================
  {
    kind: "trick",
    id: "predlozky-casu",
    emoji: "🪜",
    title: "Predložková pyramída: AT → ON → IN",
    hook: "AT je najvyšší špic (najpresnejšie), IN je základňa (najširšie): at 7 → on Monday → in May → in 2019.",
    lines: [
      { label: "AT", text: "hodina a presný bod", ex: "at 7 o'clock · at noon · at night" },
      { label: "ON", text: "deň a dátum", ex: "on Monday · on 5th May" },
      { label: "IN", text: "mesiac, rok, obdobie", ex: "in May · in 2019 · in winter" }
    ],
    example: { en: "The meeting starts at nine on Monday.", sk: "Porada začína v pondelok o deviatej." },
    tip: "Výnimky: at night, at the weekend, at Christmas – hoci je to „obdobie“, ide tam at."
  },
  {
    kind: "trick",
    id: "tretia-osoba",
    emoji: "🇸",
    title: "He, she, it = tím S",
    hook: "Tri S-ká (he, she, it) si vždy pýtajú svoje -s: he works, she goes, it rains.",
    lines: [
      { label: "he / she / it", text: "sloveso dostane -s alebo -es", ex: "works · goes · watches · has" },
      { label: "I / you / we / they", text: "bez -s – majú sa radi", ex: "I work · they go · we watch" }
    ],
    example: { en: "She goes to work by bus every day.", sk: "Každý deň chodí do práce autobusom." },
    tip: "V otázke a zápore -s zmizne a pomôže does: Does she go…? She doesn't go…"
  },
  {
    kind: "trick",
    id: "did-sef",
    emoji: "👔",
    title: "Did je šéf – sloveso ide na dovolenku",
    hook: "Keď príde did / didn't, sloveso si oblečie základný tvar: Did you go? (nie „Did you went?“)",
    lines: [
      { label: "Otázka", text: "Did + podmet + základný tvar", ex: "Did you see him?" },
      { label: "Zápor", text: "didn't + základný tvar", ex: "I didn't go there." },
      { label: "Kladná veta", text: "bez did – sloveso je v minulom čase", ex: "I saw him. · She went home." }
    ],
    example: { en: "Did you go to the meeting yesterday?", sk: "Bol si včera na porade?" },
    tip: "Rovnaký trik platí pre do / does v prítomnosti: Does he work…? He doesn't work…"
  },
  {
    kind: "trick",
    id: "lenive-slovesa",
    emoji: "😴",
    title: "Lenivé slovesá nemajú radi -ing",
    hook: "Know, like, want, need, believe, understand sa „nehýbu“ – takže nikdy nie „I'm knowing“.",
    lines: [
      { label: "Pocit a myslenie", text: "know, like, love, hate, want, need, believe, understand, remember", ex: "I know him. · She wants coffee." },
      { label: "Pozor", text: "V reklamách nájdeš aj výnimky (I'm loving it) – v testoch a formálnej angličtine sa im vyhni.", ex: "I'm loving it – slogan McDonald's" }
    ],
    example: { en: "I know him very well.", sk: "Poznám ho veľmi dobre." },
    tip: "Keď sa sloveso dá nahradiť hlavou (viem, chcem, verím), nedávaj mu -ing."
  },
  {
    kind: "trick",
    id: "i-a-u",
    emoji: "🎵",
    title: "I-A-U partia (nepravidelné slovesá)",
    hook: "Drink – drank – drunk. Sing – sang – sung. Swim – swam – swum. Všetky tri idú I → A → U.",
    lines: [
      { label: "I → A → U", text: "sing / sang / sung · drink / drank / drunk · swim / swam / swum · begin / began / begun · ring / rang / rung", ex: "She sang a song. · He drank water. · They swam in the sea." },
      { label: "EE → E → E", text: "keep / kept / kept · sleep / slept / slept · feel / felt / felt · meet / met / met", ex: "I slept well. · We met yesterday." },
      { label: "OUGH rodina", text: "buy / bought / bought · think / thought / thought · teach / taught / taught · catch / caught / caught", ex: "I bought it. · She thought so." }
    ],
    example: { en: "I've drunk three coffees today.", sk: "Dnes som vypil tri kávy." },
    tip: "Nepravidelné slovesá sa uč po rodinách – vždy tri tvary spolu ako rýmovačku."
  },
  {
    kind: "trick",
    id: "a-an-zvuk",
    emoji: "🔊",
    title: "A alebo AN? Rozhoduje ZVUK, nie písmeno",
    hook: "An apple, an hour (h nepočuť!), ale a university (číta sa „jú“) a a one-way ticket (číta sa „uan“).",
    lines: [
      { label: "AN", text: "pred samohláskovým zvukom", ex: "an apple · an egg · an hour · an MBA" },
      { label: "A", text: "pred spoluhláskovým zvukom", ex: "a book · a university · a European city · a one-way ticket" }
    ],
    example: { en: "I need an umbrella – it's raining.", sk: "Potrebujem dáždnik – prší." },
    tip: "Vypočuj si slovo, nečítaj ho očami: rozhoduje prvý zvuk."
  },
  {
    kind: "trick",
    id: "some-any",
    emoji: "🥐",
    title: "Some vs any: some mám, any riešim",
    hook: "Kladná veta → some. Otázka a zápor → any. Výnimka: ponuka „Would you like some coffee?“ je zdvorilá.",
    lines: [
      { label: "some", text: "v kladnej vete a v zdvorilej ponuke", ex: "I have some questions. · Would you like some tea?" },
      { label: "any", text: "v otázke a zápore", ex: "Do you have any questions? · I don't have any money." }
    ],
    example: { en: "Do you have any feedback for me?", sk: "Máš pre mňa nejakú spätnú väzbu?" },
    tip: "Ak ponúkaš alebo prosíš (Can I have some…?), some znie prirodzenejšie a zdvorilejšie."
  },
  {
    kind: "trick",
    id: "komparativy",
    emoji: "📏",
    title: "Krátke slová sú šikovné, dlhé potrebujú pomocníka",
    hook: "Krátke: -er / the -est. Dlhé: more / the most. A „than“ je vždy pri porovnaní ako druhá strana mosta.",
    lines: [
      { label: "Krátke (1–2 slabiky)", text: "+ -er, superlatív the -est", ex: "fast → faster → the fastest · big → bigger → the biggest" },
      { label: "Dlhé (3+ slabiky)", text: "more / the most", ex: "interesting → more interesting → the most interesting" },
      { label: "Nepravidelné", text: "good → better → the best · bad → worse → the worst" }
    ],
    example: { en: "This option is cheaper than the other one.", sk: "Táto možnosť je lacnejšia ako tá druhá." },
    tip: "Nikdy nekombinuj oboje: ❌ more taller → ✅ taller."
  },
  {
    kind: "trick",
    id: "kondicionaly",
    emoji: "🎭",
    title: "Kondicionály: optimista, fantázia, spomienka",
    hook: "1. = optimista (will), 2. = fantázia (would), 3. = spomienka (had + 3. tvar).",
    lines: [
      { label: "1. reálne", text: "if + prítomný čas, will + sloveso", ex: "If you study, you will pass." },
      { label: "2. nereálne teraz", text: "if + minulý čas, would + sloveso", ex: "If I had time, I would travel." },
      { label: "3. nereálne v minulosti", text: "if + had + 3. tvar, would have + 3. tvar", ex: "If I had known, I would have called." }
    ],
    example: { en: "If it rains tomorrow, we'll stay at home.", sk: "Ak bude zajtra pršať, ostaneme doma." },
    tip: "Po „if“ nikdy nedávaj will: ❌ If it will rain → ✅ If it rains."
  },
  {
    kind: "trick",
    id: "mustn-t",
    emoji: "🚦",
    title: "Mustn't = NESMIEŠ (červená), don't have to = NEMUSÍŠ (sivá)",
    hook: "Mustn't je zákaz. Don't have to znamená, že to nie je povinné – môžeš, ale nemusíš.",
    lines: [
      { label: "mustn't", text: "zákaz – nesmieš", ex: "You mustn't smoke here. (fajčiť je zakázané)" },
      { label: "don't have to", text: "nie je to povinné – nemusíš", ex: "You don't have to bring lunch. (môžeš, ale nemusíš)" },
      { label: "should", text: "rada – mal by si", ex: "You should go to bed earlier." }
    ],
    example: { en: "You mustn't park here.", sk: "Tu nesmieš parkovať." },
    tip: "Slováci často povedia „mustn't“, keď myslia „nemusíš“ – a z povinnosti sa tak stane zákaz. 😅"
  },

  // ================= SLOVENSKÉ CHYBY =================
  {
    kind: "bloopers",
    id: "slovenske-chyby",
    emoji: "🚨",
    title: "Slovenské chyby, ktoré prezrádzajú",
    sub: "„Kalky“ zo slovenčiny, ktoré znejú anglicky čudne – poznáš ich všetky?",
    rows: [
      { wrong: "I have 30 years.", right: "I am 30 (years old).", why: "Vek sa po anglicky „je“, nie „má“." },
      { wrong: "I am married with Anna.", right: "I'm married to Anna.", why: "married to, nie with." },
      { wrong: "I'm good in English.", right: "I'm good at English.", why: "good at + oblasť (at, nie in)." },
      { wrong: "Let's discuss about the project.", right: "Let's discuss the project.", why: "Discuss už „o“ obsahuje – about nepoužívaj." },
      { wrong: "It depends of the weather.", right: "It depends on the weather.", why: "depend on, nie of." },
      { wrong: "I listen music every day.", right: "I listen to music every day.", why: "listen to." },
      { wrong: "I'm going to home.", right: "I'm going home.", why: "Home nechce „to“." },
      { wrong: "I look forward to meet you.", right: "I look forward to meeting you.", why: "Po „look forward to“ ide -ing." },
      { wrong: "Did you went there?", right: "Did you go there?", why: "Po did je základný tvar slovesa." },
      { wrong: "He is more taller than me.", right: "He's taller than me.", why: "Žiadne dvojité porovnanie." },
      { wrong: "I'm boring at parties.", right: "I'm bored at parties.", why: "boring = nudný (nudíš ostatných), bored = nudíš sa." },
      { wrong: "I'm interesting in the offer.", right: "I'm interested in the offer.", why: "interested in = zaujíma ma; interesting = zaujímavý." },
      { wrong: "Can you borrow me a pen?", right: "Can you lend me a pen?", why: "borrow = požičiam si, lend = požičiam niekomu." },
      { wrong: "I have hungry.", right: "I'm hungry.", why: "Pocity idú cez be: I'm hungry / thirsty / cold." },
      { wrong: "How do you call it?", right: "What do you call it?", why: "„Ako sa to volá?“ je po anglicky What…? (nie How…?)." },
      { wrong: "I'm living here since 2019.", right: "I've lived here since 2019.", why: "since + trvá do teraz → present perfect." },
      { wrong: "I am agree.", right: "I agree.", why: "„Súhlasím“ je v angličtine sloveso – žiadne am: I agree with you." },
      { wrong: "He don't know.", right: "He doesn't know.", why: "He / she / it + doesn't (tretia osoba)." },
      { wrong: "Can you say me the time?", right: "Can you tell me the time?", why: "Komu sa hovorí tell: tell me / tell him; say something." },
      { wrong: "I'm here since Monday.", right: "I've been here since Monday.", why: "since + trvá do teraz → present perfect: have been." },
      { wrong: "He asked me where am I from.", right: "He asked me where I am from.", why: "V nepriamej otázke ostáva poradie podmet + sloveso." },
      { wrong: "I don't know nothing.", right: "I don't know anything.", why: "V angličtine len jeden zápor: don't + anything." },
      { wrong: "Can you open the light?", right: "Can you turn on the light?", why: "Svetlo sa „zapína“ – turn on / turn off." },
      { wrong: "I will call you when I will arrive.", right: "I'll call you when I arrive.", why: "V časových vetách (when, after, before, until) sa will nepoužíva – dá sa prítomný čas." },
      { wrong: "She is more taller than me.", right: "She is taller than me.", why: "Dvojité stupňovanie neexistuje: taller alebo more outgoing." },
      { wrong: "I have been to London last year.", right: "I went to London last year.", why: "Ukončený čas (last year) → past simple, nie present perfect." },
      { wrong: "We waited him for an hour.", right: "We waited for him for an hour.", why: "wait for = čakať na (s predložkou for)." },
      { wrong: "It depends of the weather.", right: "It depends on the weather.", why: "depend on, nie of." },
      { wrong: "I have a doubt.", right: "I have a question.", why: "„Mám otázku“ = I have a question; doubt je pochybnosť." },
      { wrong: "I didn't knew.", right: "I didn't know.", why: "Po didn't ide infinitív bez -ed." },
      { wrong: "I prefer coffee than tea.", right: "I prefer coffee to tea.", why: "prefer A to B (nie than)." }
    ]
  },

  // ================= RIEKANKY A RÝMOVAČKY =================
  {
    kind: "rhyme",
    id: "rh-in-on-at",
    emoji: "🎵",
    title: "In, on, at – rýmovačka",
    verses: [
      "AT je hodina, ON je deň,",
      "IN je mesiac, rok – tak si to zaveď!",
      "at 7 o'clock, on Monday, in May,",
      "a predložky máš v hlave hneď!"
    ],
    note: "Výnimky: at night, at the weekend, at Christmas – tam ide AT, hoci je to „obdobie“.",
    example: "The meeting is at nine on Monday."
  },
  {
    kind: "rhyme",
    id: "rh-ed",
    emoji: "🎵",
    title: "-ed na konci: id, t, d",
    verses: [
      "Po T a D znie /ɪd/ – wanted, needed,",
      "po sykavke /t/ – worked, kissed,",
      "po zvyšku /d/ – played, opened,",
      "tri skupinky a -ed máš isté!"
    ],
    note: "Pozor: sykavky sú s, ss, sh, ch, x, k, p, f, th (kissed, watched, worked, stopped).",
    example: "We needed more time, so we worked late and played music."
  },
  {
    kind: "rhyme",
    id: "rh-say-tell",
    emoji: "🎵",
    title: "Say vs tell – kto komu",
    verses: [
      "SAY povie VEC (say hello, say sorry),",
      "TELL povie KOMU (tell me, tell Anna).",
      "Say something, tell someone –",
      "a nikdy už neurobíš chybu takúto!"
    ],
    note: "Tell má pri sebe poslucháča: tell me / tell him. Pozor: tell the truth, tell a story – tam ide o vec.",
    example: "She said goodbye and told me the news."
  },
  {
    kind: "rhyme",
    id: "rh-much-many",
    emoji: "🎵",
    title: "Much vs many",
    verses: [
      "MANY počítaš – many books, many coins,",
      "MUCH nepočítaš – much time, much noise.",
      "Koľko čoho? – How many? How much?",
      "A hneď je z toho angličtiny kus!"
    ],
    note: "Lots of / a lot of sa hodí k obom a znie prirodzene v každej vete.",
    example: "How much time do we have? Not many minutes – we have too much to do."
  },
  {
    kind: "rhyme",
    id: "rh-been-gone",
    emoji: "🎵",
    title: "Have been vs have gone",
    verses: [
      "BEEN = bol si tam a vrátil sa (späť ťa vidno),",
      "GONE = odišiel si a ešte tam si (doma prázdno).",
      "I've been to Paris – som tam a späť,",
      "she's gone to Paris – ešte tam musí byť!"
    ],
    note: "Porovnaj: I've been to Rome (bol som tam, už som doma) × I've gone to Rome (odišiel som do Ríma, som tam).",
    example: "I've been to Paris twice. She's gone to Paris – she'll be back on Friday."
  },
  {
    kind: "rhyme",
    id: "rh-i-before-e",
    emoji: "🎵",
    title: "I pred E, len nie po C",
    verses: [
      "I pred E – believe, achieve, field,",
      "po C však E – receive, ceiling, receipt.",
      "A potom tu je weird, seize, either –",
      "pár výnimiek a píšeš ako Angličan!"
    ],
    note: "Klasické anglické pravidlo „I before E except after C“ – výnimky sa uč ako zoznam: weird, seize, either, neither, leisure, protein, receipt.",
    example: "I believe she received the receipt by email."
  },
  {
    kind: "rhyme",
    id: "rh-months",
    emoji: "🎵",
    title: "Koľko dní má ktorý mesiac",
    verses: [
      "Thirty days hath September,",
      "April, June and November;",
      "all the rest have thirty-one,",
      "except February alone!"
    ],
    note: "September, apríl, jún a november majú 30 dní; február 28 (a raz za štyri roky 29), ostatné 31.",
    example: "Thirty days hath September, April, June and November."
  },
  {
    kind: "rhyme",
    id: "rh-silent",
    emoji: "🎵",
    title: "Nemé písmená",
    verses: [
      "K sa schová v knife, knee, knock,",
      "W v write, wrong, wrist,",
      "B v lamb, climb, comb,",
      "T v listen, castle, Christmas,",
      "a L v could, should, would –",
      "čítaj, akoby tam neboli!"
    ],
    note: "Trik: „kn“ je vždy /n/ (know, knife, knee), „wr“ je /r/ (write, wrong), „-mb“ je /m/ (lamb, comb) a „-stle“ je /sl/ (castle, whistle).",
    example: "I know the knife is on the table, but listen – I can't find it."
  },
  {
    kind: "rhyme",
    id: "rh-was-were",
    emoji: "🎵",
    title: "Was vs were",
    verses: [
      "I, he, she, it – WAS (jeden jediný),",
      "you, we, they – WERE (dav, celá partia).",
      "Was je sólo, were je tím,",
      "zapamätaj – a máš to hneď!"
    ],
    note: "Básničková pomôcka: „Was = jeden / were = dav“. You bol vždy were (aj jednotné you).",
    example: "I was at work, and they were at home."
  },
  {
    kind: "rhyme",
    id: "rh-will-going-to",
    emoji: "🎵",
    title: "Will vs going to – rozhodnutie",
    verses: [
      "WILL – hneď padlo rozhodnutie (I'll help you!),",
      "GOING TO – plán v hlave už dlhšie (I'm going to start a course).",
      "Opýtaj sa: kedy padlo rozhodnutie?",
      "a čas sa vyberie sám – bez učenia!"
    ],
    note: "Opýtaj sa: Kedy padlo rozhodnutie? Teraz (will) alebo už predtým (going to)?",
    example: "It's cold – I'll close the window. I'm going to start a course next month."
  },
  {
    kind: "rhyme",
    id: "rh-mustnt",
    emoji: "🎵",
    title: "Mustn't vs don't have to",
    verses: [
      "MUSTN'T = nesmieš (červená, zákaz!),",
      "DON'T HAVE TO = nemusíš (sivá, nie je to povinné).",
      "SHOULD = mal by si (rada od učiteľa),",
      "a zákaz aj povinnosť máš v hlave hneď."
    ],
    note: "Slováci často povedia „mustn't“, keď myslia „nemusíš“ – z povinnosti tak vznikne zákaz.",
    example: "You mustn't park here. You don't have to bring lunch – we have plenty."
  },

  // ================= FALOŠNÍ PRIATELIA =================
  {
    kind: "falsefriends",
    id: "false-friends",
    emoji: "🎭",
    title: "Falošní priatelia (false friends)",
    sub: "Slová, ktoré vyzerajú ako slovenčina, ale znamenajú niečo úplne iné – na tieto si daj pozor.",
    rows: [
      { en: "actually", looks: "„aktuálne“", real: "v skutočnosti (aktuálne = currently)", example: "Actually, I don't agree." },
      { en: "eventually", looks: "„eventuálne“", real: "nakoniec, časom", example: "Eventually, we found the right solution." },
      { en: "sensible", looks: "„senzibilný“", real: "rozumný, praktický (citlivý = sensitive)", example: "That's a sensible idea." },
      { en: "sympathetic", looks: "„sympatický“", real: "súcitný, chápavý (sympatický = likeable, nice)", example: "She was very sympathetic when I lost my job." },
      { en: "gymnasium", looks: "„gymnázium“", real: "telocvičňa (gymnázium = grammar school)", example: "We had PE in the gymnasium." },
      { en: "control", looks: "„kontrola“", real: "ovládať, riadiť (skontrolovať = check)", example: "Can you check the figures? She controls the budget." },
      { en: "fabric", looks: "„fabrika“", real: "látka, textília (fabrika = factory)", example: "The dress is made of soft fabric." },
      { en: "magazine", looks: "„magazín“ (sklad)", real: "časopis", example: "I read it in a magazine." },
      { en: "chef", looks: "„šéf“", real: "šéfkuchár (šéf = boss)", example: "The chef prepared a tasting menu." },
      { en: "actual", looks: "„aktuálny“", real: "skutočný (aktuálny = current)", example: "The actual cost was higher than we expected." },
      { en: "college", looks: "„kolégium“", real: "vysoká škola / univerzita (v UK aj stredná škola)", example: "She's at college studying law." },
      { en: "genial", looks: "„geniálny“", real: "milý, príjemný (geniálny = brilliant)", example: "He's a genial host." },
      { en: "brilliant", looks: "„briliant“", real: "skvelý, úžasný (drahokam = diamond)", example: "That's a brilliant idea!" },
      { en: "sympathy", looks: "„sympatia“", real: "súcit (sympatia = liking, crush)", example: "You have my deepest sympathy." },
      { en: "receipt", looks: "„recept“", real: "potvrdenie, pokladničný blok – vyslovuje sa /rɪˈsiːt/, p sa nečíta (recept = recipe /ˈresəpi/)", example: "Keep the receipt, please." },
      { en: "pathetic", looks: "„patetický“", real: "žalostný, úbohý (patetický = pretentious, melodramatic)", example: "The film was absolutely pathetic." },
      { en: "familiar", looks: "„familiárny“", real: "známy, dôverne známy (familiárny = informal)", example: "His face looks familiar." },
      { en: "comprehensive", looks: "„komprehenzívny“", real: "obsiahly, úplný (komplexný = complex)", example: "We offer comprehensive insurance." },
      { en: "liquor", looks: "„likér“", real: "tvrdý alkohol (likér = liqueur)", example: "He doesn't drink liquor." },
      { en: "billion", looks: "„bilión“", real: "miliarda (bilión = trillion)", example: "The deal is worth two billion euros." },
      { en: "eventual", looks: "„eventuálny“", real: "výsledný, konečný", example: "The eventual decision was to stay." },
      { en: "ordinary", looks: "„ordinárny“", real: "obyčajný, bežný (ordinárny = vulgar, coarse)", example: "It was just an ordinary day." },
      { en: "conductor", looks: "„konduktor“", real: "dirigent; sprievodca vlakom (vodič = driver, izolant = insulator)", example: "The conductor checked our tickets." },
      { en: "cartoon", looks: "„kartón“", real: "kreslený film, komiks (kartón = cardboard)", example: "The kids are watching cartoons." },
      { en: "preservative", looks: "„prezervatív“", real: "konzervačná látka (prezervatív = condom)", example: "This juice contains no preservatives." },
      { en: "pension", looks: "„penzión“", real: "dôchodok, penzia (penzión = guesthouse, B&B)", example: "He lives on a small pension." },
      { en: "physician", looks: "„fyzik“", real: "lekár, internista (fyzik = physicist)", example: "Ask your physician before taking the pills." }
    ]
  },

  // ================= ZAUJÍMAVOSTI (ETYMOLÓGIA) =================
  {
    kind: "fact",
    id: "fact-robot",
    emoji: "🤖",
    title: "Robot je slovanské slovo!",
    text: "Slovo robot pochádza z češtiny – z „robota“ (nútená práca). Vymyslel ho Karel Čapek pre hru R.U.R. (1920), na návrh svojho brata Josefa. Z češtiny sa rozšírilo do celého sveta – a angličtina si ho požičala ako robot.",
    word: "robot"
  },
  {
    kind: "fact",
    id: "fact-salary",
    emoji: "🧂",
    title: "Salary = peniaze na soľ",
    text: "Salary (mzda, plat) je z latinského salarium – peniaze na soľ. Soľ bola v starom Ríme taká vzácna, že z nej vznikol aj výraz „to be worth one's salt“ (byť užitočný). Latinské sal (soľ) je príbuzné so slovenskou soľou aj s anglickým saline.",
    word: "salary"
  },
  {
    kind: "fact",
    id: "fact-nice",
    emoji: "🙂",
    title: "Nice kedysi znamenalo „hlúpy“",
    text: "Nice je z latinského nescius – nevedomý, hlúpy. Cez starú francúzštinu a strednú angličtinu sa jeho význam zmierňoval (bláznivý → zdvorilý → milý) až po dnešné „príjemný, milý“.",
    word: "nice"
  },
  {
    kind: "fact",
    id: "fact-window",
    emoji: "🪟",
    title: "Window = „veterné oko“",
    text: "Window je zo staroseverčiny – vindauga, doslova „veterné oko“ (vindr = vietor, auga = oko). Pôvodne to bol otvor v streche, cez ktorý unikal dym a vchádzal vzduch.",
    word: "window"
  },
  {
    kind: "fact",
    id: "fact-breakfast",
    emoji: "🍳",
    title: "Breakfast = prerušenie pôstu",
    text: "Breakfast je doslova break + fast = „prerušiť pôst“. Fast znamená aj „rýchly“, ale v tomto slove ide o pôst – raňajkami pôst prerušuješ.",
    word: "breakfast"
  },
  {
    kind: "fact",
    id: "fact-goodbye",
    emoji: "👋",
    title: "Goodbye = „nech je Boh s tebou“",
    text: "Goodbye je skrátené z „God be with ye“ (nech je Boh s tebou). Podobne aj pozdrav „hello“ je zvolaním, ktorým sa volalo na ľudí.",
    word: "goodbye"
  },
  {
    kind: "fact",
    id: "fact-sandwich",
    emoji: "🥪",
    title: "Sendvič vymyslel gróf zo Sandwiche",
    text: "Sandwich pomenovali po 4. grófovi zo Sandwiche (18. storočie). Podľa legendy si dal mäso medzi dva chleby, aby nemusel odísť od hracieho stola.",
    word: "sandwich"
  },
  {
    kind: "fact",
    id: "fact-quarantine",
    emoji: "🚢",
    title: "Quarantine = 40 dní",
    text: "Karanténa je z talianskeho quaranta giorni = 40 dní. Lode v Benátkach museli pred vyložením nákladu kotviť 40 dní, aby sa nešírila nákaza.",
    word: "quarantine"
  },
  {
    kind: "fact",
    id: "fact-colonel",
    emoji: "🎖️",
    title: "Colonel sa číta „kernel“",
    text: "Colonel (plukovník) je z talianskeho colonnello, ale vyslovuje sa /ˈkɜːnl/ – „kernel“. Zvíťazila tu francúzska výslovnosť, ktorá sa do angličtiny dostala cez stredovekú francúzštinu, hoci pravopis zostal taliansky.",
    word: "colonel"
  },
  {
    kind: "fact",
    id: "fact-island",
    emoji: "🏝️",
    title: "V island je „s“ omyl",
    text: "Island (ostrov) je zo staroanglického īegland. Písmeno „s“ pribudlo omylom – pisári si ho pomýlili s latinským insula (ostrov). Preto sa island vyslovuje /ˈaɪlənd/, bez s.",
    word: "island"
  },
  {
    kind: "fact",
    id: "fact-places",
    emoji: "🍔",
    title: "Slová z miest a ľudí",
    text: "Hamburger je z nemeckého Hamburg, jeans z talianskeho Janova (Genoa), cardigan podľa lorda Cardigana a boycott podľa kapitána Boycotta, ktorého nájomcovia bojkotovali. Silhouette je po francúzskom ministrovi financií. Kuchyňa je plná miest!",
    word: "hamburger"
  },
  {
    kind: "fact",
    id: "fact-tulip",
    emoji: "🌷",
    title: "Tulipán = turban",
    text: "Tulip je z tureckého tülbend = turban – kvet tvarom pripomínal turban. Do angličtiny sa dostal cez novú latinčinu a francúzštinu.",
    word: "tulip"
  },
  {
    kind: "fact",
    id: "fact-coffee",
    emoji: "☕",
    title: "Coffee a sugar z arabského sveta",
    text: "Coffee je z arabského qahwa (cez tureckú káhu), sugar z arabského sukkar. Cukor sa do Európy dostal s arabskými obchodníkmi – aj preto je v angličtine slovo sugar a nie „zucker“ ako v nemčine.",
    word: "coffee"
  },
  {
    kind: "fact",
    id: "fact-algebra",
    emoji: "🔢",
    title: "Algebra, algorithm aj šach – z arabských kníh",
    text: "Algebra je z arabského al-džabr („zlomenie“, prenášanie), algorithm z mena perzského matematika al-Chvárizmího, check/šach z perzského šáha (šach-mat = kráľ je mŕtvy).",
    word: "algebra"
  },
  {
    kind: "fact",
    id: "fact-husband",
    emoji: "💍",
    title: "Husband = „pán domu“",
    text: "Husband je zo staroseverčiny – húsbóndi, doslova „pán domu“ (hús = dom, bóndi = hospodár). Pôvodne to znamenalo gazdu, muža, ktorý vedie domácnosť.",
    word: "husband"
  },

  // ================= ĎALŠIA VÁRKA: DUEL =================
  {
    kind: "duel",
    id: "during-vs-for",
    title: "during alebo for?",
    accent: "alebo",
    question: "Opýtaj sa: Ako dlho, alebo počas čoho?",
    left: {
      label: "Ako dlho? (dĺžka)",
      word: "for",
      when: ["for two hours, for a week, for ages", "Vždy s číslom alebo dĺžkou"],
      form: "for + dĺžka (two hours, a week)",
      examples: [
        { en: "We talked for two hours.", sk: "Rozprávali sme sa dve hodiny." },
        { en: "I've lived here for a year.", sk: "Žijem tu už rok." }
      ]
    },
    right: {
      label: "Počas čoho? (podstatné meno)",
      word: "during",
      when: ["during the meeting, during the film, during my stay", "Nikdy nepridávaj číslo dĺžky"],
      form: "during + podstatné meno",
      examples: [
        { en: "I fell asleep during the film.", sk: "Zaspal som počas filmu." },
        { en: "Don't use your phone during dinner.", sk: "Počas večere nepoužívaj telefón." }
      ]
    },
    trap: {
      context: "„Počas dvoch hodín som sa učil.“",
      wrong: "During two hours I studied.",
      right: "I studied for two hours."
    }
  },

  // ================= ĎALŠIA VÁRKA: FÍGLE =================
  {
    kind: "trick",
    id: "by-vs-until",
    emoji: "⏳",
    title: "By vs until: deadline alebo trvanie",
    hook: "By = najneskôr do (deadline). Until = až do (dej trvá celý čas).",
    lines: [
      { label: "by", text: "najneskôr do – deadline", ex: "Finish it by Friday. (do piatku)" },
      { label: "until", text: "až do – činnosť trvá celý čas", ex: "Wait until Friday. (čakaj až do piatku)" },
      { label: "Pozor", text: "po until sa nedáva will: ❌ until he will come → ✅ until he comes" }
    ],
    example: { en: "Send me the draft by Wednesday – I'll be on holiday until Monday.", sk: "Pošli mi návrh do stredy – do pondelka som na dovolenke." },
    tip: "Ak môžeš povedať „najneskôr“, použi by. Ak „až do“, použi until."
  },
  {
    kind: "trick",
    id: "on-time-in-time",
    emoji: "⏰",
    title: "On time vs in time",
    hook: "On time = presne načas (nič nezmeškáš). In time = včas, s rezervou (stihol/a si).",
    lines: [
      { label: "on time", text: "presne podľa plánu", ex: "The train arrived on time." },
      { label: "in time", text: "včas – s rezervou, stihol si", ex: "We arrived just in time for dinner." },
      { label: "in time to", text: "stihnúť niečo urobiť", ex: "I was in time to catch the bus." }
    ],
    example: { en: "The meeting started on time – I got there just in time.", sk: "Porada začala presne – prišiel som na poslednú chvíľu včas." },
    tip: "Predstav si: ON = presne na sekunde, IN = vnútri časového okna."
  },
  {
    kind: "trick",
    id: "do-vs-make",
    emoji: "🧰",
    title: "Do vs make",
    hook: "Do = robíš činnosť alebo povinnosť (do homework, do the dishes). Make = vytváraš nové (make a cake, make a decision).",
    lines: [
      { label: "do", text: "práca, povinnosť, činnosť", ex: "do homework · do the shopping · do the dishes · do business" },
      { label: "make", text: "vytvoríš niečo nové (aj chybu)", ex: "make a cake · make a decision · make a mistake · make money" },
      { label: "Pozor", text: "slovenské „robiť“ pokrýva oboje – preto z toho bývajú rozpaky" }
    ],
    example: { en: "I made a mistake, so I have to do the washing-up again.", sk: "Urobil som chybu, takže musím znova umyť riad." },
    tip: "Do = robota okolo domu a školy; make = niečo, čo vznikne (koláč, rozhodnutie, chyba)."
  },
  {
    kind: "trick",
    id: "borrow-vs-lend",
    emoji: "🤝",
    title: "Borrow vs lend",
    hook: "Borrow = požičať si (berieš k sebe). Lend = požičať niekomu (dávaš ďalej).",
    lines: [
      { label: "borrow", text: "požičiam si", ex: "Can I borrow your pen? · I borrowed a book from the library." },
      { label: "lend", text: "požičiam niekomu", ex: "Can you lend me your pen? · She lent me her notes." },
      { label: "Pozor", text: "❌ Can you borrow me…? → ✅ Can you lend me…?" }
    ],
    example: { en: "She lent me her notes, so I borrowed them for the weekend.", sk: "Požičala mi poznámky, tak som si ich na víkend požičal." },
    tip: "Borrow si berieš (b = beriem), lend požičiavaš ďalej."
  },
  {
    kind: "trick",
    id: "too-vs-very",
    emoji: "🌶️",
    title: "Too vs very",
    hook: "Too = príliš (negatívne – nedá sa to). Very = veľmi (neutrálne).",
    lines: [
      { label: "too", text: "príliš – problém", ex: "This coffee is too hot to drink." },
      { label: "very", text: "veľmi – len konštatuješ", ex: "This coffee is very hot." },
      { label: "too + prídavné meno + to", text: "príliš na to, aby…", ex: "I'm too tired to cook." }
    ],
    example: { en: "The room is very small, but it isn't too small for us.", sk: "Izba je veľmi malá, ale nie je pre nás príliš malá." },
    tip: "Ak môžeš povedať „príliš“, je to too; „veľmi“ je very."
  },
  {
    kind: "trick",
    id: "question-tags",
    emoji: "🏓",
    title: "Question tags: ping-pong",
    hook: "Kladná veta → záporný tag; záporná veta → kladný tag. Pomocné sloveso len zopakuj.",
    lines: [
      { label: "klad → zápor", text: "You're a student, aren't you?", ex: "She likes tea, doesn't she?" },
      { label: "zápor → klad", text: "You don't smoke, do you?", ex: "He isn't here, is he?" },
      { label: "pomocné sloveso", text: "can → can't you? · went → didn't they?", ex: "They went home, didn't they?" }
    ],
    example: { en: "It's a nice day, isn't it? You don't like coffee, do you?", sk: "Je pekný deň, však? Kávu nemáš rád, však nie?" },
    tip: "Tag je vždy opak vety – ako ping-pong: áno → nie, nie → áno."
  },
  {
    kind: "trick",
    id: "already-yet-still",
    emoji: "🕰️",
    title: "Already, yet, still",
    hook: "Already = už (stalo sa). Yet = ešte (otázka a zápor). Still = stále (trvá).",
    lines: [
      { label: "already", text: "už – skôr, ako čakáme", ex: "I've already finished." },
      { label: "yet", text: "ešte – v otázke a zápore", ex: "Have you finished yet? – I haven't finished yet." },
      { label: "still", text: "stále – dej trvá", ex: "He's still working." }
    ],
    example: { en: "I've already eaten, but she hasn't eaten yet – she's still waiting.", sk: "Ja som sa už najedol, ale ona sa ešte nejedla – stále čaká." },
    tip: "Already = hotovo, yet = otázka/zápor, still = trvá to ďalej."
  },

  // ================= NOVÁ KATEGÓRIA: VÝSLOVNOSŤ =================
  {
    kind: "pron",
    id: "pr-th",
    emoji: "👅",
    title: "TH: jazyk medzi zuby",
    hook: "Pri th sa špička jazyka oprie o horné zuby a vzduch ide popri nej – nikdy nie „t“, „s“ ani „d“.",
    lines: [
      { label: "think /θ/", text: "tichý zvuk – bez hlasu", ex: "think · three · thanks · through" },
      { label: "this /ð/", text: "znejúci – ako „d“ so vzduchom", ex: "this · that · they · mother" },
      { label: "Pozor", text: "three ≠ tree · think ≠ sink · they ≠ day", ex: "Three trees – tri stromy." }
    ],
    example: { en: "I think that these three things are worth trying.", sk: "Myslím, že tieto tri veci stoja za vyskúšanie." },
    tip: "Jazyk musí byť vidieť medzi zubami – potom vzduch ide popri zuboch, nie cez ne."
  },
  {
    kind: "pron",
    id: "pr-vw",
    emoji: "💋",
    title: "V vs W: pery a zuby",
    hook: "V = horné zuby sa dotýkajú spodnej pery. W = pery zaoblené ako pri „u“ – zuby sa ničoho nedotýkajú.",
    lines: [
      { label: "V", text: "zuby na pere", ex: "very · voice · visit · vest" },
      { label: "W", text: "pery ako „u“", ex: "water · week · wine · west" },
      { label: "Pozor", text: "very ≠ wary · vest ≠ west · vet ≠ wet" }
    ],
    example: { en: "We visited a very wet village in the west.", sk: "Navštívili sme veľmi mokrú dedinu na západe." },
    tip: "Pred W si povedz „u“ – pery sa samy zaoblia: u-water, u-week."
  },
  {
    kind: "pron",
    id: "pr-ae",
    emoji: "😬",
    title: "Æ vs E: široký a úzky úsmev",
    hook: "Æ (cat, man) je široké – ústa ako pri „a“; E (bed, men) je úzke – ako slovenské „e“.",
    lines: [
      { label: "æ", text: "široké, otvorené", ex: "cat · man · bad · hand · happy" },
      { label: "e", text: "úzke, krátke", ex: "bed · men · said · head · pen" },
      { label: "Pozor", text: "man ≠ men · bad ≠ bed · pan ≠ pen" }
    ],
    example: { en: "That man said the bed was bad.", sk: "Ten muž povedal, že tá posteľ bola zlá." },
    tip: "Pri æ sa usmej naširoko a otvor ústa; pri e drž úsmev úzky."
  },
  {
    kind: "pron",
    id: "pr-long",
    emoji: "📏",
    title: "Krátke vs dlhé samohlásky: sit × seat",
    hook: "Dĺžka mení význam: sit (sedieť) ≠ seat (sedačka), live (žiť) ≠ leave (odísť).",
    lines: [
      { label: "krátke", text: "rýchlo a krátko", ex: "sit · live · bit · fill · ship" },
      { label: "dlhé", text: "natiahnuté", ex: "seat · leave · beat · feel · sheep" },
      { label: "Pozor", text: "ship (loď) ≠ sheep (ovca) · live ≠ leave" }
    ],
    example: { en: "Please sit in this seat and don't leave.", sk: "Sadni si prosím na toto sedadlo a neodchádzaj." },
    tip: "Dlhú samohlásku natiahni ako dve slabiky: se-eat, le-eave – pomáha rytmus."
  },
  {
    kind: "pron",
    id: "pr-ed",
    emoji: "🔚",
    title: "-ed a -s: tri zvuky na konci",
    hook: "-ed má tri výslovnosti: /t/ po sykavkách, /d/ po znených a /ɪd/ po t, d. A -s znie ako /s/, /z/ alebo /ɪz/.",
    lines: [
      { label: "-ed", text: "/t/ · /d/ · /ɪd/", ex: "worked /t/ · played /d/ · wanted /ɪd/" },
      { label: "-s", text: "/s/ · /z/ · /ɪz/", ex: "books /s/ · dogs /z/ · boxes /ɪz/" },
      { label: "Pozor", text: "wanted = 2 slabiky (won-tid), nie „wontd“" }
    ],
    example: { en: "She watched a film, played two games and wanted more.", sk: "Pozrela film, zahrala dve hry a chcela viac." },
    tip: "Po /t, d/ sa pridáva celá slabika „id“ – preto wanted znie ako „won-tid“."
  },
  {
    kind: "pron",
    id: "pr-stress",
    emoji: "🥁",
    title: "Prízvuk: kde je to „ťuknutie“",
    hook: "Angličtina má prízvuk na jednej slabike – tú silnú vytlieskaj: PHOtograph, phoTOgraphy, inforMAtion.",
    lines: [
      { label: "-tion / -sion", text: "prízvuk je na slabike pred ňou", ex: "inforMAtion · deCIsion · eduCAtion" },
      { label: "-ity", text: "tiež predposledná slabika", ex: "aBIlity · possiBIlity · univerSity" },
      { label: "Pozor", text: "photograph → phoTOgraphy (prízvuk sa posúva)" }
    ],
    example: { en: "Photography is my favourite hobby.", sk: "Fotografovanie je moja obľúbená záľuba." },
    tip: "V slovenčine je prízvuk na prvej slabike – v angličtine sa presúva: „inforMÁcia“ → inforMAtion."
  },
  {
    kind: "pron",
    id: "pr-schwa",
    emoji: "😶",
    title: "Schwa /ə/: slabiky, ktoré takmer zmiznú",
    hook: "Neprízvučné samohlásky sa stiahnu na krátke „ə“ (mäkké „e“): banana = b-NA-nə, chocolate = CHOC-lət.",
    lines: [
      { label: "banana", text: "/bəˈnɑːnə/", ex: "b-NA-nə – stredná slabika je silná" },
      { label: "computer", text: "/kəmˈpjuːtə/", ex: "kəm-PJU-tə" },
      { label: "chocolate", text: "/ˈtʃɒklət/", ex: "CHOC-lət – tri písmená „o“ zmiznú" }
    ],
    example: { en: "A computer and a chocolate bar – both have a schwa.", sk: "Počítač a čokoládová tyčinka – v oboch je schwa." },
    tip: "Nesnaž sa vysloviť každú samohlásku naplno – schwa zrýchli reč a zníži slovenský prízvuk."
  },
  {
    kind: "pron",
    id: "pr-linking",
    emoji: "🔗",
    title: "Počúvanie: want to → wanna",
    hook: "V hovorovej reči sa slová zlievajú: want to → wanna, going to → gonna, got to → gotta.",
    lines: [
      { label: "wanna", text: "want to", ex: "I wanna go home. (chcem ísť domov)" },
      { label: "gonna", text: "going to", ex: "I'm gonna call you later." },
      { label: "gotta", text: "got to / have got to", ex: "I gotta go now." }
    ],
    example: { en: "I'm gonna tell you what I wanna do.", sk: "Poviem ti, čo chcem urobiť." },
    tip: "Tieto skrátené tvary nepíš do testov, ale v počúvaní (seriály, podcasty) ich stretneš stále – teraz ich rozpoznáš."
  },

  // ================= ĎALŠIA VÁRKA: RIEKANKY =================
  {
    kind: "rhyme",
    id: "rh-questions",
    emoji: "🎵",
    title: "Otázkové slová: 5 W + H",
    verses: [
      "WHAT je čo, WHERE je kde,",
      "WHEN je kedy, WHY je prečo,",
      "WHO je kto a HOW je ako –",
      "šesť slov a rozhovor ti ide!"
    ],
    note: "Otázkové slová stoja vždy na začiatku vety: Where do you live? How often…? What time…?",
    example: "Where did you go, and why?"
  },
  {
    kind: "rhyme",
    id: "rh-some-any",
    emoji: "🎵",
    title: "Some vs any",
    verses: [
      "SOME mám – some bread, some money,",
      "ANY riešim – Do you have any?",
      "V otázke a v zápore any,",
      "v kladnej vete some – a hotovo!"
    ],
    note: "Výnimka: zdvorilá ponuka „Would you like some tea?“ (some znie prirodzenejšie).",
    example: "I have some time. Do you have any questions?"
  },
  {
    kind: "rhyme",
    id: "rh-a-an",
    emoji: "🎵",
    title: "A vs an podľa zvuku",
    verses: [
      "AN pred samohláskou zvuku:",
      "an apple, an hour, an egg,",
      "A pred všetkým ostatným:",
      "a book, a university, a one-way ticket!"
    ],
    note: "Rozhoduje zvuk: an hour (h nepočuť), ale a university (číta sa „jú“) a a one-way ticket (číta sa „uan“).",
    example: "I need an umbrella – and a one-way ticket."
  },

  // ================= ĎALŠIA VÁRKA: ZAUJÍMAVOSTI =================
  {
    kind: "fact",
    id: "fact-days",
    emoji: "📅",
    title: "Dni a mesiace: bohovia a cisári",
    text: "Sunday je deň Slnka, Monday deň Mesiaca; Wednesday = Woden, Thursday = Thor, Friday = Frigg. Mesiace: January podľa boha Janusa, March podľa Marsa, July podľa Júlia Caesara a August podľa cisára Augusta.",
    word: "Thursday"
  },
  {
    kind: "fact",
    id: "fact-money",
    emoji: "🪙",
    title: "Money = bohyňa Juno Moneta",
    text: "Money je z latinčiny moneta – Rímska mincovňa sídlila v chráme bohyne Juno Moneta. Z rovnakého slova vzniklo aj mint (mincovňa).",
    word: "money"
  },
  {
    kind: "fact",
    id: "fact-deadline",
    emoji: "⏱️",
    title: "Deadline = „mŕtva čiara“",
    text: "Deadline je z prostredia vojnových táborov: za čiarou, ktorú nesmel zajatec prekročiť, hrozila smrť – doslova „mŕtva čiara“. Dnes je to najneskorší termín.",
    word: "deadline"
  },
  {
    kind: "fact",
    id: "fact-freelance",
    emoji: "🗡️",
    title: "Freelance = voľná kopija",
    text: "Freelance je zo stredoveku: „free lance“ bola kopija, ktorú si rytier bez pána požičal komukoľvek, kto zaplatil. Dnes je to práca na voľnej nohe.",
    word: "freelance"
  },
  {
    kind: "fact",
    id: "fact-school",
    emoji: "🎒",
    title: "School = voľný čas",
    text: "School je z gréckeho scholé = voľný čas (ten, keď sa človek mohol venovať učeniu). Rovnaký koreň majú scholar aj scholarship.",
    word: "school"
  },
  {
    kind: "fact",
    id: "fact-food",
    emoji: "🍫",
    title: "Čokoláda a paradajka z Mexika",
    text: "Chocolate je z aztéckeho jazyka nahuatl (xocolātl), tomato z tomatl. Z indických jazykov máme shampoo (chāmpo), pyjama, bungalow aj jungle (jangal).",
    word: "chocolate"
  },

  // ================= VÁRKA 3: VÝSLOVNOSŤ, FÍGLE, RIEKANKY, ZAUJÍMAVOSTI =================
  {
    kind: "pron",
    id: "pr-ough",
    emoji: "🪄",
    title: "„ough“ sa číta na šesť spôsobov",
    hook: "Tie isté štyri písmená, šesť rôznych zvukov: though, through, tough, thought, cough, bough.",
    lines: [
      { label: "though · bough", text: "znie ako /əʊ/ („ou“)", ex: "though (hoci) · bough (konár)" },
      { label: "through", text: "znie ako dlhé /uː/ („ú“)", ex: "through the tunnel" },
      { label: "tough · rough", text: "znie ako /ʌf/ („af“)", ex: "tough (tvrdý) · rough (drsný)" },
      { label: "thought · bought", text: "znie ako /ɔːt/ („ót“)", ex: "thought (myslel) · bought (kúpil)" },
      { label: "cough", text: "znie ako /ɒf/ („of“)", ex: "cough (kašeľ)" }
    ],
    example: { en: "I thought the road through the forest was too rough to drive.", sk: "Myslel som, že cesta cez les bola príliš drsná na jazdu." },
    tip: "Nauč sa ich ako celé slová (though, through, tough, thought, cough) – žiadne pravidlo tu neplatí."
  },
  {
    kind: "pron",
    id: "pr-homophones",
    emoji: "🔤",
    title: "Homofóny: znejú rovnako, píšu sa inak",
    hook: "Rovnaký zvuk, iný pravopis – a iný význam: two / to / too, their / there / they're, your / you're.",
    lines: [
      { label: "two · to · too", text: "dva · do/k · tiež/príliš", ex: "I want to go too – you two stay here." },
      { label: "their · there · they're", text: "ich · tam · sú", ex: "They're over there with their friends." },
      { label: "your · you're", text: "tvoj · si", ex: "You're going to love your new job." },
      { label: "ďalšie dvojice", text: "hear/here · write/right · knew/new · see/sea", ex: "I knew about the new plan." }
    ],
    example: { en: "You're going to love your new job there.", sk: "Nová práca sa ti tam bude páčiť." },
    tip: "Pri písaní sa opýtaj: píšem „tam“ alebo „ich“? Podľa toho je there alebo their."
  },
  {
    kind: "trick",
    id: "look-see-watch",
    emoji: "👀",
    title: "See, look, watch",
    hook: "See = vidieť (očami, nezámerne). Look at = pozrieť sa (zámerne, na statické veci). Watch = sledovať (pohyb, TV).",
    lines: [
      { label: "see", text: "vidieť – ani neviem ako", ex: "I can see the mountain from my window." },
      { label: "look at", text: "pozrieť sa na (vždy so at)", ex: "Look at this photo!" },
      { label: "watch", text: "sledovať pohyb alebo TV", ex: "We watched a film / a match." }
    ],
    example: { en: "I saw a man watching us while we were looking at the map.", sk: "Videl som muža, ako nás sledoval, keď sme sa pozerali na mapu." },
    tip: "„Pozerať televízor“ = watch TV, ale „pozrieť sa na hodinky“ = look at your watch."
  },
  {
    kind: "trick",
    id: "say-vs-tell",
    emoji: "💬",
    title: "Say vs tell",
    hook: "Say = hovoriť niečo (say something, say it, say that…). Tell = hovoriť niekomu (tell me, tell him, tell a story).",
    lines: [
      { label: "say", text: "bez osoby", ex: "She said she was tired. · He said nothing." },
      { label: "tell", text: "s osobou alebo vo väzbe", ex: "She told me she was tired. · tell a story · tell the truth" },
      { label: "Pozor", text: "❌ Can you say me…? → ✅ Can you tell me…?" }
    ],
    example: { en: "He said nothing, so I told him the truth.", sk: "Nič nepovedal, tak som mu povedal pravdu." },
    tip: "Ak vieš vo vete doplniť „komu“, patrí tam tell."
  },
  {
    kind: "trick",
    id: "few-vs-little",
    emoji: "🔢",
    title: "A few vs a little (a málo)",
    hook: "Few / a few = počítateľné (friends, books). Little / a little = nepočítateľné (time, money). A few / a little = trochu (stačí to); few / little bez „a“ = skoro žiadne.",
    lines: [
      { label: "a few / few", text: "s počítateľným podstatným menom", ex: "I have a few friends here. (pár) · Few people came. (skoro nikto)" },
      { label: "a little / little", text: "s nepočítateľným", ex: "I have a little time. (trochu) · Little time left. (skoro žiadny)" }
    ],
    example: { en: "We have a little money and a few ideas – but very little time.", sk: "Máme trochu peňazí a pár nápadov – ale veľmi málo času." },
    tip: "„A“ naviac veľa zmení: a few = pár (mám), few = skoro žiadne (nemám)."
  },
  {
    kind: "rhyme",
    id: "rh-be",
    emoji: "🎵",
    title: "Be: am / is / are",
    verses: [
      "I am, you are, he is – a tak ďalej:",
      "we are, you are, they are – to si pamätaj!",
      "Otázka: Am I? Are you? Is she?",
      "Zápor: I'm not, you aren't, she isn't – a hotovo!"
    ],
    note: "Minulosť: I was, you were, he/she/it was, we/you/they were.",
    example: "I am ready. Are you ready? She isn't ready."
  },
  {
    kind: "rhyme",
    id: "rh-have-has",
    emoji: "🎵",
    title: "Have / has a don't",
    verses: [
      "I have, you have, we have, they have,",
      "len he, she, it má has – a máš to, bravo!",
      "Zápor: don't have – a pri he, she, it:",
      "doesn't have – a máš to hneď!"
    ],
    note: "Have got = have v hovorovej reči (I've got / He's got). Otázka: Do you have…? / Have you got…?",
    example: "He has a car, but he doesn't have a bike."
  },
  {
    kind: "fact",
    id: "fact-ok",
    emoji: "👌",
    title: "OK = „oll korrect“",
    text: "Legenda hovorí, že OK vzniklo v roku 1839 v Bostone ako výsmešná skratka „oll korrect“ (all correct = všetko správne). Dnes je to najznámejší výraz na svete.",
    word: "OK"
  },
  {
    kind: "fact",
    id: "fact-hobby",
    emoji: "🎠",
    title: "Hobby = hojdací kôň",
    text: "Hobby je z anglického hobby horse – hojdací kôň. V 19. storočí to bola obľúbená detská hračka, z ktorej sa slovo prenieslo na obľúbené voľnočasové aktivity.",
    word: "hobby"
  },
  {
    kind: "fact",
    id: "fact-panic",
    emoji: "😱",
    title: "Panika = z boha Pana",
    text: "Panic je z gréckeho boha Pana – podľa povesti jeho krik v noci vyľakal ľudí natoľko, že z toho slova vznikol pojem pre bezdôvodný strach.",
    word: "panic"
  },
  {
    kind: "fact",
    id: "fact-museum",
    emoji: "🏛️",
    title: "Múzeum = dom Múz",
    text: "Museum je z gréckeho mouseion – chrám Múz, patrónok umení a vied. Z rovnakého koreňa je aj music (hudba).",
    word: "museum"
  },

  // ================= DUELY – ĎALŠIA VÁRKA =================
  {
    kind: "duel",
    id: "speak-vs-talk",
    title: "speak alebo talk?",
    accent: "alebo",
    question: "Opýtaj sa: Ide o jazyk a oficiálnu situáciu, alebo o rozhovor?",
    left: {
      label: "Jazyk a oficiálne situácie",
      word: "speak",
      when: ["Predmet: speak English, speak French", "Formálne: speak to the class, speak at a conference"],
      form: "speak + jazyk / speak to somebody",
      examples: [
        { en: "She speaks three languages.", sk: "Hovorí tromi jazykmi." },
        { en: "The manager will speak to the team.", sk: "Manažér prehovorí k tímu." }
      ]
    },
    right: {
      label: "Rozhovor medzi ľuďmi",
      word: "talk",
      when: ["talk to / talk with sb = rozprávať sa s niekým", "Neformálne: We talked for hours."],
      form: "talk to / talk with sb · talk about sth",
      examples: [
        { en: "I talked to my sister for an hour.", sk: "Hodinu som sa rozprával so sestrou." },
        { en: "Let's talk about it later.", sk: "Pohovoríme o tom neskôr." }
      ]
    },
    trap: {
      context: "„Hovoríš po anglicky?“",
      wrong: "Do you talk English?",
      right: "Do you speak English?"
    }
  },
  {
    kind: "duel",
    id: "rob-vs-steal",
    title: "rob alebo steal?",
    accent: "alebo",
    question: "Opýtaj sa: Okrádam osobu, alebo kradnem vec?",
    left: {
      label: "Niekomu – osoba je predmet",
      word: "rob",
      when: ["rob somebody = okradnúť niekoho (osoba)", "rob a bank, rob a house"],
      form: "rob + somebody / rob + miesto",
      examples: [
        { en: "Someone robbed the bank last night.", sk: "Niekto v noci vykradol banku." },
        { en: "They robbed an old man in the street.", sk: "Na ulici okradli starého muža." }
      ]
    },
    right: {
      label: "Vec – čo zmizlo",
      word: "steal",
      when: ["steal something = ukradnúť vec", "steal from sb = ukradnúť niekomu (niečo)"],
      form: "steal + something (from somebody)",
      examples: [
        { en: "Someone stole my bike.", sk: "Niekto mi ukradol bicykel." },
        { en: "He stole money from the till.", sk: "Ukradol peniaze z pokladne." }
      ]
    },
    trap: {
      context: "„Ukradli mi peňaženku.“",
      wrong: "They robbed my wallet.",
      right: "They stole my wallet."
    }
  },
  {
    kind: "duel",
    id: "remember-vs-remind",
    title: "remember alebo remind?",
    accent: "alebo",
    question: "Opýtaj sa: Pamätám si ja, alebo pripomínam niekomu?",
    left: {
      label: "Pamätať si (ja)",
      word: "remember",
      when: ["remember sth / remember doing", "remember to do = nezabudni urobiť"],
      form: "remember + (to) sloveso / podstatné meno",
      examples: [
        { en: "I remember my first day at school.", sk: "Pamätám si svoj prvý deň v škole." },
        { en: "Remember to lock the door.", sk: "Nezabudni zamknúť dvere." }
      ]
    },
    right: {
      label: "Pripomenúť (niekomu)",
      word: "remind",
      when: ["remind sb of sth = pripomenúť niekomu niečo", "remind sb to do sth = pripomenúť, aby…"],
      form: "remind + somebody + to / that…",
      examples: [
        { en: "Please remind me to call the doctor.", sk: "Pripomeň mi prosím, aby som zavolal lekárovi." },
        { en: "She reminds me of my mother.", sk: "Pripomína mi moju mamu." }
      ]
    },
    trap: {
      context: "„Pripomeň mi to zajtra.“",
      wrong: "Remember me it tomorrow.",
      right: "Remind me of it tomorrow."
    }
  },
  {
    kind: "duel",
    id: "teach-vs-learn",
    title: "teach alebo learn?",
    accent: "alebo",
    question: "Opýtaj sa: Učí niekto niekoho, alebo sa niekto učí?",
    left: {
      label: "Učiť (niekoho)",
      word: "teach",
      when: ["teach sb sth = učiť niekoho", "teach English, teach children"],
      form: "teach + somebody + something",
      examples: [
        { en: "She teaches English at a high school.", sk: "Učí angličtinu na strednej škole." },
        { en: "My grandfather taught me to swim.", sk: "Starý otec ma naučil plávať." }
      ]
    },
    right: {
      label: "Učiť sa (sám)",
      word: "learn",
      when: ["learn sth = učiť sa niečo", "learn to do = naučiť sa robiť"],
      form: "learn + something / learn to do",
      examples: [
        { en: "I'm learning Spanish this year.", sk: "Tento rok sa učím španielčinu." },
        { en: "He learned to play the guitar.", sk: "Naučil sa hrať na gitare." }
      ]
    },
    trap: {
      context: "„Učím sa po anglicky.“",
      wrong: "I teach English.",
      right: "I'm learning English."
    }
  },
  {
    kind: "duel",
    id: "fun-vs-funny",
    title: "fun alebo funny?",
    accent: "alebo",
    question: "Opýtaj sa: Je to zábava, alebo je to smiešne?",
    left: {
      label: "Zábava (baví ma to)",
      word: "fun",
      when: ["fun = zábava, pôžitok (have fun, it's fun)", "o činnosti: The party was fun."],
      form: "fun (podstatné meno / it's fun)",
      examples: [
        { en: "We had a lot of fun at the beach.", sk: "Na pláži sme sa veľmi zabávali." },
        { en: "The game was really fun.", sk: "Hra bola naozaj zábavná." }
      ]
    },
    right: {
      label: "Smiešne, vtipné",
      word: "funny",
      when: ["funny = vtipný, smiešny (rozosmeje ťa)", "o človeku alebo vtipe: He's so funny."],
      form: "funny (prídavné meno: a funny story)",
      examples: [
        { en: "That's a funny joke!", sk: "To je vtipný vtip!" },
        { en: "Why are you laughing? Is it funny?", sk: "Prečo sa smeješ? Je to smiešne?" }
      ]
    },
    trap: {
      context: "„Včera sme sa skvelo zabávali.“",
      wrong: "We had very funny yesterday.",
      right: "We had a lot of fun yesterday."
    }
  },
  {
    kind: "duel",
    id: "bored-vs-boring",
    title: "bored alebo boring?",
    accent: "alebo",
    question: "Opýtaj sa: Nudí sa ten človek, alebo tá vec nudí?",
    left: {
      label: "Človek sa nudí (-ed)",
      word: "bored",
      when: ["bored = nudí sa (pocit človeka)", "interested, excited, tired… rovnako -ed"],
      form: "be / feel + bored",
      examples: [
        { en: "The children were bored at the party.", sk: "Deti sa na oslave nudili." },
        { en: "I'm bored – let's go out.", sk: "Nudím sa – poďme von." }
      ]
    },
    right: {
      label: "Vec nudí (-ing)",
      word: "boring",
      when: ["boring = nudný (vlastnosť veci)", "interesting, exciting, tiring… rovnako -ing"],
      form: "a boring film / book / lesson",
      examples: [
        { en: "The film was really boring.", sk: "Film bol naozaj nudný." },
        { en: "I have a boring job.", sk: "Mám nudnú prácu." }
      ]
    },
    trap: {
      context: "„Nudí ma to.“",
      wrong: "I am boring.",
      right: "I am bored (with it)."
    }
  },
  {
    kind: "duel",
    id: "between-vs-among",
    title: "between alebo among?",
    accent: "alebo",
    question: "Opýtaj sa: Medzi dvoma, alebo v skupine?",
    left: {
      label: "Medzi dvoma (alebo každým zvlášť)",
      word: "between",
      when: ["between A and B", "between the two houses, between you and me"],
      form: "between + A and B",
      examples: [
        { en: "The bank is between the bakery and the pharmacy.", sk: "Banka je medzi pekárňou a lekárňou." },
        { en: "We shared the pizza between the two of us.", sk: "Pizzu sme si rozdelili medzi sebou dvaja." }
      ]
    },
    right: {
      label: "V skupine viacerých",
      word: "among",
      when: ["among + tri a viac / skupina", "among the trees, among friends"],
      form: "among + skupina / množstvo",
      examples: [
        { en: "She found the keys among the toys.", sk: "Našla kľúče medzi hračkami." },
        { en: "The house is hidden among the trees.", sk: "Dom je ukrytý medzi stromami." }
      ]
    },
    trap: {
      context: "„Sme medzi priateľmi.“ (v skupine priateľov)",
      wrong: "We are between friends.",
      right: "We are among friends."
    }
  },
  {
    kind: "duel",
    id: "beside-vs-besides",
    title: "beside alebo besides?",
    accent: "alebo",
    question: "Opýtaj sa: Je to vedľa (pri), alebo okrem (navyše)?",
    left: {
      label: "Vedľa, pri",
      word: "beside",
      when: ["beside = vedľa, pri (miesto)", "sit beside me, beside the window"],
      form: "beside + podstatné meno (miesto)",
      examples: [
        { en: "Come and sit beside me.", sk: "Poď si sadnúť vedľa mňa." },
        { en: "There's a lamp beside the bed.", sk: "Vedľa postele je lampa." }
      ]
    },
    right: {
      label: "Okrem, navyše",
      word: "besides",
      when: ["besides = okrem, navyše", "Besides, … = Navyše, …"],
      form: "besides + podstatné meno / besides, …",
      examples: [
        { en: "Besides English, she speaks French.", sk: "Okrem angličtiny hovorí po francúzsky." },
        { en: "I don't want to go – besides, I'm tired.", sk: "Nechcem ísť – navyše som unavený." }
      ]
    },
    trap: {
      context: "„Okrem toho je to drahé.“",
      wrong: "Beside that, it's expensive.",
      right: "Besides that, it's expensive."
    }
  },
  {
    kind: "duel",
    id: "as-vs-like",
    title: "as alebo like?",
    accent: "alebo",
    question: "Opýtaj sa: Je to ako v skutočnosti (funkcia), alebo sa to len podobá?",
    left: {
      label: "Ako v skutočnosti (+ veta, funkcia)",
      word: "as",
      when: ["as + veta (podmet + sloveso)", "as = v postavení/funkcii: work as a teacher"],
      form: "as + veta / as + podstatné meno (funkcia)",
      examples: [
        { en: "She works as a nurse.", sk: "Pracuje ako zdravotná sestra." },
        { en: "Do as I say, not as I do.", sk: "Rob ako hovorím, nie ako robím." }
      ]
    },
    right: {
      label: "Podoba (like + podstatné meno)",
      word: "like",
      when: ["like + podstatné meno / zámeno", "like me, like a child, like this"],
      form: "like + podstatné meno (podoba)",
      examples: [
        { en: "He looks like his father.", sk: "Vyzerá ako jeho otec." },
        { en: "It tastes like chocolate.", sk: "Chutí ako čokoláda." }
      ]
    },
    trap: {
      context: "„Robí ako učiteľ.“ (je učiteľ)",
      wrong: "He works like a teacher.",
      right: "He works as a teacher."
    }
  },
  {
    kind: "duel",
    id: "so-vs-such",
    title: "so alebo such?",
    accent: "alebo",
    question: "Opýtaj sa: Nasleduje prídavné meno, alebo podstatné meno?",
    left: {
      label: "Pred prídavným menom",
      word: "so",
      when: ["so + prídavné meno / príslovka", "so hot, so fast, so many / much"],
      form: "so + adj/adv (+ that)",
      examples: [
        { en: "It's so cold today!", sk: "Dnes je taká zima!" },
        { en: "He speaks so quickly.", sk: "Hovorí tak rýchlo." }
      ]
    },
    right: {
      label: "Pred podstatným menom",
      word: "such",
      when: ["such + (a/an) + príd. meno + podstatné meno", "such a nice day, such beautiful weather"],
      form: "such + (a/an) + adj + noun",
      examples: [
        { en: "It was such a nice day.", sk: "Bol to taký pekný deň." },
        { en: "They're such good friends.", sk: "Sú to takí dobrí priatelia." }
      ]
    },
    trap: {
      context: "„Bolo také chladné počasie!“",
      wrong: "It was so a cold weather.",
      right: "It was such cold weather."
    }
  },
  {
    kind: "duel",
    id: "hear-vs-listen",
    title: "hear alebo listen to?",
    accent: "alebo",
    question: "Opýtaj sa: Počujem to (aj keby som nechcel), alebo to zámerne počúvam?",
    left: {
      label: "Počuť – nezámerne",
      word: "hear",
      when: ["hear sth = počuť (zvuk príde k tebe)", "I can hear you. · Did you hear that?"],
      form: "hear + podstatné meno / sloveso",
      examples: [
        { en: "I can hear music from the next room.", sk: "Počujem hudbu z vedľajšej izby." },
        { en: "Did you hear what she said?", sk: "Počul si, čo povedala?" }
      ]
    },
    right: {
      label: "Počúvať – zámerne",
      word: "listen to",
      when: ["listen to sth/sb = počúvať (vždy s to)", "listen to music, listen to me"],
      form: "listen to + podstatné meno / osoba",
      examples: [
        { en: "I listen to podcasts every morning.", sk: "Každé ráno počúvam podcasty." },
        { en: "Listen to this song!", sk: "Vypočuj si túto pesničku!" }
      ]
    },
    trap: {
      context: "„Počúvam rádio.“",
      wrong: "I hear the radio.",
      right: "I listen to the radio."
    }
  },
  {
    kind: "duel",
    id: "wear-vs-put-on",
    title: "wear alebo put on?",
    accent: "alebo",
    question: "Opýtaj sa: Mám to na sebe (stav), alebo si to práve obliekam (dej)?",
    left: {
      label: "Nosiť – stav",
      word: "wear",
      when: ["wear clothes / glasses / a watch = mať na sebe, nosiť", "She wears glasses."],
      form: "wear + oblečenie (a watch, glasses)",
      examples: [
        { en: "She wears a red coat.", sk: "Má na sebe červený kabát." },
        { en: "He wears glasses every day.", sk: "Každý deň nosí okuliare." }
      ]
    },
    right: {
      label: "Obliecť si – dej",
      word: "put on",
      when: ["put on clothes = obliecť si (vziať na seba)", "Put on your shoes before you go out."],
      form: "put on + oblečenie",
      examples: [
        { en: "Put on your jacket – it's cold.", sk: "Obleč si bundu – je zima." },
        { en: "She put on her coat and left.", sk: "Obliekla si kabát a odišla." }
      ]
    },
    trap: {
      context: "„Mám na sebe nové šaty.“",
      wrong: "I put on new dress.",
      right: "I'm wearing a new dress."
    }
  },

  // ================= C1 FÍGLE =================
  {
    kind: "trick",
    id: "inversion-after-negative",
    emoji: "🔄",
    title: "Inverzia: Never have I seen…",
    hook: "Keď vetu začneš negatívnym výrazom (never, rarely, seldom, hardly, not only), podmet a pomocné sloveso sa vymenia – znie to ako otázka.",
    lines: [
      { label: "never", text: "Never + pomocné sloveso + podmet…", ex: "Never have I seen such a mess. (Nikdy som nevidel taký neporiadok.)" },
      { label: "rarely / seldom", text: "Rarely + pomocné sloveso + podmet…", ex: "Rarely does she complain. (Zriedka sa sťažuje.)" },
      { label: "not only… but also", text: "Po not only nasleduje inverzia", ex: "Not only did he apologise, but he also paid. (Nielenže sa ospravedlnil, ale aj zaplatil.)" }
    ],
    example: { en: "Never have I met anyone so patient.", sk: "Nikdy som nestretol nikoho takého trpezlivého." },
    tip: "Ak stojí negatívny výraz na začiatku vety, pomysli: otázka! (Have I… → Never have I…)"
  },
  {
    kind: "trick",
    id: "used-to-vs-be-used-to",
    emoji: "🔁",
    title: "Used to vs be used to",
    hook: "Used to do = kedysi som robil (už nie). Be used to doing = som zvyknutý robiť (stav teraz). Get used to doing = zvykám si.",
    lines: [
      { label: "used to + infinitív", text: "kedysi, už nie", ex: "I used to live in Bratislava. (býval som)" },
      { label: "be used to + -ing", text: "byť zvyknutý (teraz)", ex: "I'm used to living here. (som zvyknutý)" },
      { label: "get used to + -ing", text: "zvykať si (proces)", ex: "I'm getting used to working from home." }
    ],
    example: { en: "I used to walk to school, but now I'm used to taking the bus.", sk: "Kedysi som chodil do školy pešo, ale teraz som zvyknutý chodiť autobusom." },
    tip: "Po be/get used to nasleduje -ing; po used to nasleduje infinitív."
  },

  // ================= VÁRKA 4 =================
  {
    kind: "duel",
    id: "must-vs-have-to",
    title: "must alebo have to?",
    accent: "alebo",
    question: "Opýtaj sa: Hovorím sám za seba, alebo je to pravidlo zvonku?",
    left: {
      label: "Vnútorné odhodlanie, odporúčanie",
      word: "must",
      when: ["must = ja cítim, že treba (aj odporúčanie)", "Zápory: mustn't = nesmieš (zákaz)"],
      form: "S + must + sloveso",
      examples: [
        { en: "I must call my parents more often.", sk: "Musím častejšie volať rodičom." },
        { en: "You must try this cake!", sk: "Musíš ochutnať tú tortu!" }
      ]
    },
    right: {
      label: "Pravidlo, povinnosť zvonku",
      word: "have to",
      when: ["have to = pravidlo, zákon, situácia", "Zápory: don't have to = nemusíš (nie zákaz)"],
      form: "S + have/has to + sloveso",
      examples: [
        { en: "You have to wear a seat belt in every car.", sk: "V každom aute musíš mať bezpečnostný pás." },
        { en: "I have to work this Saturday.", sk: "Túto sobotu musím pracovať." }
      ]
    },
    trap: {
      context: "„Nesmieš tu fajčiť.“ (zákaz)",
      wrong: "You don't have to smoke here.",
      right: "You mustn't smoke here."
    }
  },
  {
    kind: "duel",
    id: "win-vs-earn",
    title: "win alebo earn?",
    accent: "alebo",
    question: "Opýtaj sa: Vyhral som niečo v súťaži, alebo som si to zaslúžil prácou?",
    left: {
      label: "Vyhrať (súťaž, cena)",
      word: "win",
      when: ["win a match, a prize, a competition", "win + niečo (nie „win somebody“ v tomto význame)"],
      form: "win + súťaž / cena",
      examples: [
        { en: "Our team won the cup last year.", sk: "Náš tím minulý rok vyhral pohár." },
        { en: "She won first prize in the contest.", sk: "Vyhrala prvú cenu v súťaži." }
      ]
    },
    right: {
      label: "Zarobiť, vyslúžiť si",
      word: "earn",
      when: ["earn money = zarobiť peniaze", "earn respect = získať si rešpekt"],
      form: "earn + peniaze / rešpekt",
      examples: [
        { en: "He earns a good salary as an engineer.", sk: "Ako inžinier zarába dobrý plat." },
        { en: "You have to earn your colleagues' trust.", sk: "Dôveru kolegov si musíš zaslúžiť." }
      ]
    },
    trap: {
      context: "„Zarobila si tie peniaze poctivo.“",
      wrong: "You won that money honestly.",
      right: "You earned that money honestly."
    }
  },
  {
    kind: "trick",
    id: "the-more-the-more",
    emoji: "📈",
    title: "The more…, the more… (čím…, tým…)",
    hook: "Porovnávací stupeň dvakrát za sebou: The + komparatív, the + komparatív = čím…, tým…",
    lines: [
      { label: "the more…, the more…", text: "čím viac…, tým viac…", ex: "The more you practise, the more confident you become." },
      { label: "the sooner…, the better", text: "čím skôr, tým lepšie", ex: "The sooner we leave, the better." },
      { label: "Pozor", text: "nikdy nie „more you practise, more confident“ – bez the to nefunguje" }
    ],
    example: { en: "The harder I study, the less I seem to remember.", sk: "Čím viac sa učím, tým menej si pamätám." },
    tip: "Vždy začni „the“: The more… the more…, The sooner… the better."
  },
  {
    kind: "trick",
    id: "i-wish",
    emoji: "🌠",
    title: "I wish: prítomnosť vs minulosť",
    hook: "I wish + past simple = želám si niečo teraz (I wish I had more time). I wish + past perfect = ľutujem niečo minulé (I wish I had studied more).",
    lines: [
      { label: "I wish + past simple", text: "želanie o prítomnosti", ex: "I wish I knew the answer. (Kiež by som vedel…)" },
      { label: "I wish + past perfect", text: "ľútosť o minulosti", ex: "I wish I had studied harder. (Kiež by som bol viac študoval.)" },
      { label: "Pozor", text: "po I wish sa v angličtine nepoužíva will: ❌ I wish I will have more time" }
    ],
    example: { en: "I wish I had more free time – and I wish I hadn't wasted yesterday.", sk: "Kiež by som mal viac voľného času – a kiež by som nemárnil včera." },
    tip: "Prítomnosť → minulý čas (past simple); minulosť → predminulý čas (past perfect)."
  },
  {
    kind: "rhyme",
    id: "rh-plurals",
    emoji: "🎵",
    title: "Plural: -s, -es, -ies",
    verses: [
      "Jedno -s, dve -s – koncovka -s,",
      "po s, š, č, x pridaj -es,",
      "y sa mení na -ies:",
      "city → cities, baby → babies!"
    ],
    note: "Po spoluhláske pred y je -ies (city → cities), po samohláske ostáva -s (boy → boys). Nepravidelné: man → men, child → children, woman → women, tooth → teeth.",
    example: "Two cities, three children and four men."
  },
  {
    kind: "fact",
    id: "fact-hello",
    emoji: "👋",
    title: "Hello = telefónne pozdrav",
    text: "Ako pozdrav na telefóne ho preslávil Thomas Edison v roku 1877 – vraj preto, že sa ľahko vyslovuje. Pôvodne to bolo citoslovce prekvapenia (ako „haló“).",
    word: "hello"
  },
  {
    kind: "fact",
    id: "fact-quiz",
    emoji: "❓",
    title: "Quiz = stávka v dublinskej divadle",
    text: "Podľa legendy sa slovo quiz zrodilo v 18. storočí v Dublini: divadelný manažér sa stavil, že do jedného dňa vymyslí slovo, ktoré nikto nepozná, a napísal ho po stenách mesta. Pravda je možno nudnejšia – slovo sa jednoducho objavilo vtedy v slangu.",
    word: "quiz"
  }
];
