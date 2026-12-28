/* Engli – frázy a konverzácia (11 situácií, 88 fráz, úrovne A2–B2) */
window.ENG_DATA = window.ENG_DATA || {};

ENG_DATA.phraseSituations = [
  { name: "Small talk", emoji: "👋", desc: "Zoznamovanie a prvé vety s novými ľuďmi" },
  { name: "V reštaurácii", emoji: "🍽️", desc: "Objednávanie, jedálny lístok a účet" },
  { name: "Cestovanie a letisko", emoji: "✈️", desc: "Letisko, vlak, cesta a pamiatky" },
  { name: "Hotel", emoji: "🛏️", desc: "Recepcia, rezervácia a izba" },
  { name: "Práca a meetingy", emoji: "💼", desc: "Stretnutia, termíny a office frázy" },
  { name: "Telefón a e-maily", emoji: "📞", desc: "Telefonát a krátke odkazovanie" },
  { name: "Nakupovanie", emoji: "🛍️", desc: "V obchode, veľkosti, platba a vrátenie" },
  { name: "Zdravie a lekár", emoji: "🩺", desc: "U lekára, príznaky a lieky" },
  { name: "Sťažnosti a problémy", emoji: "😤", desc: "Keď niečo nie je v poriadku" },
  { name: "Názory a diskusia", emoji: "💬", desc: "Súhlas, nesúhlas a argumenty" },
  { name: "Formálne e-maily", emoji: "✉️", desc: "Ustálené frázy do pracovnej korešpondencie" },
  { name: "Korporátna hovorová angličtina", emoji: "🏢", desc: "Office frázy, ktoré počuješ na každom calle" },
  { name: "Prezentácie a čísla", emoji: "📊", desc: "Grafy, trendy a prezentovanie pred ľuďmi" },
  { name: "Pracovný pohovor", emoji: "🤝", desc: "Otázky a odpovede na interview" }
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
  { situation: "Pracovný pohovor", level: "B1", en: "Do you have any questions for us?", sk: "Máte na nás nejaké otázky?", tip: "Vždy si priprav 2–3 otázky – ukazujú záujem." }
];
