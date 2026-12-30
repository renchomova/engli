/* Engli – frázy a konverzácia (17 situácií, 136 fráz, úrovne A2–B2; business a pokročilé hore, základy dole) */
window.ENG_DATA = window.ENG_DATA || {};

ENG_DATA.phraseSituations = [
  { name: "Korporátna hovorová angličtina", emoji: "🏢", desc: "Office frázy, ktoré počuješ na každom calle" },
  { name: "Stratégia a projekty", emoji: "🗺️", desc: "Rozsah, míľniky, riziká a priority" },
  { name: "Feedback a leadership", emoji: "🗣️", desc: "Chvála, spätná väzba a vedenie ľudí" },
  { name: "Vyjednávanie a kompromisy", emoji: "⚖️", desc: "Podmienky, ponuky a dohoda" },
  { name: "Prezentácie a čísla", emoji: "📊", desc: "Grafy, trendy a prezentovanie pred ľuďmi" },
  { name: "Pracovný pohovor", emoji: "🤝", desc: "Otázky a odpovede na interview" },
  { name: "Formálne e-maily", emoji: "✉️", desc: "Ustálené frázy do pracovnej korešpondencie" },
  { name: "Práca a meetingy", emoji: "💼", desc: "Stretnutia, termíny a office frázy" },
  { name: "Telefón a e-maily", emoji: "📞", desc: "Telefonát a krátke odkazovanie" },
  { name: "Názory a diskusia", emoji: "💬", desc: "Súhlas, nesúhlas a argumenty" },
  { name: "Sťažnosti a problémy", emoji: "😤", desc: "Keď niečo nie je v poriadku" },
  { name: "Cestovanie a letisko", emoji: "✈️", desc: "Letisko, vlak, cesta a pamiatky" },
  { name: "Hotel", emoji: "🛏️", desc: "Recepcia, rezervácia a izba" },
  { name: "V reštaurácii", emoji: "🍽️", desc: "Objednávanie, jedálny lístok a účet" },
  { name: "Nakupovanie", emoji: "🛍️", desc: "V obchode, veľkosti, platba a vrátenie" },
  { name: "Zdravie a lekár", emoji: "🩺", desc: "U lekára, príznaky a lieky" },
  { name: "Small talk", emoji: "👋", desc: "Zoznamovanie a prvé vety s novými ľuďmi" },
  { name: "Bývanie a hľadanie bytu", emoji: "🏠", desc: "Hľadanie bytu, nájom, kaucia a susedia" },
  { name: "Banka a peniaze", emoji: "🏦", desc: "Účet, platby, karta a poplatky" },
  { name: "Technológie a počítač", emoji: "💻", desc: "Internet, heslá a pomoc s technikou" },
  { name: "Diskusia a argumentácia", emoji: "💬", desc: "Formálna diskusia: súhlas, nesúhlas a podložený názor" },
  { name: "Akademická diskusia", emoji: "🎓", desc: "Výskum, štúdium a vedecká argumentácia" },
  { name: "Zmluvy a formálne rokovania", emoji: "⚖️", desc: "Zmluvné podmienky, právo a úradný jazyk" }
];

