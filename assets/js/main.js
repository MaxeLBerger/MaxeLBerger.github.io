// Shared by the portfolio and the individual project pages.
(() => {
    'use strict';

    const translations = {
        "de": {
            "page.title": "Maximilian Haak | Websites und Apps für Betriebe rund um Rosenheim",
            "skip": "Zum Inhalt",
            "nav.home": "Start",
            "nav.portfolio": "Projekte",
            "nav.about": "Über mich",
            "nav.services": "Leistungen",
            "nav.contact": "Kontakt",
            "hello": "Servus, ich bin",
            "bio": "Softwareentwickler aus Bruckmühl. In meiner Freizeit baue ich Spiele.",
            "claim": "Ich baue Websites und Apps für Betriebe rund um Rosenheim.",
            "call": "Anrufen: 0160 7728146",
            "price": "2.500 €",
            "price.hint": "Websites ab",
            "offer.title": "Was kostet eine Website",
            "offer.from": "ab",
            "offer.text": "Eine Website mit bis zu fünf Seiten ist meist in 3 bis 5 Wochen fertig. Den genauen Preis bekommst du schriftlich, bevor ich anfange.",
            "offer.tax": "Als Kleinunternehmer nach § 19 UStG berechne ich keine Umsatzsteuer.",
            "offer.extra": "Auf Wunsch dazu: Onlineshop, Redaktionssystem zum Selbstpflegen, weitere Sprachen oder laufende Pflege.",
            "offer.plan": "Gespräch und Aufbau",
            "offer.plan.text": "Was deine Kunden suchen und welche Seiten es dafür braucht",
            "offer.design": "Eigenes Design",
            "offer.design.text": "Startseite und bis zu vier Unterseiten, kein Baukasten",
            "offer.mobile": "Fürs Handy gebaut",
            "offer.mobile.text": "Schnell, gut lesbar und mit einem Tipp angerufen",
            "offer.google": "Bei Google auffindbar",
            "offer.google.text": "Saubere Seitentitel, Beschreibungen und Ortsangaben",
            "offer.contact": "Kontakt und Rechtliches",
            "offer.contact.text": "Telefon, E-Mail, Formular, Impressum und Datenschutz",
            "offer.launch": "Start",
            "offer.launch.text": "Veröffentlichung auf deiner Domain und Einweisung",
            "clients.title": "Kundenprojekte",
            "compare.old": "Bisherige Website",
            "compare.new": "Mein Entwurf",
            "compare.before": "Bisherige Startseite der Imkerei Feuerstein mit drei Textspalten und orangefarbener Navigation",
            "compare.after": "Mein Entwurf mit dem Imker, seinen Honiggläsern und dem Einstieg zum Shop",
            "compare.label": "Website vergleichen. Links mein Entwurf, rechts die bisherige Website.",
            "process.title": "So arbeiten wir zusammen",
            "process.cta": "Projekt besprechen",
            "process.steps": "Wie läuft ein Projekt ab?",
            "process.talk": "Im ersten Gespräch klären wir, wen du erreichen willst und was deine Website oder App können soll.",
            "process.scope": "Wir legen fest, was ich umsetze, wie viel es kostet und wann wir starten.",
            "process.draft": "Du probierst den Entwurf auf deinem Handy oder am Rechner aus. Dein Feedback fließt direkt in die Umsetzung ein.",
            "process.start": "Wir testen die wichtigsten Funktionen zusammen. Wenn alles passt, geht dein Projekt online.",
            "process.prepare": "Was brauchst du für ein Angebot?",
            "process.material": "Schreib mir, was du vorhast und welche Funktionen dir wichtig sind. Wenn du schon eine Website hast, schick mir gern den Link. Auch ein Wunschtermin hilft mir bei der Planung.",
            "process.update": "Kann ich später selbst Inhalte ändern?",
            "process.cms": "Ja. Wenn du zum Beispiel regelmäßig Termine, Bilder oder Produkte ändern möchtest, richte ich dir ein Redaktionssystem ein und zeige dir, wie du es nutzt.",
            "projects.title": "Ausgewählte Projekte",
            "projects.all": "Alle Projekte",
            "all": "Alle",
            "own": "Eigene Projekte",
            "clients": "Kundenprojekte",
            "imkerei.type": "Website & Shop · Demo",
            "imkerei.text": "Für die Familienimkerei Feuerstein aus Elchingen habe ich die Website neu gestaltet. In der Demo kannst du 103 Produkte durchsuchen und in den Warenkorb legen. Das Bestellsystem ist noch in Arbeit.",
            "demo": "Demo ansehen",
            "more": "Projektseite",
            "albert.type": "3D-Spiel · Künstliche Intelligenz",
            "albert.text": "Erst spielst du selbst, dann schickst du deinen Albert allein in die Arena. Ein neuronales Netz, das ich für dieses Browser-Spiel geschrieben habe, lernt aus deinen Entscheidungen.",
            "play": "Jetzt spielen",
            "e46customz.type": "3D-Modellierung · Blender",
            "e46customz.text": "Aus Fotos und den Originalmaßen habe ich in Blender eine E46 Limousine mit M Sportpaket II rekonstruiert. Unter der animierten Motorhaube steckt der M54B25. Für die Karosserie gibt es 13 Lackvarianten.",
            "similar": "Projekt besprechen",
            "danielbrecheis.type": "Webdesign · In Arbeit",
            "danielbrecheis.text": "Für Daniel Brecheis von Human Bridges Consulting entwickle ich eine Website für seine Arbeit im HR-Coaching, in Workshops und im Interim-Management.",
            "senihelp24.type": "Webentwicklung · In Arbeit",
            "senihelp24.text": "Für senihelp24.pl entwickle ich mit Next.js eine neue Website. Sie ist eines meiner ersten Projekte als selbstständiger Softwareentwickler.",
            "e46.type": "Desktop-App · Electron",
            "e46.text": "Hier treffen sich meine beiden Hobbys. Mit E46 Studio kann ich über die serielle Schnittstelle die Steuergeräte eines BMW E46 codieren. Die App habe ich mit Electron und TypeScript gebaut.",
            "live": "Website öffnen",
            "aicaptain.type": "KI-Assistent · VS Code",
            "aicaptain.text": "Meine Erweiterung für Visual Studio Code hilft beim Schreiben und Prüfen von Code und bei der Fehlersuche. Dafür habe ich Sprachmodelle über ihre APIs in den Editor eingebunden.",
            "capitalcombo.type": "Web-App · Marktanalyse mit KI",
            "capitalcombo.text": "Mit ChartCombo lasse ich mehrere KI-Modelle denselben Chart bewerten und vergleiche ihre Antworten. Eigene Trades lassen sich im Kursverlauf nachprüfen, neue Handelsregeln zuerst im Backtest und im Paper-Modus testen. Die Analyse im Bild zeigt historische Kurse in einem Demo-Konto.",
            "aurevia.type": "Spielkonzept · UI-Design",
            "aurevia.text": "Für dieses kooperative Fantasy-Abenteuer habe ich Hauptmenü, Spielstände und Steuerungshinweise entworfen. Das Hintergrundmotiv ist KI-generiert. Am spielbaren Prototyp arbeite ich noch.",
            "haakly.type": "Redaktionssystem · TypeScript",
            "haakly.text": "In meinem selbst gehosteten CMS bleibt jede Änderung als eigene Version erhalten. So kann ich eine frühere Fassung einer Website mit wenigen Klicks wieder online stellen.",
            "dealhunter.type": "Automatisierung · Python",
            "dealhunter.text": "Dieser Agent durchsucht Kleinanzeigen und meldet passende Angebote per Telegram. Bei einem E46 vergleicht er zum Beispiel Preis, Zustand und Kilometerstand mit ähnlichen Autos.",
            "ageofmax.type": "Browserspiel · Phaser",
            "ageofmax.text": "Von der Steinzeit bis in die Zukunft verteidigst du deine Basis auf einer einzigen Bahn. Ich habe dafür fünf Epochen mit eigenen Einheiten und Türmen in Phaser umgesetzt.",
            "github": "GitHub",
            "detreview.type": "Entwicklertool · Python",
            "detreview.text": "Mein Werkzeug sortiert Änderungen in großen Git-Branches nach festen Regeln vor. KI-Agenten prüfen anschließend die Stellen, bei denen noch Fragen offen sind.",
            "kundenkalender.type": "Desktop-App · Tauri",
            "kundenkalender.text": "Ein Kalender für Windows, der alle Termine lokal in einer JSON-Datei speichert. Serientermine, Drag-and-drop und der Export als ICS oder CSV funktionieren auch offline.",
            "reachlab.type": "Datenanalyse · Python",
            "reachlab.text": "Mit reachlab vergleiche ich die Reichweite identischer Kurzvideos auf Instagram und TikTok. Dafür analysiere ich unter anderem Schnitte, Lautstärke, Sprache und Texteinblendungen.",
            "shookroko.type": "Browserspiel · Phaser",
            "shookroko.text": "Für dieses kleine Actionspiel habe ich die Spiellogik mit Phaser und TypeScript geschrieben und die Spielfläche an unterschiedliche Bildschirmgrößen angepasst.",
            "medieval.type": "Strategiespiel · Pixel-Art",
            "medieval.text": "Ein Strategiespiel im Browser mit mittelalterlicher Pixelgrafik. Du platzierst Türme entlang eines Weges und verteidigst ihn gegen immer neue Angriffswellen.",
            "about.p1a": "Ich bin in Bruckmühl aufgewachsen, und hier hat sich auch meine Autoliebe entwickelt. Derzeit habe ich zwei alte BMWs (",
            "about.p1b": "), die ich mit echter Liebe hege und pflege.",
            "about.p2": "2020 habe ich mit dem Programmieren angefangen, zuerst mit kleinen Websites, danach mit Java. 2022 folgte die Ausbildung zum Softwareentwickler, vor allem mit Delphi und Datenbanken. In der Zeit bin ich bei KI hängen geblieben. Heute arbeite ich in fast jedem Projekt mit Claude Code, Codex oder Copilot. Kollegen habe ich bereits mehrfach in internen Workshops gezeigt, wie man AI Agents sinnvoll einsetzt.",
            "about.p3": "Für Unternehmen und Selbstständige aus der Region entwickle ich Websites und Web-Apps, wo es passt, auch Automatisierungen mit KI. Ansprechpartner bin ich dabei selbst, vom ersten Gespräch bis die Seite online ist.",
            "about.p4": "Ich kann richtig gut mit Menschen und habe viel Empathie, auch wenn man das einem ITler und Autisten vielleicht nicht zutraut.",
            "about.p5": "Zum Ausgleich spiele ich Fußball und gehe ins Gym. Ich gehe gerne spazieren und mache auch mal gar nichts, das brauche ich nach 12 Stunden am PC.",
            "nav.tech": "Mein Tech Stack",
            "stack.web": "Web, 3D & Games",
            "stack.ai": "KI & Agents",
            "stack.tools": "Sprachen & Tools",
            "stack.more": "Außerdem im Einsatz",
            "stack.motion": "Hintergrundanimation",
            "services.intro": "Ich arbeite mit Unternehmen, Selbstständigen und Vereinen zusammen. Vom ersten Gespräch bis zum Start deines Projekts hast du direkt mit mir zu tun.",
            "web.example": "Imkerei Feuerstein ansehen",
            "web.title": "Websites & Shops",
            "web.text": "Ich gestalte und programmiere deine Website für Smartphone und Desktop. Auf Wunsch richte ich einen Shop ein und zeige dir, wie du Bilder und Texte selbst änderst.",
            "app.example": "Haakly ansehen",
            "app.title": "Web-Apps",
            "app.text": "Ich bringe Termine, Buchungen und Kundendaten in einer Web-App zusammen. Dein Team bekommt eigene Zugänge und kann die bisherigen Systeme weiter nutzen.",
            "ai.example": "DealHunter ansehen",
            "ai.title": "KI & Automatisierung",
            "ai.text": "Ich entwickle Assistenten, die Dokumente durchsuchen oder Berichte vorbereiten. In einem Pilotprojekt prüfen wir, wie viel Zeit du sparst und was der Betrieb kostet.",
            "contact.title": "Sag Servus",
            "contact.copy": "E-Mail-Adresse kopieren",
            "contact.copied": "Adresse kopiert",
            "contact.selected": "Adresse markiert. Bitte manuell kopieren.",
            "contact.intro": "Erzähl mir kurz, was du vorhast. Eine grobe Idee reicht für den Anfang. Ich antworte dir persönlich.",
            "place": "Bruckmühl, Bayern",
            "name": "Dein Name",
            "email": "Deine E-Mail-Adresse",
            "message": "Deine Nachricht",
            "hint": "Du sendest die Nachricht in deinem E-Mail-Programm.",
            "footer.datenschutz": "Datenschutz",
            "send": "E-Mail vorbereiten",
            "footer.impressum": "Impressum",
            "about.alt": "Maximilian mit seinem BMW E46 vor den Alpen",
            "nav.label": "Hauptnavigation",
            "theme": "Farbschema wechseln",
            "menu": "Menü",
            "close": "Schließen",
            "top": "Nach oben",
            "projects.less": "Zur Auswahl",
            "projects.archive": "Alle Projekte",
            "status": "Falls sich dein E-Mail-Programm nicht öffnet, schreib mir direkt an maximilian@haak.in.",
            "empty": "Bitte gib eine Nachricht ein.",
            "views": "Bildansicht",
            "view.menu": "Menü",
            "view.play": "Im Spiel",
            "view.front": "Vorne",
            "view.rear": "Hinten",
            "view.month": "Monat",
            "view.week": "Woche",
            "view.home": "Startseite",
            "view.analysis": "Analyse",
            "albert.other": "Spielszene aus der Arena von Albert Royale",
            "e46customz.other": "Blender-Modell des BMW E46 von hinten",
            "capitalcombo.other": "Analyse in ChartCombo mit Stundenkerzen für Silber und markierten Kursmarken",
            "ageofmax.other": "Spielansicht mit den Einheiten in Age of Max",
            "kundenkalender.other": "Wochenansicht mit den Terminen im Kundenkalender",
            "shookroko.other": "Spielszene aus Shookroko",
            "medieval.other": "Spielansicht von Medieval Tower Defense",
            "imkerei.alt": "Startseite mit Honiggläsern und dem Imker vor seinen Bienenstöcken",
            "albert.alt": "Spielmenü von Albert Royale über der Inselkarte",
            "e46customz.alt": "Blender-Rendering der dunkelblauen BMW E46 Limousine von vorne links",
            "danielbrecheis.alt": "Entwurf der Startseite für Human Bridges Consulting",
            "senihelp24.alt": "Logo von senihelp24",
            "e46.alt": "Startseite des Codiertools E46 Studio",
            "aicaptain.alt": "AI Captain mit Beispiel eines Chats im Editor",
            "capitalcombo.alt": "Startseite von ChartCombo mit einem Berggipfel in der Dämmerung",
            "aurevia.alt": "Menü vor einer Höhlenlandschaft mit Wasserfällen und leuchtenden Ringen",
            "haakly.alt": "Redaktionsansicht mit Entwurf, Versionsliste und Veröffentlichungsstand",
            "dealhunter.alt": "Gefundene Angebote mit Preisbewertung und Zustandsanzeige",
            "ageofmax.alt": "Spielmenü mit einer Zeitleiste der fünf Epochen",
            "detreview.alt": "Übersicht der Befunde und Prüfschritte",
            "kundenkalender.alt": "Monatsansicht mit farbigen Terminen und Kundenliste",
            "reachlab.alt": "Auswertung der Reichweite auf Instagram und TikTok",
            "shookroko.alt": "Startmenü von Shookroko mit der Spielfigur",
            "medieval.alt": "Mittelalterliche Stadt mit Spielmenü in Pixelgrafik"
        },
        "en": {
            "page.title": "Maximilian Haak | Websites and apps for businesses around Rosenheim",
            "skip": "Skip to content",
            "nav.home": "Home",
            "nav.portfolio": "Projects",
            "nav.about": "About me",
            "nav.services": "Services",
            "nav.contact": "Contact",
            "hello": "Hi, I’m",
            "bio": "Software developer from Bruckmühl. In my spare time I make games.",
            "claim": "I build websites and apps for businesses around Rosenheim.",
            "call": "Call 0160 7728146",
            "price": "€2,500",
            "price.hint": "Websites from",
            "offer.title": "What does a website cost",
            "offer.from": "from",
            "offer.text": "A website with up to five pages usually takes 3 to 5 weeks. You get the exact price in writing before I start.",
            "offer.tax": "As a small business under section 19 of the German VAT Act, I do not charge VAT.",
            "offer.extra": "Available on request: online shop, content management system, more languages or ongoing maintenance.",
            "offer.plan": "Planning",
            "offer.plan.text": "What your customers look for and which pages that takes",
            "offer.design": "Custom design",
            "offer.design.text": "Home page and up to four subpages, no templates",
            "offer.mobile": "Built for phones",
            "offer.mobile.text": "Fast, easy to read and one tap to call you",
            "offer.google": "Easy to find on Google",
            "offer.google.text": "Clear page titles, descriptions and location details",
            "offer.contact": "Contact and legal pages",
            "offer.contact.text": "Phone, email, form, legal notice and privacy policy",
            "offer.launch": "Launch",
            "offer.launch.text": "Going live on your domain, with a walkthrough",
            "clients.title": "Client work",
            "compare.old": "Previous website",
            "compare.new": "My design",
            "compare.before": "Original Imkerei Feuerstein homepage with three text columns and an orange navigation bar",
            "compare.after": "My design with the beekeeper, his honey jars and a link to the shop",
            "compare.label": "Compare the websites. My design is on the left, the previous website on the right.",
            "process.title": "Working together",
            "process.cta": "Discuss a project",
            "process.steps": "What are the steps?",
            "process.talk": "We start by discussing your audience and what your website or app needs to do.",
            "process.scope": "We agree on the scope, the price and a start date.",
            "process.draft": "You try out the design on your phone or computer. I use your feedback to refine it.",
            "process.start": "We test the key features together. Once everything works as agreed, we launch.",
            "process.prepare": "What do you need for a quote?",
            "process.material": "Tell me about your idea and which features matter most. If you have an existing site, send me a link. A target date also helps me plan.",
            "process.update": "Can I update the site myself?",
            "process.cms": "Yes. If you want to update events, photos or products regularly, I can set up a content management system and show you how to use it.",
            "projects.title": "Selected projects",
            "projects.all": "All projects",
            "all": "All",
            "own": "Personal projects",
            "clients": "Client projects",
            "imkerei.type": "Website & shop · Demo",
            "imkerei.text": "I redesigned this family apiary’s website in Elchingen. In the demo you can browse 103 products and add them to your cart. The ordering system is still in development.",
            "demo": "View demo",
            "more": "Project page",
            "albert.type": "3D game · Artificial intelligence",
            "albert.text": "First you play, then you send your Albert into the arena alone. A neural network I wrote for this browser game learns from your decisions.",
            "play": "Play now",
            "e46customz.type": "3D modelling · Blender",
            "e46customz.text": "I used photos and original dimensions to reconstruct an E46 saloon with the M Sport II package in Blender. An animated bonnet reveals the M54B25 engine. The body comes in 13 paint colours.",
            "similar": "Discuss a project",
            "danielbrecheis.type": "Web design · In progress",
            "danielbrecheis.text": "I am building a website for Daniel Brecheis of Human Bridges Consulting, covering his HR coaching, workshops and interim management services.",
            "senihelp24.type": "Web development · In progress",
            "senihelp24.text": "I am building a new Next.js website for senihelp24.pl, one of my first projects as a freelance software developer.",
            "e46.type": "Desktop app · Electron",
            "e46.text": "This is where two of my hobbies meet. E46 Studio lets me code BMW E46 control units over a serial connection. I built the app with Electron and TypeScript.",
            "live": "Visit website",
            "aicaptain.type": "AI assistant · VS Code",
            "aicaptain.text": "My Visual Studio Code extension brings language models directly into the editor to write, review and debug code.",
            "capitalcombo.type": "Web app · AI market analysis",
            "capitalcombo.text": "ChartCombo lets me put the same chart in front of several AI models and compare their answers. You can review your own trades on the price chart and try new trading rules in a backtest and in paper mode first. The analysis shown here uses historical prices in a demo account.",
            "aurevia.type": "Game concept · UI design",
            "aurevia.text": "I designed the main menu, save slots and control hints for a cooperative fantasy adventure. The background art is AI-generated. The playable prototype is in progress.",
            "haakly.type": "CMS · TypeScript",
            "haakly.text": "My self-hosted CMS stores every change as a separate revision, so I can restore an earlier release of a site in a few clicks.",
            "dealhunter.type": "Automation · Python",
            "dealhunter.text": "This agent scans classifieds and sends matches via Telegram. For an E46, it compares price, condition and mileage with similar cars.",
            "ageofmax.type": "Browser game · Phaser",
            "ageofmax.text": "Defend your base on a single lane from the Stone Age to the future. I built five eras with their own units and towers in Phaser.",
            "github": "GitHub",
            "detreview.type": "Developer tool · Python",
            "detreview.text": "My tool sorts changes on large Git branches using a fixed set of rules. AI agents then review the changes that still need attention.",
            "kundenkalender.type": "Desktop app · Tauri",
            "kundenkalender.text": "A Windows calendar that keeps appointments in a local JSON file. Recurring events, drag and drop, and ICS or CSV exports all work offline.",
            "reachlab.type": "Data analysis · Python",
            "reachlab.text": "I use reachlab to compare the reach of identical short videos on Instagram and TikTok. It analyses cuts, loudness, speech and on-screen text.",
            "shookroko.type": "Browser game · Phaser",
            "shookroko.text": "I wrote the game logic for this action game in Phaser and TypeScript and adapted the play area to different screen sizes.",
            "medieval.type": "Strategy game · Pixel art",
            "medieval.text": "A medieval strategy game with pixel art. Place towers along a path and defend it against successive waves of enemies in the browser.",
            "about.p1a": "I grew up in Bruckmühl, and that is also where my love for cars began. Right now I have two old BMWs (",
            "about.p1b": "), which I look after with real love.",
            "about.p2": "I started programming in 2020, first with small websites, then with Java. In 2022 I began my apprenticeship as a software developer, mostly working with Delphi and databases. That is when I got hooked on AI. Today I use Claude Code, Codex or Copilot in almost every project. I have already shown colleagues in several internal workshops how to put AI agents to good use.",
            "about.p3": "For businesses and self-employed people in the region I build websites and web apps, and where it fits, AI automations too. You deal with me directly, from the first conversation until the site is online.",
            "about.p4": "I am really good with people and have a lot of empathy, even if you might not expect that from someone who works in IT and is autistic.",
            "about.p5": "To balance things out, I play football and go to the gym. I also like going for walks and sometimes doing nothing at all, which I need after 12 hours at the PC.",
            "nav.tech": "My tech stack",
            "stack.web": "Web, 3D & Games",
            "stack.ai": "AI & Agents",
            "stack.tools": "Languages & Tools",
            "stack.more": "I also use",
            "stack.motion": "Background animation",
            "services.intro": "I work with companies, freelancers and clubs. You work directly with me from our first conversation through launch.",
            "web.example": "View Imkerei Feuerstein",
            "web.title": "Websites & shops",
            "web.text": "I design and build websites for mobile and desktop. I can also set up a shop and show you how to update images and text yourself.",
            "app.example": "View Haakly",
            "app.title": "Web apps",
            "app.text": "I bring appointments, bookings and customer data together in a web app. Everyone on your team gets their own login and can keep using your existing systems.",
            "ai.example": "View DealHunter",
            "ai.title": "AI & automation",
            "ai.text": "I build assistants that search documents or prepare reports. We start with a pilot to measure how much time you save and what it costs to run.",
            "contact.title": "Say hello",
            "contact.copy": "Copy email address",
            "contact.copied": "Address copied",
            "contact.selected": "Address selected. Please copy it manually.",
            "contact.intro": "Tell me what you have in mind. A rough idea is enough to get started. I’ll get back to you personally.",
            "place": "Bruckmühl, Bavaria",
            "name": "Your name",
            "email": "Your email address",
            "message": "Your message",
            "hint": "You’ll review and send the message in your email app.",
            "footer.datenschutz": "Privacy policy",
            "send": "Prepare email",
            "footer.impressum": "Legal notice",
            "about.alt": "Maximilian with his BMW E46 in front of the Alps",
            "nav.label": "Main navigation",
            "theme": "Switch colour scheme",
            "menu": "Menu",
            "close": "Close",
            "top": "Back to top",
            "projects.less": "Back to selection",
            "projects.archive": "All projects",
            "status": "If your email app does not open, write to me directly at maximilian@haak.in.",
            "empty": "Please enter a message.",
            "views": "Image view",
            "view.menu": "Menu",
            "view.play": "Gameplay",
            "view.front": "Front",
            "view.rear": "Rear",
            "view.month": "Month",
            "view.week": "Week",
            "view.home": "Start page",
            "view.analysis": "Analysis",
            "albert.other": "In-game view of the Albert Royale arena",
            "e46customz.other": "Rear view of the BMW E46 model in Blender",
            "capitalcombo.other": "Analysis view in ChartCombo with hourly silver candles and marked price levels",
            "ageofmax.other": "Units in action in Age of Max",
            "kundenkalender.other": "Weekly appointments in Kundenkalender",
            "shookroko.other": "Gameplay in Shookroko",
            "medieval.other": "Gameplay in Medieval Tower Defense",
            "imkerei.alt": "Home page with honey jars and the beekeeper by his hives",
            "albert.alt": "Albert Royale game menu above the island map",
            "e46customz.alt": "Blender render of a dark blue BMW E46 saloon seen from the front left",
            "danielbrecheis.alt": "Home page design for Human Bridges Consulting",
            "senihelp24.alt": "senihelp24 logo",
            "e46.alt": "E46 Studio coding tool landing page",
            "aicaptain.alt": "AI Captain with a sample chat in the editor",
            "capitalcombo.alt": "ChartCombo start page with a mountain peak at dusk",
            "aurevia.alt": "Menu set against a cavern with waterfalls and glowing rings",
            "haakly.alt": "Editor view with draft, version history and publication status",
            "dealhunter.alt": "Matches with price ratings and condition indicators",
            "ageofmax.alt": "Game menu showing a timeline of the five eras",
            "detreview.alt": "Report with findings and review steps",
            "kundenkalender.alt": "Month view with colour-coded appointments and a customer list",
            "reachlab.alt": "Instagram and TikTok reach report",
            "shookroko.alt": "Shookroko start menu with the player character",
            "medieval.alt": "Medieval town and game menu in pixel art"
        }
    };

    for (const lang of ['de', 'en']) {
        Object.assign(translations[lang], window.PROJECT_TRANSLATIONS?.[lang]);
    }

    const root = document.documentElement;
    const byId = id => document.getElementById(id);
    const read = key => {
        try { return localStorage.getItem(key); } catch { return null; }
    };
    function remember(key, value) {
        try { localStorage.setItem(key, value); } catch { /* Private browsing */ }
    }

    const comparisons = document.querySelectorAll('.comparison input');
    function updateComparison(slider) {
        const comparison = slider.parentElement;
        comparison.style.setProperty('--reveal', slider.value + '%');
        comparison.classList.toggle('show-old', slider.valueAsNumber < 36);
        comparison.classList.toggle('show-new', slider.valueAsNumber > 55);
        slider.setAttribute('aria-valuetext', slider.value + '% ' + translations[language]['compare.new']);
    }
    comparisons.forEach(slider => slider.addEventListener('input', () => updateComparison(slider)));
    const langToggle = byId('langToggle');
    let language = read('lang') === 'en' ? 'en' : 'de';
    function translate() {
        root.lang = language;
        const dict = translations[language];
        for (const attribute of ['', 'alt', 'aria-label']) {
            const key = attribute ? 'data-i18n-' + attribute : 'data-i18n';
            document.querySelectorAll('[' + key + ']').forEach(element => {
                const text = dict[element.getAttribute(key)];
                if (!text) return;
                if (attribute) element.setAttribute(attribute, text);
                else element.textContent = text;
            });
        }
        langToggle.querySelector('.lang-label').textContent = language === 'de' ? 'EN' : 'DE';
        comparisons.forEach(updateComparison);
        langToggle.setAttribute('aria-label', language === 'de' ? 'Switch to English' : 'Auf Deutsch wechseln');
    }
    if (langToggle) translate();
    langToggle?.addEventListener('click', () => {
        language = language === 'de' ? 'en' : 'de';
        translate();
        remember('lang', language);
    });

    root.dataset.colorScheme = read('color-scheme') === 'dark' ? 'dark' : 'light';
    byId('themeToggle').addEventListener('click', () => {
        root.dataset.colorScheme = root.dataset.colorScheme === 'dark' ? 'light' : 'dark';
        remember('color-scheme', root.dataset.colorScheme);
    });

    const navbar = byId('navbar');
    const toggle = byId('menuToggle');
    const nav = byId('navLinks');
    function setMenu(open) {
        toggle.setAttribute('aria-expanded', String(open));
        toggle.classList.toggle('active', open);
        nav.classList.toggle('open', open);
    }
    toggle.addEventListener('click', () => {
        const open = !nav.classList.contains('open');
        setMenu(open);
        if (open) nav.querySelector('a').focus({preventScroll: true});
    });
    document.addEventListener('click', event => {
        if (!toggle.contains(event.target)) setMenu(false);
    });
    document.addEventListener('focusin', event => {
        if (!navbar.contains(event.target)) setMenu(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && nav.classList.contains('open')) {
            setMenu(false);
            toggle.focus();
        }
    });
    const sections = [...document.querySelectorAll('.portfolio > section')];
    let active;
    function highlightSection() {
        navbar.classList.toggle('scrolled', window.scrollY > 10);
        if (!sections.length) return;
        const limit = Math.max(navbar.offsetHeight + 20, window.innerHeight * .33);
        const section = sections.findLast(item => item.getBoundingClientRect().top <= limit);
        if (active === section) return;
        active = section;
        nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
        nav.querySelector('a[href="#' + section?.id + '"]')?.setAttribute('aria-current', 'location');
    }
    highlightSection();
    window.addEventListener('scroll', highlightSection, {passive: true});
    window.addEventListener('resize', highlightSection);

    if (!byId('work')) return;

    const wave = document.querySelector('.stack-wave');
    const motion = byId('stackMotion');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            for (const {target, isIntersecting} of entries) {
                if (target.matches('.stack-row')) {
                    if (!isIntersecting) continue;
                    if (!wave.classList.contains('paused')) target.classList.add('entered');
                    observer.unobserve(target);
                } else {
                    target.classList.toggle('flowing', isIntersecting);
                }
            }
        });
        document.querySelectorAll('.inn-current, .stack-wave, .stack-row').forEach(element => observer.observe(element));
        motion.hidden = false;
        motion.addEventListener('click', () => {
            const paused = wave.classList.toggle('paused');
            motion.setAttribute('aria-pressed', String(!paused));
        });
    }
    document.querySelectorAll('.stack-row li').forEach(item => {
        item.addEventListener('pointerenter', () => {
            wave.style.setProperty('--tone', item.dataset.tone);
            wave.classList.add('tinted');
        });
        item.addEventListener('pointerleave', () => {
            wave.classList.remove('tinted');
            wave.style.removeProperty('--tone');
        });
    });

    const expand = byId('expand');
    const filters = byId('filters');
    const articles = byId('work').querySelectorAll('article');
    const heading = document.querySelector('#projects h2 span');
    function filterProjects(filter) {
        filters.querySelectorAll('button').forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
        });
        articles.forEach(article => {
            article.hidden = filters.hidden ? !article.hasAttribute('data-featured')
                : filter !== 'all' && article.dataset.kind !== filter;
        });
    }
    expand.addEventListener('click', () => {
        filters.hidden = !filters.hidden;
        expand.setAttribute('aria-expanded', String(!filters.hidden));
        expand.querySelector('span').dataset.i18n = filters.hidden ? 'projects.all' : 'projects.less';
        heading.dataset.i18n = filters.hidden ? 'projects.title' : 'projects.archive';
        translate();
        filterProjects('all');
        byId('projects').scrollIntoView();
    });
    filters.addEventListener('click', event => {
        if (event.target.dataset.filter) filterProjects(event.target.dataset.filter);
    });
    // Touch screens have no hover, so there the card in view colours the mountains.
    const oneColumn = window.matchMedia('(hover: none) and (max-width: 710px)');
    const scenery = byId('projects');
    let current;
    let queued = false;
    function colourMountains() {
        queued = false;
        scenery.classList.toggle('by-scroll', oneColumn.matches);
        const area = scenery.getBoundingClientRect();
        const middle = window.innerHeight * .5;
        let nearest;
        if (oneColumn.matches && area.top < middle && area.bottom > 0) {
            let shortest = Infinity;
            articles.forEach(article => {
                if (article.hidden) return;
                const box = article.getBoundingClientRect();
                const distance = Math.abs((box.top + box.bottom) / 2 - middle);
                if (distance < shortest) {
                    shortest = distance;
                    nearest = article.querySelector('.project');
                }
            });
        }
        if (nearest === current) return;
        current?.classList.remove('current');
        nearest?.classList.add('current');
        current = nearest;
    }
    function queueColour() {
        if (queued) return;
        queued = true;
        requestAnimationFrame(colourMountains);
    }
    colourMountains();
    window.addEventListener('scroll', queueColour, {passive: true});
    window.addEventListener('resize', queueColour);

    function setupViews(article, dialog) {
        const buttons = [...dialog.querySelectorAll('.views button')];
        if (!buttons.length) return;
        const pictures = article.querySelectorAll('.cover img');
        const preview = dialog.querySelector('.preview img');
        const key = preview.dataset.i18nAlt.split('.')[0];
        function select(index) {
            buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
            preview.src = pictures[index].src;
            preview.dataset.i18nAlt = key + (index === 0 ? '.alt' : '.other');
            preview.alt = translations[language][preview.dataset.i18nAlt];
        }
        buttons.forEach((button, index) => button.addEventListener('click', () => select(index)));
        dialog.addEventListener('keydown', event => {
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            const index = event.key === 'ArrowLeft' ? 0 : 1;
            select(index);
            buttons[index].focus({preventScroll: true});
        });
        let start;
        preview.addEventListener('pointerdown', event => {
            if (event.isPrimary && event.pointerType === 'touch') start = event.clientX;
        });
        preview.addEventListener('pointercancel', () => { start = undefined; });
        preview.addEventListener('pointerup', event => {
            if (!event.isPrimary || start === undefined) return;
            const distance = event.clientX - start;
            start = undefined;
            if (Math.abs(distance) > 40) select(distance < 0 ? 1 : 0);
        });
        dialog.addEventListener('close', () => select(0));
    }

    articles.forEach(article => {
        const dialog = article.querySelector('dialog');
        setupViews(article, dialog);
        article.querySelector('.project').addEventListener('click', () => dialog.showModal());
        dialog.querySelector('.close').addEventListener('click', () => dialog.close());
        dialog.querySelector('a[href="#contact"]')?.addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', event => {
            if (event.target === dialog) dialog.close();
        });
    });

    function playService(art) {
        if (art.classList.contains('playing')) return;
        art.classList.add('playing');
        const animations = art.getAnimations({subtree: true});
        Promise.allSettled(animations.map(animation => animation.finished)).then(() => art.classList.remove('playing'));
    }
    const serviceObserver = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
        for (const {target, intersectionRatio} of entries) {
            if (intersectionRatio < .6) continue;
            playService(target);
            serviceObserver.unobserve(target);
        }
    }, {threshold: .6});
    document.querySelectorAll('.service button, .client-logos button').forEach(example => {
        const dialog = byId(example.getAttribute('aria-controls'));
        // Keep shared previews available even when the project filter hides the original article.
        if (dialog.parentElement.matches('article')) byId('projects').append(dialog);
        example.addEventListener('click', () => dialog.showModal());
    });
    document.querySelectorAll('.service').forEach(service => {
        const art = service.querySelector('.service-art');
        if (serviceObserver) serviceObserver.observe(art);
        const play = () => playService(art);
        service.addEventListener('pointerenter', play);
        service.addEventListener('focusin', play);
    });

    const copyEmail = byId('copyEmail');
    const copyStatus = byId('copyStatus');
    const address = document.querySelector('.contact-email .address');
    let copyTimer;
    copyEmail.hidden = false;
    copyEmail.addEventListener('click', async () => {
        clearTimeout(copyTimer);
        copyEmail.classList.remove('copied');
        try {
            await navigator.clipboard.writeText(address.textContent);
            copyEmail.classList.add('copied');
            copyStatus.dataset.i18n = 'contact.copied';
        } catch {
            window.getSelection().selectAllChildren(address);
            copyStatus.dataset.i18n = 'contact.selected';
        }
        copyStatus.textContent = translations[language][copyStatus.dataset.i18n];
        copyTimer = setTimeout(() => {
            copyEmail.classList.remove('copied');
            delete copyStatus.dataset.i18n;
            copyStatus.textContent = '';
        }, 3200);
    });

    const message = byId('message');
    message.addEventListener('input', () => message.setCustomValidity(''));
    byId('contactForm').addEventListener('submit', event => {
        event.preventDefault();
        if (!message.value.trim()) {
            message.setCustomValidity(translations[language].empty);
            message.reportValidity();
            return;
        }
        const name = byId('name').value.trim();
        const subject = (language === 'de' ? 'Anfrage über ' : 'Inquiry via ') + 'maximilianhaak.de: ' + name;
        const body = [message.value.trim().replaceAll('\n', '\r\n'), '', '--', name, byId('email').value.trim()].join('\r\n');
        const status = byId('contactFormStatus');
        status.dataset.i18n = 'status';
        status.textContent = translations[language].status;
        location.href = event.currentTarget.action + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
})();
