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
      { wrong: "I'm living here since 2019.", right: "I've lived here since 2019.", why: "since + trvá do teraz → present perfect." }
    ]
  }
];