ENG_DATA.phrases = [
  // Small talk
  { situation: "Small talk", level: "A2", en: "Hi, I'm Peter. Nice to meet you.", sk: "Ahoj, ja som Peter. Teší ma." },
  { situation: "Small talk", level: "A2", en: "How are you doing?", sk: "Ako sa máš?", tip: "Neformálny pozdrav; častejšie než „How are you?“" },
  { situation: "Small talk", level: "A2", en: "Not bad, thanks. And you?", sk: "Celkom dobre, ďakujem. A ty?" },
  { situation: "Small talk", level: "A2", en: "Where are you from?", sk: "Odkiaľ si?" },
  { situation: "Small talk", level: "A2", en: "I'm from Slovakia.", sk: "Som zo Slovenska." },
  { situation: "Small talk", level: "B1", en: "What do you do for a living?", sk: "Čím sa živíš?", tip: "Zdvorilá otázka na povolanie." },
  { situation: "Small talk", level: "A2", en: "Sorry, I didn't catch that.", sk: "Prepáč, nepochytil som to.", tip: "Použi, keď nerozumieš – lepšie ako mlčky prikývnuť." },
  { situation: "Small talk", level: "A2", en: "It was nice talking to you.", sk: "Bolo fajn sa s tebou porozprávať." },

  // V reštaurácii
  { situation: "V reštaurácii", level: "A2", en: "A table for two, please.", sk: "Stôl pre dvoch, prosím." },
  { situation: "V reštaurácii", level: "A2", en: "Can I see the menu, please?", sk: "Môžem dostať jedálny lístok, prosím?" },
  { situation: "V reštaurácii", level: "A2", en: "What do you recommend?", sk: "Čo odporúčate?" },
  { situation: "V reštaurácii", level: "A2", en: "I'll have the chicken soup.", sk: "Dám si kurací vývar.", tip: "„I'll have…“ je najprirodzenejší spôsob objednávky." },
  { situation: "V reštaurácii", level: "B1", en: "Could I have it without onions, please?", sk: "Mohol/a by som to dostať bez cibule, prosím?" },
  { situation: "V reštaurácii", level: "A2", en: "Could we get the bill, please?", sk: "Mohli by sme dostať účet, prosím?" },
  { situation: "V reštaurácii", level: "B1", en: "Is service included?", sk: "Je obsluha zahrnutá v cene?" },
  { situation: "V reštaurácii", level: "A2", en: "It was delicious, thank you.", sk: "Bolo to výborné, ďakujem." },

  // Cestovanie a letisko
  { situation: "Cestovanie a letisko", level: "A2", en: "Where is the check-in desk?", sk: "Kde je odbavovací pult?" },
  { situation: "Cestovanie a letisko", level: "A2", en: "I have a flight to London at six.", sk: "Mám let do Londýna o šiestej." },
  { situation: "Cestovanie a letisko", level: "A2", en: "Is the flight delayed?", sk: "Má let meškanie?" },
  { situation: "Cestovanie a letisko", level: "A2", en: "Which gate does it leave from?", sk: "Z ktorej brány odlieta?" },
  { situation: "Cestovanie a letisko", level: "A2", en: "I'd like a window seat, please.", sk: "Prosím si miesto pri okne." },
  { situation: "Cestovanie a letisko", level: "A2", en: "I'm here on holiday.", sk: "Som tu na dovolenke." },
  { situation: "Cestovanie a letisko", level: "A2", en: "Could you take a photo of us?", sk: "Mohli by ste nás odfotiť?" },
  { situation: "Cestovanie a letisko", level: "A2", en: "How do I get to the centre?", sk: "Ako sa dostanem do centra?" },

  // Hotel
  { situation: "Hotel", level: "A2", en: "I have a reservation for two nights.", sk: "Mám rezerváciu na dve noci." },
  { situation: "Hotel", level: "A2", en: "Is breakfast included?", sk: "Sú raňajky v cene?" },
  { situation: "Hotel", level: "A2", en: "What time is check-out?", sk: "O ktorej hodine je odhlásenie?" },
  { situation: "Hotel", level: "A2", en: "Could I have the Wi-Fi password?", sk: "Môžem dostať heslo na Wi-Fi?" },
  { situation: "Hotel", level: "B1", en: "The air conditioning isn't working.", sk: "Klimatizácia nefunguje." },
  { situation: "Hotel", level: "B1", en: "Could you keep my luggage until the afternoon?", sk: "Mohli by ste mi odložiť batožinu do popoludnia?" },
  { situation: "Hotel", level: "A2", en: "Is there a lift?", sk: "Je tu výťah?" },
  { situation: "Hotel", level: "B1", en: "Do you need a wake-up call?", sk: "Prajete si budíček?", tip: "Otázka z recepcie – odpoveď: Yes, at seven, please." },

  // Práca a meetingy
  { situation: "Práca a meetingy", level: "B1", en: "Can we schedule a meeting for Monday?", sk: "Môžeme naplánovať stretnutie na pondelok?" },
  { situation: "Práca a meetingy", level: "B1", en: "I'm afraid I have to reschedule.", sk: "Obávam sa, že musím termín presunúť." },
  { situation: "Práca a meetingy", level: "B1", en: "Let's go through the agenda.", sk: "Prejdime si program stretnutia." },
  { situation: "Práca a meetingy", level: "B1", en: "Could you clarify that point?", sk: "Mohli by ste ten bod upresniť?" },
  { situation: "Práca a meetingy", level: "B1", en: "I'll send you the details by email.", sk: "Detaily ti pošlem e-mailom." },
  { situation: "Práca a meetingy", level: "B1", en: "The deadline is Friday at noon.", sk: "Termín je v piatok na poludnie." },
  { situation: "Práca a meetingy", level: "B1", en: "I'm on it.", sk: "Už na tom pracujem.", tip: "Krátka odpoveď: mám to na starosti, riešim to." },
  { situation: "Práca a meetingy", level: "B2", en: "Let's touch base on Friday.", sk: "Ozvime si v piatok.", tip: "Neformálne: krátko sa spojiť a zosynchronizovať." },

  // Telefón a e-maily
  { situation: "Telefón a e-maily", level: "A2", en: "Hello, this is Anna speaking.", sk: "Dobrý deň, tu Anna.", tip: "Pri telefone sa nehovorí „I am Anna“, ale „This is Anna“." },
  { situation: "Telefón a e-maily", level: "B1", en: "Could I speak to Mr Novák, please?", sk: "Môžem hovoriť s pánom Novákom, prosím?" },
  { situation: "Telefón a e-maily", level: "B1", en: "Hold on a moment, please.", sk: "Pridržte sa chvíľu, prosím." },
  { situation: "Telefón a e-maily", level: "B1", en: "Would you like to leave a message?", sk: "Prajete si zanechať odkaz?" },
  { situation: "Telefón a e-maily", level: "B1", en: "Sorry, I think you have the wrong number.", sk: "Prepáčte, myslím, že máte nesprávne číslo." },
  { situation: "Telefón a e-maily", level: "B1", en: "Could you say that again, more slowly?", sk: "Mohli by ste to zopakovať pomalšie?" },
  { situation: "Telefón a e-maily", level: "B1", en: "I'm calling about your advertisement.", sk: "Volám kvôli vášmu inzerátu." },
  { situation: "Telefón a e-maily", level: "B1", en: "Thank you for your time.", sk: "Ďakujem za váš čas." },

  // Nakupovanie
  { situation: "Nakupovanie", level: "A2", en: "How much is this?", sk: "Koľko stojí toto?" },
  { situation: "Nakupovanie", level: "A2", en: "Do you have this in a larger size?", sk: "Máte to vo väčšej veľkosti?" },
  { situation: "Nakupovanie", level: "A2", en: "Can I try it on?", sk: "Môžem si to vyskúšať?" },
  { situation: "Nakupovanie", level: "A2", en: "Is there a discount?", sk: "Je na to zľava?" },
  { situation: "Nakupovanie", level: "A2", en: "I'll take it.", sk: "Vezmem si to." },
  { situation: "Nakupovanie", level: "A2", en: "Can I pay by card?", sk: "Môžem zaplatiť kartou?" },
  { situation: "Nakupovanie", level: "A2", en: "Could I have a receipt, please?", sk: "Môžem dostať účtenku, prosím?" },
  { situation: "Nakupovanie", level: "B1", en: "I'd like to return this.", sk: "Chcel/a by som toto vrátiť." },

  // Zdravie a lekár
  { situation: "Zdravie a lekár", level: "A2", en: "I don't feel well.", sk: "Nie je mi dobre." },
  { situation: "Zdravie a lekár", level: "B1", en: "I have a sore throat and a headache.", sk: "Bolí ma hrdlo a hlava." },
  { situation: "Zdravie a lekár", level: "B1", en: "I'd like to make an appointment.", sk: "Chcel/a by som sa objednať." },
  { situation: "Zdravie a lekár", level: "A2", en: "It hurts here.", sk: "Bolí to tu." },
  { situation: "Zdravie a lekár", level: "B1", en: "I'm allergic to penicillin.", sk: "Som alergický/á na penicilín." },
  { situation: "Zdravie a lekár", level: "B1", en: "How long have you had these symptoms?", sk: "Ako dlho máte tieto príznaky?", tip: "Otázka lekára – odpoveď napr.: For three days." },
  { situation: "Zdravie a lekár", level: "B1", en: "Do I need a prescription?", sk: "Potrebujem recept?" },
  { situation: "Zdravie a lekár", level: "B1", en: "Take one tablet three times a day.", sk: "Užívajte jednu tabletku trikrát denne." },

  // Sťažnosti a problémy
  { situation: "Sťažnosti a problémy", level: "B1", en: "Excuse me, there seems to be a problem.", sk: "Prepáčte, zdá sa, že je tu problém." },
  { situation: "Sťažnosti a problémy", level: "B1", en: "This isn't what I ordered.", sk: "Toto nie je to, čo som si objednal/a." },
  { situation: "Sťažnosti a problémy", level: "B1", en: "Could you sort it out, please?", sk: "Mohli by ste to vyriešiť, prosím?" },
  { situation: "Sťažnosti a problémy", level: "B1", en: "I'd like to make a complaint.", sk: "Chcel/a by som podať sťažnosť." },
  { situation: "Sťažnosti a problémy", level: "B1", en: "The room is too noisy.", sk: "V izbe je príliš hlučno." },
  { situation: "Sťažnosti a problémy", level: "B2", en: "I'm afraid that's not good enough.", sk: "Obávam sa, že to nestačí." },
  { situation: "Sťažnosti a problémy", level: "B1", en: "Could I speak to the manager?", sk: "Môžem hovoriť s manažérom?" },
  { situation: "Sťažnosti a problémy", level: "B1", en: "Thank you, that's much better.", sk: "Ďakujem, takto je to oveľa lepšie." },

  // Názory a diskusia
  { situation: "Názory a diskusia", level: "B2", en: "In my opinion, it's a great idea.", sk: "Podľa mňa je to skvelý nápad." },
  { situation: "Názory a diskusia", level: "B2", en: "I see your point, but...", sk: "Chápem, čo máš na mysli, ale..." },
  { situation: "Názory a diskusia", level: "B1", en: "I completely agree.", sk: "Úplne súhlasím." },
  { situation: "Názory a diskusia", level: "B2", en: "I'm not so sure about that.", sk: "Tým si nie som taký istý." },
  { situation: "Názory a diskusia", level: "B2", en: "On the other hand, it could be risky.", sk: "Na druhej strane by to mohlo byť riskantné." },
  { situation: "Názory a diskusia", level: "B2", en: "To be honest, I doubt it will work.", sk: "Úprimne, pochybujem, že to bude fungovať." },
  { situation: "Názory a diskusia", level: "B2", en: "That's a fair point.", sk: "To je rozumný argument." },
  { situation: "Názory a diskusia", level: "B2", en: "Let's agree to disagree.", sk: "Zostaňme pri tom, že máme odlišný názor.", tip: "Zdvorilé ukončenie sporu." },

  // Formálne e-maily
  { situation: "Formálne e-maily", level: "B1", en: "Dear Ms Brown,", sk: "Vážená pani Brownová," },
  { situation: "Formálne e-maily", level: "B2", en: "I am writing to inquire about...", sk: "Píšem vám, aby som sa informoval/a o..." },
  { situation: "Formálne e-maily", level: "B1", en: "Thank you for your quick reply.", sk: "Ďakujem za rýchlu odpoveď." },
  { situation: "Formálne e-maily", level: "B2", en: "Please find the document attached.", sk: "V prílohe vám posielam dokument." },
  { situation: "Formálne e-maily", level: "B2", en: "I would appreciate your help.", sk: "Ocenil/a by som vašu pomoc." },
  { situation: "Formálne e-maily", level: "B2", en: "Could you please confirm by Friday?", sk: "Mohli by ste to prosím potvrdiť do piatku?" },
  { situation: "Formálne e-maily", level: "B2", en: "I look forward to hearing from you.", sk: "Teším sa na vašu odpoveď." },
  { situation: "Formálne e-maily", level: "B1", en: "Kind regards,", sk: "S pozdravom," },

  // Korporátna hovorová angličtina
  { situation: "Korporátna hovorová angličtina", level: "B2", en: "Let's circle back to that later.", sk: "Vráťme sa k tomu neskôr.", tip: "Circle back = vrátiť sa k téme – veľmi časté na calloch." },
  { situation: "Korporátna hovorová angličtina", level: "B2", en: "Can you loop in the marketing team?", sk: "Môžeš do toho zapojiť marketingový tím?", tip: "Loop in = zapojiť niekoho do komunikácie (aj v e-maile: „Looping in Anna“)." },
  { situation: "Korporátna hovorová angličtina", level: "B2", en: "I'll send you a quick heads-up.", sk: "Hodím ti rýchlu info dopredu.", tip: "Heads-up = vopred upozorniť, dať vedieť." },
  { situation: "Korporátna hovorová angličtina", level: "B2", en: "Let's take this offline.", sk: "Poďme to riešiť mimo tohto stretnutia.", tip: "Take it offline = vyriešiť bokom, nezaťahovať do callu." },
  { situation: "Korporátna hovorová angličtina", level: "B2", en: "Just a quick sync on the project.", sk: "Len rýchle zosúladenie k projektu.", tip: "Sync = krátky meeting na zladenie." },
  { situation: "Korporátna hovorová angličtina", level: "B2", en: "Who's taking the action items?", sk: "Kto si berie úlohy zo stretnutia?", tip: "Action items = konkrétne úlohy s vlastníkom." },
  { situation: "Korporátna hovorová angličtina", level: "B2", en: "Let's make sure we're on the same page.", sk: "Uistime sa, že všetci chápeme to rovnako." },
  { situation: "Korporátna hovorová angličtina", level: "B2", en: "Moving forward, we'll keep it simple.", sk: "Odteraz to budeme držať jednoducho.", tip: "Moving forward = odteraz, do budúcnosti." },

  // Prezentácie a čísla
  { situation: "Prezentácie a čísla", level: "B2", en: "Sales increased by 15% compared to last quarter.", sk: "Predaj vzrástol o 15 % v porovnaní s minulým kvartálom." },
  { situation: "Prezentácie a čísla", level: "B2", en: "Revenue dropped sharply in Q2.", sk: "Tržby v druhom kvartáli prudko klesli." },
  { situation: "Prezentácie a čísla", level: "B2", en: "The numbers remained stable throughout the year.", sk: "Čísla zostali počas roka stabilné." },
  { situation: "Prezentácie a čísla", level: "B2", en: "We're seeing a steady upward trend.", sk: "Vidíme stabilný rastúci trend." },
  { situation: "Prezentácie a čísla", level: "B2", en: "Let's look at the chart on the next slide.", sk: "Pozrime sa na graf na ďalšom slajde." },
  { situation: "Prezentácie a čísla", level: "B2", en: "This brings me to my next point.", sk: "Tým sa dostávam k ďalšiemu bodu." },
  { situation: "Prezentácie a čísla", level: "B2", en: "To sum up, we're on track to meet the target.", sk: "Zhrnuté: sme na dobrej ceste splniť cieľ.", tip: "On track = na dobrej ceste; meet the target = splniť cieľ." },
  { situation: "Prezentácie a čísla", level: "B2", en: "Are there any questions so far?", sk: "Máte zatiaľ nejaké otázky?" },

  // Pracovný pohovor
  { situation: "Pracovný pohovor", level: "B1", en: "Tell me a bit about yourself.", sk: "Povedzte mi niečo o sebe.", tip: "Úvodná otázka pohovoru – 1–2 minúty o skúsenostiach a prečo sa hodíš." },
  { situation: "Pracovný pohovor", level: "B1", en: "Why are you interested in this role?", sk: "Prečo vás zaujíma táto pozícia?" },
  { situation: "Pracovný pohovor", level: "B1", en: "What are your greatest strengths?", sk: "Aké sú vaše najväčšie prednosti?" },
  { situation: "Pracovný pohovor", level: "B1", en: "What would you say is your weakness?", sk: "Čo by ste povedali, že je vaša slabina?" },
  { situation: "Pracovný pohovor", level: "B1", en: "I have five years of experience in this field.", sk: "Mám päť rokov skúseností v tomto odbore." },
  { situation: "Pracovný pohovor", level: "B1", en: "I'm looking for a new challenge.", sk: "Hľadám novú výzvu." },
  { situation: "Pracovný pohovor", level: "B1", en: "When can you start?", sk: "Kedy môžete nastúpiť?" },
  { situation: "Pracovný pohovor", level: "B1", en: "Do you have any questions for us?", sk: "Máte na nás nejaké otázky?", tip: "Vždy si priprav 2–3 otázky – ukazujú záujem." },

  // Stratégia a projekty
  { situation: "Stratégia a projekty", level: "B2", en: "Let's define the scope before we start.", sk: "Definujme rozsah, kým začneme." },
  { situation: "Stratégia a projekty", level: "B2", en: "What are the key milestones for this quarter?", sk: "Aké sú kľúčové míľniky na tento kvartál?" },
  { situation: "Stratégia a projekty", level: "B2", en: "Who owns this deliverable?", sk: "Kto zodpovedá za tento výstup?" },
  { situation: "Stratégia a projekty", level: "B2", en: "We need to align on the priorities first.", sk: "Najprv sa musíme zladiť na prioritách." },
  { situation: "Stratégia a projekty", level: "C1", en: "That's a risk we should flag early.", sk: "To je riziko, ktoré by sme mali nahlásiť včas.", tip: "Flag = upozorniť na niečo dôležité." },
  { situation: "Stratégia a projekty", level: "C1", en: "Let's review the roadmap at the next offsite.", sk: "Prejdime si roadmapu na najbližšom offsite.", tip: "Offsite = stretnutie mimo kancelárie (stratégia, teambuilding)." },
  { situation: "Stratégia a projekty", level: "B2", en: "We're slightly behind schedule.", sk: "Sme mierne v sklze." },
  { situation: "Stratégia a projekty", level: "C1", en: "Let's keep the momentum going.", sk: "Držme si tempo.", tip: "Momentum = tempo, dynamika." },

  // Feedback a leadership
  { situation: "Feedback a leadership", level: "B2", en: "Great job on the presentation – you really nailed it.", sk: "Skvelá práca s tou prezentáciou – úplne si to trafil/a.", tip: "Nail it = zvládnuť niečo na výbornú (neformálne)." },
  { situation: "Feedback a leadership", level: "B2", en: "I appreciate your effort on this project.", sk: "Oceňujem tvoje nasadenie na tomto projekte." },
  { situation: "Feedback a leadership", level: "B2", en: "Could I give you some constructive feedback?", sk: "Môžem ti dať konštruktívnu spätnú väzbu?" },
  { situation: "Feedback a leadership", level: "B2", en: "One thing that could be improved is the timing.", sk: "Jedna vec, ktorá by sa dala zlepšiť, je načasovanie." },
  { situation: "Feedback a leadership", level: "B2", en: "Let's set clear expectations from the start.", sk: "Stanovme si jasné očakávania hneď na začiatku." },
  { situation: "Feedback a leadership", level: "B2", en: "I trust you to handle this.", sk: "Verím, že to zvládneš." },
  { situation: "Feedback a leadership", level: "B2", en: "Don't hesitate to ask if you need support.", sk: "Neváhaj sa opýtať, ak budeš potrebovať podporu." },
  { situation: "Feedback a leadership", level: "B2", en: "Let's celebrate this win as a team.", sk: "Oslávme toto víťazstvo ako tím.", tip: "Win = úspech, výhra (aj malý úspech v práci)." },

  // Vyjednávanie a kompromisy
  { situation: "Vyjednávanie a kompromisy", level: "B2", en: "Let's find a middle ground.", sk: "Nájdime kompromis.", tip: "Middle ground = kompromis medzi dvoma stranami." },
  { situation: "Vyjednávanie a kompromisy", level: "B2", en: "Would you be willing to meet us halfway?", sk: "Boli by ste ochotní vyjsť nám naproti?" },
  { situation: "Vyjednávanie a kompromisy", level: "B2", en: "That's our final offer.", sk: "To je naša konečná ponuka." },
  { situation: "Vyjednávanie a kompromisy", level: "B2", en: "Can we agree on a compromise?", sk: "Môžeme sa dohodnúť na kompromise?" },
  { situation: "Vyjednávanie a kompromisy", level: "B2", en: "What are your terms?", sk: "Aké sú vaše podmienky?" },
  { situation: "Vyjednávanie a kompromisy", level: "B2", en: "We're prepared to offer a 10% discount.", sk: "Sme ochotní ponúknuť 10 % zľavu." },
  { situation: "Vyjednávanie a kompromisy", level: "B2", en: "Let's put that in writing.", sk: "Dajme to písomne." },
  { situation: "Vyjednávanie a kompromisy", level: "B2", en: "It's a win-win situation for both sides.", sk: "Je to výhodné pre obe strany.", tip: "Win-win = obe strany získajú." },

  // Bývanie a hľadanie bytu
  { situation: "Bývanie a hľadanie bytu", level: "B1", en: "I'm looking for a small flat near the centre.", sk: "Hľadám malý byt blízko centra." },
  { situation: "Bývanie a hľadanie bytu", level: "B1", en: "Is the rent including bills?", sk: "Zahŕňa nájom aj energie?", tip: "bills = energie a služby." },
  { situation: "Bývanie a hľadanie bytu", level: "B1", en: "How much is the deposit?", sk: "Aká je kaucia?" },
  { situation: "Bývanie a hľadanie bytu", level: "B1", en: "When would I be able to move in?", sk: "Kedy by som sa mohol nasťahovať?" },
  { situation: "Bývanie a hľadanie bytu", level: "B1", en: "Does the flat come furnished?", sk: "Je byt zariadený?", tip: "furnished = zariadený nábytkom." },
  { situation: "Bývanie a hľadanie bytu", level: "B1", en: "The landlord wants a one-year contract.", sk: "Prenajímateľ chce ročnú zmluvu." },
  { situation: "Bývanie a hľadanie bytu", level: "B1", en: "There's a problem with the heating.", sk: "Je problém s kúrením." },
  { situation: "Bývanie a hľadanie bytu", level: "B1", en: "Could you tell the neighbours to keep the noise down?", sk: "Mohli by ste susedom povedať, aby boli tichšie?" },

  // Banka a peniaze
  { situation: "Banka a peniaze", level: "B1", en: "I'd like to open a current account, please.", sk: "Chcel by som si otvoriť bežný účet." },
  { situation: "Banka a peniaze", level: "B1", en: "What's the exchange rate for euros today?", sk: "Aký je dnes kurz eura?" },
  { situation: "Banka a peniaze", level: "B1", en: "I need to withdraw some cash.", sk: "Potrebujem vybrať hotovosť." },
  { situation: "Banka a peniaze", level: "B1", en: "Can I pay by card here?", sk: "Môžem tu platiť kartou?" },
  { situation: "Banka a peniaze", level: "B1", en: "My card has been blocked.", sk: "Zablokovali mi kartu." },
  { situation: "Banka a peniaze", level: "B2", en: "Is there a fee for a bank transfer?", sk: "Je za bankový prevod poplatok?" },
  { situation: "Banka a peniaze", level: "B2", en: "I'd like to set up a monthly standing order.", sk: "Chcel by som nastaviť mesačný trvalý príkaz.", tip: "standing order = trvalý príkaz." },
  { situation: "Banka a peniaze", level: "B1", en: "The payment hasn't gone through yet.", sk: "Platba ešte neprebehla.", tip: "go through = prejsť, prebehnúť." },

  // Technológie a počítač
  { situation: "Technológie a počítač", level: "B2", en: "My laptop keeps freezing – I think it needs an update.", sk: "Môj notebook stále zamŕza – myslím, že potrebuje aktualizáciu." },
  { situation: "Technológie a počítač", level: "B2", en: "I've forgotten my password – can you reset it?", sk: "Zabudol som heslo – môžete ho zresetovať?" },
  { situation: "Technológie a počítač", level: "B2", en: "The Wi-Fi isn't working. Could you restart the router?", sk: "Wi-Fi nefunguje. Mohli by ste reštartovať router?" },
  { situation: "Technológie a počítač", level: "B2", en: "I can't connect to the internet.", sk: "Nemôžem sa pripojiť na internet." },
  { situation: "Technológie a počítač", level: "B2", en: "The file is too large to attach to the email.", sk: "Súbor je príliš veľký na priloženie k e-mailu." },
  { situation: "Technológie a počítač", level: "B2", en: "Did you back up your data before the crash?", sk: "Zálohoval si dáta pred pádom systému?" },
  { situation: "Technológie a počítač", level: "B2", en: "You need to turn on two-factor authentication.", sk: "Musíš zapnúť dvojfaktorové overenie.", tip: "two-factor authentication = dvojfaktorové overenie." },
  { situation: "Technológie a počítač", level: "B2", en: "Let me send you the link.", sk: "Pošlem ti odkaz." },

  // Diskusia a argumentácia (C1)
  { situation: "Diskusia a argumentácia", level: "C1", en: "I'd like to play devil's advocate and look at the other side.", sk: "Chcem si zahrať na diablovo advokáta a pozrieť sa aj na druhú stranu." },
  { situation: "Diskusia a argumentácia", level: "C1", en: "That's a valid point, but the evidence suggests otherwise.", sk: "To je platný argument, ale dôkazy svedčia o inom." },
  { situation: "Diskusia a argumentácia", level: "C1", en: "To put it another way, we're simply too expensive.", sk: "Inými slovami, sme jednoducho príliš drahí." },
  { situation: "Diskusia a argumentácia", level: "C1", en: "On balance, I'd argue that the benefits outweigh the risks.", sk: "Po zvážení všetkých strán by som tvrdil, že výhody prevažujú nad rizikami.", tip: "on balance = po zvážení všetkých strán." },
  { situation: "Diskusia a argumentácia", level: "C1", en: "Let's weigh up the pros and cons before we decide.", sk: "Zvážme výhody a nevýhody, kým sa rozhodneme." },
  { situation: "Diskusia a argumentácia", level: "C1", en: "It goes without saying that communication matters.", sk: "Netreba ani hovoriť, že komunikácia je dôležitá." },
  { situation: "Diskusia a argumentácia", level: "C1", en: "I see your point, but have you considered the costs?", sk: "Chápem váš argument, ale zvážili ste náklady?" },
  { situation: "Diskusia a argumentácia", level: "C1", en: "We need to examine the implications before we commit.", sk: "Musíme zvážiť dôsledky, kým sa do toho pustíme." },

  // C1/C2 frázy do existujúcich business situácií
  { situation: "Stratégia a projekty", level: "C1", en: "We need to align our priorities before committing resources.", sk: "Musíme zosúladiť priority, kým vyčleníme zdroje." },
  { situation: "Stratégia a projekty", level: "C1", en: "Let's stress-test the assumptions behind the forecast.", sk: "Otestujme predpoklady, na ktorých stojí prognóza.", tip: "stress-test = overiť záťažovým testom." },
  { situation: "Stratégia a projekty", level: "C1", en: "The initiative hinges on securing additional funding.", sk: "Iniciatíva závisí od získania dodatočného financovania.", tip: "hinge on = závisieť od." },
  { situation: "Stratégia a projekty", level: "C1", en: "We should revisit the roadmap once the pilot is complete.", sk: "Mali by sme prehodnotiť plán, keď sa dokončí pilot." },

  { situation: "Formálne e-maily", level: "C1", en: "Please find attached the revised proposal for your consideration.", sk: "V prílohe posielam upravený návrh na zváženie." },
  { situation: "Formálne e-maily", level: "C1", en: "I would appreciate it if you could confirm receipt at your earliest convenience.", sk: "Bol by som vďačný, keby ste čo najskôr potvrdili prijatie.", tip: "at your earliest convenience = čo najskôr." },
  { situation: "Formálne e-maily", level: "C1", en: "Should you require any further information, please do not hesitate to contact me.", sk: "Ak budete potrebovať ďalšie informácie, neváhajte ma kontaktovať." },
  { situation: "Formálne e-maily", level: "C1", en: "We regret to inform you that the shipment has been delayed.", sk: "S poľutovaním vám oznamujeme, že zásielka bola oneskorená." },

  { situation: "Vyjednávanie a kompromisy", level: "C1", en: "We're willing to make concessions provided that the deadline is extended.", sk: "Sme ochotní urobiť ústupky za predpokladu, že sa predĺži termín." },
  { situation: "Vyjednávanie a kompromisy", level: "C1", en: "Let's explore a middle ground that addresses both concerns.", sk: "Nájdime strednú cestu, ktorá vyrieši obe obavy.", tip: "middle ground = stredná cesta." },
  { situation: "Vyjednávanie a kompromisy", level: "C1", en: "I'm afraid that's a deal-breaker for us.", sk: "Obávam sa, že to je pre nás neprekonateľná podmienka.", tip: "deal-breaker = dôvod, prečo dohoda padne." },

  { situation: "Prezentácie a čísla", level: "C1", en: "As you can see from the chart, sales have plateaued.", sk: "Ako vidíte na grafe, predaj sa ustálil.", tip: "plateau = ustáliť sa na úrovni." },
  { situation: "Prezentácie a čísla", level: "C1", en: "Let me draw your attention to the figures in the bottom right.", sk: "Dovoľte mi upozorniť na čísla vpravo dole." },
  { situation: "Prezentácie a čísla", level: "C1", en: "To put these numbers into perspective, …", sk: "Aby sme tieto čísla videli v kontexte, …" },

  { situation: "Feedback a leadership", level: "C1", en: "I'd like to give you some constructive feedback on the project.", sk: "Chcel by som vám dať konštruktívnu spätnú väzbu k projektu." },
  { situation: "Feedback a leadership", level: "C1", en: "Going forward, let's make this a regular check-in.", sk: "Do budúcnosti z toho spravme pravidelnú kontrolu." },
  { situation: "Feedback a leadership", level: "C1", en: "I appreciate your ownership of the issue.", sk: "Oceňujem, že si vzal zodpovednosť za ten problém.", tip: "ownership = prevzatie zodpovednosti." },

  { situation: "Názory a diskusia", level: "C1", en: "I take your point, but I'd argue that the data tells a different story.", sk: "Chápem váš argument, ale tvrdil by som, že dáta hovoria o niečom inom." },
  { situation: "Názory a diskusia", level: "C1", en: "That's not entirely accurate – the figures suggest otherwise.", sk: "To nie je celkom presné – čísla svedčia o opaku." },
  { situation: "Názory a diskusia", level: "C1", en: "I'd go along with that in principle.", sk: "V zásade by som s tým súhlasil.", tip: "go along with = súhlasiť, pridať sa." },

  { situation: "Sťažnosti a problémy", level: "C1", en: "I'd like to raise a concern about the quality of the service.", sk: "Chcel by som vysloviť obavu o kvalite služieb." },
  { situation: "Sťažnosti a problémy", level: "C1", en: "We reserve the right to escalate this matter.", sk: "Vyhradzujeme si právo eskalovať túto záležitosť." },

  { situation: "Pracovný pohovor", level: "C1", en: "What are your long-term career aspirations?", sk: "Aké sú vaše dlhodobé kariérne ambície?" },
  { situation: "Pracovný pohovor", level: "C1", en: "I consider myself a quick learner with strong attention to detail.", sk: "Považujem sa za rýchleho učiaceho sa človeka s dôrazom na detail." },

  // Akademická diskusia (C1)
  { situation: "Akademická diskusia", level: "C1", en: "The findings suggest a strong correlation between the two variables.", sk: "Zistenia naznačujú silnú koreláciu medzi dvoma premennými." },
  { situation: "Akademická diskusia", level: "C1", en: "It could be argued that the evidence is inconclusive.", sk: "Dalo by sa tvrdiť, že dôkazy nie sú presvedčivé." },
  { situation: "Akademická diskusia", level: "C1", en: "This raises an important question about the methodology.", sk: "To vyvoláva dôležitú otázku ohľadom metodológie." },
  { situation: "Akademická diskusia", level: "C1", en: "Further research is needed to confirm these results.", sk: "Na potvrdenie týchto výsledkov je potrebný ďalší výskum." },
  { situation: "Akademická diskusia", level: "C1", en: "In contrast to previous studies, our data indicate a decline.", sk: "Na rozdiel od predchádzajúcich štúdií naše dáta ukazujú pokles." },
  { situation: "Akademická diskusia", level: "C1", en: "To sum up, the argument rests on three key premises.", sk: "Zhrnuté, argument stojí na troch kľúčových premisách." },
  { situation: "Akademická diskusia", level: "C1", en: "The study has several limitations worth acknowledging.", sk: "Štúdia má niekoľko obmedzení, ktoré treba priznať." },
  { situation: "Akademická diskusia", level: "C1", en: "Let me clarify what I mean by 'sample bias'.", sk: "Dovoľte mi objasniť, čo myslím pod „výberovou chybou“." },

  // Zmluvy a formálne rokovania (C1–C2)
  { situation: "Zmluvy a formálne rokovania", level: "C1", en: "The parties agree to the terms and conditions set out below.", sk: "Zmluvné strany súhlasia s podmienkami uvedenými nižšie." },
  { situation: "Zmluvy a formálne rokovania", level: "C1", en: "This agreement shall be governed by the laws of the Slovak Republic.", sk: "Táto dohoda sa riadi právom Slovenskej republiky." },
  { situation: "Zmluvy a formálne rokovania", level: "C1", en: "Either party may terminate the contract with 30 days' notice.", sk: "Ktorákoľvek strana môže vypovedať zmluvu s 30-dňovou výpovednou lehotou." },
  { situation: "Zmluvy a formálne rokovania", level: "C1", en: "We reserve the right to amend the terms at any time.", sk: "Vyhradzujeme si právo kedykoľvek upraviť podmienky." },
  { situation: "Zmluvy a formálne rokovania", level: "C1", en: "Please sign and return the enclosed copy.", sk: "Podpíšte prosím a pošlite späť priloženú kópiu." },
  { situation: "Zmluvy a formálne rokovania", level: "C1", en: "The deadline for submissions has been extended until further notice.", sk: "Termín na podanie žiadostí bol predĺžený až do odvolania." },
  { situation: "Zmluvy a formálne rokovania", level: "C2", en: "Notwithstanding the foregoing, the supplier shall not be liable for delays.", sk: "Bez ohľadu na vyššie uvedené dodávateľ nezodpovedá za meškania.", tip: "notwithstanding = bez ohľadu na (formálne)." },
  { situation: "Zmluvy a formálne rokovania", level: "C2", en: "In witness whereof, the parties have signed this agreement.", sk: "Na dôkaz čoho strany túto dohodu podpísali.", tip: "in witness whereof = na dôkaz čoho (právna formulka)." }
];
