/* Engli – gramatika (17 tém, 102 otázok, úrovne A1–C1)
   Typy otázok:
   - choice: { type, q, options[], answer (index), why }
   - fill:   { type, q (obsahuje ___), hint, accept[], why }
   - order:  { type, sk, answer, why }  (tokeny = answer.split(' ')) */
window.ENG_DATA = window.ENG_DATA || {};

ENG_DATA.grammar = [
  {
    id: "present-simple",
    title: "Present simple",
    level: "A1",
    rule: "Používame ho na zvyky, rutiny a všeobecné pravdy. Pri he / she / it pridávame -s alebo -es (go → goes). Otázka a zápor: do / does + not + základný tvar (Does she like…? She doesn't like…).",
    questions: [
      { type: "choice", q: "She ___ to school every morning.", options: ["go", "goes", "going", "went"], answer: 1, why: "Pri „she“ má sloveso v tretej osobe -es: she goes." },
      { type: "fill", q: "My brother ___ TV in the morning.", hint: "not / watch", accept: ["doesn't watch", "does not watch"], why: "Zápor v tretej osobe: does not + základný tvar (watch)." },
      { type: "choice", q: "___ you like coffee?", options: ["Do", "Does", "Are", "Is"], answer: 0, why: "S „you“ tvoríme otázku pomocou do: Do you like…?" },
      { type: "order", sk: "Každú sobotu upratujeme dom.", answer: "We clean the house every Saturday.", why: "Prítomný čas jednoduchý pre zvyky; príslovka frekvencie je na konci vety." },
      { type: "fill", q: "He ___ a doctor.", hint: "be", accept: ["is"], why: "Sloveso byť: I am, you / we / they are, he / she / it is." },
      { type: "choice", q: "Water ___ at 100 degrees Celsius.", options: ["boil", "boils", "is boiling", "boiled"], answer: 1, why: "Všeobecná pravda → present simple; tretia osoba: boils." }
    ]
  },
  {
    id: "present-continuous",
    title: "Present continuous",
    level: "A1",
    rule: "Dej, ktorý prebieha práve teraz alebo v tomto období: am / is / are + sloveso s -ing. Často s výrazmi now, at the moment, Look!, Listen!",
    questions: [
      { type: "choice", q: "Look! It ___ outside.", options: ["rains", "is raining", "rained", "rain"], answer: 1, why: "„Look!“ upozorňuje na dej práve teraz → present continuous." },
      { type: "fill", q: "They ___ football at the moment.", hint: "play", accept: ["are playing"], why: "They + are + sloveso s -ing: are playing." },
      { type: "choice", q: "I ___ my homework now.", options: ["do", "am doing", "does", "did"], answer: 1, why: "Now → dej práve prebieha: am doing." },
      { type: "choice", q: "What ___ you doing?", options: ["are", "do", "is", "did"], answer: 0, why: "Otázka: what + are + podmet + -ing (you → are)." },
      { type: "fill", q: "He ___ to me.", hint: "not / listen", accept: ["isn't listening", "is not listening"], why: "Zápor: is not (isn't) + listening." },
      { type: "order", sk: "Práve teraz sa učíme angličtinu.", answer: "We are learning English right now.", why: "Present continuous s výrazom „right now“." }
    ]
  },
  {
    id: "plural-articles",
    title: "Množné číslo a a / an",
    level: "A1",
    rule: "Pred jednotlivým počítateľným podstatným menom stojí a / an (an pred samohláskou: an apple). Množné číslo tvoríme -s / -es, nepravidelné tvary treba vedieť (child → children, woman → women, man → men, loaf → loaves).",
    questions: [
      { type: "choice", q: "I have ___ apple every day.", options: ["a", "an", "the", "some"], answer: 1, why: "Pred samohláskou (apple) používame an." },
      { type: "fill", q: "There are three ___ in the garden.", hint: "child", accept: ["children"], why: "Nepravidelné množné číslo: child → children." },
      { type: "choice", q: "She bought two ___ of bread.", options: ["loaf", "loafs", "loaves", "loafes"], answer: 2, why: "loaf → loaves (f sa mení na -ves)." },
      { type: "choice", q: "I need ___ umbrella because it's raining.", options: ["a", "an", "the", "some"], answer: 1, why: "Pred samohláskou (umbrella) je an." },
      { type: "fill", q: "My sister has two ___.", hint: "cat", accept: ["cats"], why: "Pravidelné množné číslo: cat → cats." },
      { type: "order", sk: "Na stole sú dve knihy.", answer: "There are two books on the table.", why: "„There are“ + množné číslo + miesto." }
    ]
  },
  {
    id: "past-simple",
    title: "Past simple",
    level: "A2",
    rule: "Minulý čas jednoduchý: pravidelné slovesá pridávajú -ed (work → worked), nepravidelné majú vlastný tvar (go → went, see → saw, buy → bought). Zápor a otázka: did + not / did + základný tvar (Did you go…? I didn't go…).",
    questions: [
      { type: "choice", q: "I ___ to Paris last summer.", options: ["go", "went", "gone", "am going"], answer: 1, why: "Minulý čas nepravidelného slovesa go → went." },
      { type: "fill", q: "We ___ a great film yesterday.", hint: "see", accept: ["saw"], why: "Nepravidelné sloveso see → saw." },
      { type: "choice", q: "___ you enjoy the party?", options: ["Did", "Do", "Are", "Have"], answer: 0, why: "Otázka v minulom čase: Did + podmet + základný tvar." },
      { type: "fill", q: "He ___ to the meeting.", hint: "not / come", accept: ["didn't come", "did not come"], why: "Zápor: didn't + základný tvar (come)." },
      { type: "order", sk: "Včera som kúpil nový bicykel.", answer: "I bought a new bike yesterday.", why: "Minulý čas buy → bought; yesterday na konci vety." },
      { type: "choice", q: "She ___ a letter two days ago.", options: ["write", "wrote", "written", "writes"], answer: 1, why: "Minulý čas nepravidelného slovesa write → wrote." }
    ]
  },
  {
    id: "future",
    title: "Budúcnosť: will a going to",
    level: "A2",
    rule: "Will používame na rozhodnutia hneď počas reči, sľuby a predpovede bez dôkazov (I think it will…). Going to používame na plány a úmysly urobené vopred a na predpovede podľa dôkazov (Look at those clouds – it's going to rain).",
    questions: [
      { type: "choice", q: "Look at those clouds! It ___ rain.", options: ["will", "is going to", "goes", "would"], answer: 1, why: "Vidíme dôkaz (mraky) → predpoveď s going to." },
      { type: "fill", q: "I promise I ___ you.", hint: "help", accept: ["will help", "'ll help"], why: "Sľub → will + základný tvar: I will help (I'll help)." },
      { type: "choice", q: "We ___ visit my grandmother on Sunday. We already bought the tickets.", options: ["will", "are going to", "go", "would"], answer: 1, why: "Plán dohodnutý vopred (lístky už kúpené) → going to." },
      { type: "choice", q: "I think it ___ be cold tomorrow.", options: ["will", "is going to", "goes", "would"], answer: 0, why: "Po „I think“ vyjadruje predpoveď bez dôkazu will." },
      { type: "fill", q: "She ___ a new job next month. It's all arranged.", hint: "start", accept: ["is going to start", "'s going to start"], why: "Dohodnutý plán → is going to start." },
      { type: "order", sk: "Zajtra budem študovať angličtinu.", answer: "I will study English tomorrow.", why: "Will + základný tvar vyjadruje budúcnosť." }
    ]
  },
  {
    id: "comparatives",
    title: "Stupňovanie prídavných mien",
    level: "A2",
    rule: "Krátke prídavné mená: -er / the -est (big → bigger → the biggest; hot → hotter → the hottest). Dlhé: more / the most (more interesting, the most expensive). Nepravidelné: good → better → the best, bad → worse → the worst.",
    questions: [
      { type: "choice", q: "This book is ___ than that one.", options: ["interesting", "more interesting", "most interesting", "bettering"], answer: 1, why: "Dlhé prídavné meno v porovnaní: more interesting + than." },
      { type: "fill", q: "Mount Everest is the ___ mountain in the world.", hint: "high", accept: ["highest"], why: "Superlatív krátkeho prídavného mena: the highest." },
      { type: "choice", q: "My car is ___ than yours.", options: ["good", "better", "best", "more good"], answer: 1, why: "Nepravidelné stupňovanie: good → better → the best." },
      { type: "fill", q: "Today is ___ than yesterday.", hint: "hot", accept: ["hotter"], why: "Krátke prídavné meno: hot → hotter (zdvojujeme spoluhlásku)." },
      { type: "fill", q: "She is the ___ student in our class.", hint: "tall", accept: ["tallest"], why: "Superlatív: the + tallest." },
      { type: "order", sk: "Toto je najdrahšia reštaurácia v meste.", answer: "This is the most expensive restaurant in town.", why: "Dlhé prídavné meno: the most expensive." }
    ]
  },
  {
    id: "prepositions-time",
    title: "Predložky času a miesta",
    level: "A2",
    rule: "in – mesiace, roky, dlhšie obdobia (in May, in 2019) a vnútri; on – dni a dátumy (on Monday, on 5th May) a na povrchu; at – hodiny a konkrétne miesta (at 8 o'clock, at home, at work).",
    questions: [
      { type: "choice", q: "We met ___ 2019.", options: ["at", "on", "in", "to"], answer: 2, why: "Roky používajú predložku in: in 2019." },
      { type: "fill", q: "The concert starts ___ 8 o'clock.", hint: "at / on / in", accept: ["at"], why: "Konkrétny čas → at: at 8 o'clock." },
      { type: "choice", q: "My birthday is ___ 5th May.", options: ["in", "on", "at", "by"], answer: 1, why: "Konkrétny dátum → on: on 5th May." },
      { type: "fill", q: "I live ___ Košice.", hint: "at / on / in", accept: ["in"], why: "Mesto → in: in Košice." },
      { type: "choice", q: "She's ___ home now.", options: ["in", "at", "on", "to"], answer: 1, why: "Ustálené spojenie: at home." },
      { type: "order", sk: "V piatok mám hodinu angličtiny.", answer: "I have an English lesson on Friday.", why: "Dni v týždni → on: on Friday." }
    ]
  },
  {
    id: "present-perfect",
    title: "Present perfect",
    level: "B1",
    rule: "have / has + príčastie (tretí tvar slovesa: go → gone, lose → lost). Používame na skúsenosti bez konkrétneho času, na dej s viditeľným výsledkom v prítomnosti a so slovami ever, never, just, already, yet, for, since.",
    questions: [
      { type: "choice", q: "I ___ never been to Japan.", options: ["have", "has", "am", "did"], answer: 0, why: "I + have + príčastie been." },
      { type: "fill", q: "She ___ her keys. She can't get in.", hint: "lose", accept: ["has lost"], why: "Výsledok je viditeľný teraz → present perfect: has lost." },
      { type: "choice", q: "We ___ here since 2020.", options: ["live", "lived", "have lived", "are living"], answer: 2, why: "Since 2020 + trvanie až do prítomnosti → have lived." },
      { type: "fill", q: "___ you finished your homework yet?", hint: "have / has", accept: ["have"], why: "Otázka: have + podmet + príčastie (you → have)." },
      { type: "choice", q: "He ___ just arrived.", options: ["have", "has", "is", "did"], answer: 1, why: "He + has + just + príčastie." },
      { type: "order", sk: "Už som videl ten film.", answer: "I have already seen that film.", why: "Already patrí medzi have a príčastie: have already seen." }
    ]
  },
  {
    id: "modals",
    title: "Modálne slovesá",
    level: "B1",
    rule: "can – schopnosť a dovolenie, must – povinnosť, mustn't – zákaz, don't have to – nie je to povinné, should – rada. Po modálnom slovese nasleduje základný tvar bez „to“ (You should go, nie should to go).",
    questions: [
      { type: "choice", q: "You ___ smoke here. It's forbidden.", options: ["mustn't", "don't have to", "shouldn't", "can't have"], answer: 0, why: "Zákaz → mustn't." },
      { type: "fill", q: "You look tired. You ___ go to bed earlier.", hint: "should", accept: ["should"], why: "Rada → should + základný tvar." },
      { type: "choice", q: "I ___ speak three languages.", options: ["can", "must", "should", "have to"], answer: 0, why: "Schopnosť → can." },
      { type: "choice", q: "You ___ bring your own lunch – there's a canteen.", options: ["mustn't", "don't have to", "should", "can't"], answer: 1, why: "Nie je to povinné → don't have to. Mustn't by znamenalo zákaz." },
      { type: "fill", q: "Sorry, I ___ leave now. My bus goes in five minutes.", hint: "must / have to", accept: ["must", "have to"], why: "Povinnosť vyplývajúca z okolností: must alebo have to." },
      { type: "order", sk: "Môžeš mi pomôcť?", answer: "Can you help me?", why: "Otázka s can: Can + podmet + základný tvar." }
    ]
  },
  {
    id: "gerund-infinitive",
    title: "Gerundium a infinitív",
    level: "B1",
    rule: "Po slovesách like, enjoy, finish, mind, suggest a po spojení look forward to nasleduje -ing (I enjoy listening). Po slovesách want, decide, hope, plan, promise nasleduje to + sloveso (I want to learn).",
    questions: [
      { type: "choice", q: "I enjoy ___ to music.", options: ["listen", "listening", "to listen", "listened"], answer: 1, why: "Po enjoy nasleduje -ing: enjoy listening." },
      { type: "fill", q: "She wants ___ Spanish.", hint: "learn", accept: ["to learn"], why: "Po want nasleduje to + sloveso: to learn." },
      { type: "choice", q: "We decided ___ a new car.", options: ["buy", "buying", "to buy", "bought"], answer: 2, why: "Po decide nasleduje infinitív: to buy." },
      { type: "fill", q: "He finished ___ the report.", hint: "write", accept: ["writing"], why: "Po finish nasleduje -ing: writing." },
      { type: "choice", q: "I'm looking forward to ___ you.", options: ["see", "seeing", "saw", "be seen"], answer: 1, why: "Po „look forward to“ nasleduje -ing: seeing." },
      { type: "order", sk: "Rád pozerám filmy.", answer: "I like watching films.", why: "Po like môže nasledovať -ing: like watching." }
    ]
  },
  {
    id: "question-tags",
    title: "Otázky so záveskom (question tags)",
    level: "B1",
    rule: "Kladná veta dostane záporný záves a záporná veta kladný (You like tea, don't you? / You didn't see her, did you?). Pomocné sloveso sa zopakuje a podstatné meno sa nahradí zámenom.",
    questions: [
      { type: "choice", q: "You like tea, ___?", options: ["don't you", "do you", "aren't you", "you do"], answer: 0, why: "Kladná veta s you → záporný záves don't you." },
      { type: "fill", q: "She is a teacher, ___ she?", hint: "not", accept: ["isn't", "is not"], why: "Kladná veta so slovesom is → záporný záves isn't she." },
      { type: "choice", q: "They won't come, ___?", options: ["won't they", "will they", "don't they", "do they"], answer: 1, why: "Záporná veta (won't) → kladný záves will they." },
      { type: "fill", q: "He hasn't got a car, ___ he?", hint: "have / do", accept: ["has"], why: "Záporná veta s hasn't → kladný záves has he." },
      { type: "choice", q: "Let's go to the cinema, ___?", options: ["will we", "shall we", "do we", "don't we"], answer: 1, why: "Po „Let's“ nasleduje záves shall we." },
      { type: "choice", q: "You didn't see her, ___?", options: ["did you", "didn't you", "do you", "have you"], answer: 0, why: "Záporná veta v minulom čase → kladný záves did you." }
    ]
  },
  {
    id: "conditionals",
    title: "Podmienkové vety (1. a 2. kondicionál)",
    level: "B2",
    rule: "Prvý kondicionál (reálna situácia): if + present simple, will + základný tvar (If it rains, we'll stay at home). Druhý kondicionál (nereálna situácia v prítomnosti): if + past simple, would + základný tvar (If I had more money, I would travel).",
    questions: [
      { type: "choice", q: "If it ___ tomorrow, we'll stay at home.", options: ["rains", "will rain", "rained", "is raining"], answer: 0, why: "Po if v prvom kondicionále je prítomný čas (present simple), nie will." },
      { type: "fill", q: "If I ___ more money, I would travel the world.", hint: "have", accept: ["had"], why: "Druhý kondicionál: if + past simple (had), výsledok s would." },
      { type: "choice", q: "If you study hard, you ___ pass the exam.", options: ["will", "would", "would have", "had"], answer: 0, why: "Prvý kondicionál: výsledok s will + základný tvar." },
      { type: "fill", q: "What ___ you do if you won a million euros?", hint: "will / would", accept: ["would"], why: "Druhý kondicionál: would + základný tvar." },
      { type: "choice", q: "She would come to the party if you ___ her.", options: ["invite", "invited", "will invite", "would invite"], answer: 1, why: "Po if v druhom kondicionále je minulý čas: invited." },
      { type: "order", sk: "Ak bude pršať, necháme sa doma.", answer: "If it rains, we will stay at home.", why: "Prvý kondicionál: if + rains, will + stay." }
    ]
  },
  {
    id: "passive",
    title: "Trpný rod (passive voice)",
    level: "B2",
    rule: "Trpný rod tvoríme: správny tvar slovesa be + príčastie (3. tvar): The bridge was built in 1920. Dôležité je, čo sa stalo, nie kto to urobil.",
    questions: [
      { type: "choice", q: "This bridge ___ in 1920.", options: ["built", "was built", "is built", "has built"], answer: 1, why: "Minulý trpný rod: was + príčastie built." },
      { type: "fill", q: "English ___ all over the world.", hint: "speak", accept: ["is spoken"], why: "Prítomný trpný rod: is + spoken." },
      { type: "choice", q: "The email ___ already been sent.", options: ["has", "was", "is", "have"], answer: 0, why: "Pred „already been sent“ patrí has (present perfect passive)." },
      { type: "fill", q: "The room ___ every day.", hint: "clean", accept: ["is cleaned"], why: "Prítomný trpný rod: is + cleaned." },
      { type: "choice", q: "The thief ___ arrested yesterday.", options: ["was", "is", "has", "did"], answer: 0, why: "Minulosť + trpný rod: was arrested." },
      { type: "order", sk: "Táto kniha bola napísaná v roku 1990.", answer: "This book was written in 1990.", why: "Trpný rod v minulom čase: was written." }
    ]
  },
  {
    id: "reported-speech",
    title: "Nepriama reč (reported speech)",
    level: "B2",
    rule: "V nepriamej reči posúvame čas o krok späť: present simple → past simple, will → would, can → could, am/is → was. Meníme aj osoby a príslovky (today → that day).",
    questions: [
      { type: "choice", q: "He said that he ___ tired.", options: ["is", "was", "be", "were"], answer: 1, why: "Posun času: is → was." },
      { type: "fill", q: "She told me she ___ call me later.", hint: "will", accept: ["would"], why: "Will → would v nepriamej reči." },
      { type: "choice", q: "Tom said he ___ finish the report the next day.", options: ["will", "would", "can", "is"], answer: 1, why: "Will → would." },
      { type: "fill", q: "She said she ___ swim very well.", hint: "can", accept: ["could"], why: "Can → could." },
      { type: "choice", q: "My mum asked me where I ___.", options: ["go", "went", "going", "will go"], answer: 1, why: "Otázka v nepriamej reči: present simple → past simple (went)." },
      { type: "order", sk: "Povedal, že nevie odpoveď.", answer: "He said that he didn't know the answer.", why: "Posun času: doesn't know → didn't know." }
    ]
  },
  {
    id: "relative-clauses",
    title: "Vzťažné vety (relative clauses)",
    level: "B2",
    rule: "who – pre ľudí, which – pre veci, that – pre ľudí aj veci, whose – privlastňovanie (whose father), where – miesto (the town where I grew up).",
    questions: [
      { type: "choice", q: "The woman ___ lives next door is a doctor.", options: ["which", "who", "whose", "where"], answer: 1, why: "Osoba → who." },
      { type: "fill", q: "This is the book ___ I told you about.", hint: "that / which", accept: ["that", "which"], why: "Vec → that alebo which." },
      { type: "choice", q: "I have a friend ___ father is a pilot.", options: ["who", "which", "whose", "whom"], answer: 2, why: "Privlastňovanie (father) → whose." },
      { type: "fill", q: "That's the town ___ I grew up.", hint: "where / which", accept: ["where"], why: "Miesto → where." },
      { type: "choice", q: "The phone ___ I bought is broken.", options: ["who", "which", "whose", "where"], answer: 1, why: "Vec → which." },
      { type: "order", sk: "To je muž, ktorý mi pomohol.", answer: "That is the man who helped me.", why: "Osoba → who." }
    ]
  },
  {
    id: "third-conditional",
    title: "3. kondicionál a I wish",
    level: "C1",
    rule: "Tretí kondicionál (nereálna minulosť): if + past perfect, would have + príčastie (If I had studied, I would have passed). I wish + past perfect vyjadruje ľutovanie minulosti (I wish I had known); I wish + past simple vyjadruje prianie v prítomnosti (I wish I knew).",
    questions: [
      { type: "choice", q: "If I had studied, I ___ the exam.", options: ["would pass", "would have passed", "will pass", "passed"], answer: 1, why: "Tretí kondicionál: would have + príčastie." },
      { type: "fill", q: "I wish I ___ her phone number.", hint: "know", accept: ["knew"], why: "Prianie v prítomnosti: I wish + past simple (knew)." },
      { type: "choice", q: "She would have come if you ___ her.", options: ["invited", "had invited", "invite", "would invite"], answer: 1, why: "Tretí kondicionál: po if nasleduje past perfect (had invited)." },
      { type: "fill", q: "If he ___ earlier, he wouldn't have missed the train.", hint: "leave", accept: ["had left"], why: "Po if v treťom kondicionále: had + príčastie (left)." },
      { type: "choice", q: "I wish I ___ bought that house.", options: ["have", "had", "did", "would have"], answer: 1, why: "Ľutovanie minulosti: I wish + past perfect (had bought)." },
      { type: "order", sk: "Keby som to bol vedel, bol by som ti zavolal.", answer: "If I had known, I would have called you.", why: "Tretí kondicionál: had known → would have called." }
    ]
  },
  {
    id: "inversion",
    title: "Inverzia a dôraz (C1)",
    level: "C1",
    rule: "Po zápornej príslovke na začiatku vety (Never, Hardly, Little, Not only, Under no circumstances) nasleduje otázkový slovosled: Never have I seen…, Hardly had I sat down when…",
    questions: [
      { type: "choice", q: "Never ___ such a beautiful sunset.", options: ["I have seen", "have I seen", "I saw", "did I saw"], answer: 1, why: "Po „Never“ na začiatku vety sa pomocné sloveso dá pred podmet: have I seen." },
      { type: "choice", q: "Not only ___ late, but he also forgot the tickets.", options: ["he was", "was he", "he is", "is he"], answer: 1, why: "Po „Not only“ nasleduje inverzia: was he." },
      { type: "fill", q: "Hardly ___ I sat down when the phone rang.", hint: "have", accept: ["had"], why: "Hardly + past perfect + when: Hardly had I sat down when…" },
      { type: "choice", q: "Under no circumstances ___ leave the building.", options: ["you should", "should you", "you must", "do you"], answer: 1, why: "Po „Under no circumstances“ je inverzia: should you." },
      { type: "fill", q: "Little ___ she know that she was right.", hint: "do", accept: ["did"], why: "Po „Little“ nasleduje otázkový slovosled s did: Little did she know." },
      { type: "order", sk: "Nikdy som nič také nevidel.", answer: "Never have I seen anything like that.", why: "Po „Never“ na začiatku: have + podmet + príčastie." }
    ]
  }
];
