// Story library. Every fact here comes from the linked Luminovo page, read on 29 December 2026.
// To add a story: copy one block, change the facts, keep "proves" and "limits" honest.
const STORIES = [
  {
    id: "nova", name: "Nova Engineering", type: "EMS", region: "US", people: "600 people",
    industries: ["industrial"], roles: ["operations", "sales"], tags: ["change", "speed"],
    url: "https://luminovo.com/customers/case-studies/nova-engineering",
    call: [
      "Nova Engineering is a US contract manufacturer with 600 people, and they also hesitated to learn another tool.",
      "Within three months of switching, their average quote response was down to two working days.",
      "Could your team test it on one real part list and judge the result themselves?"
    ],
    proof: {
      en: "Nova Engineering, a US contract manufacturer, had the same hesitation. Within three months of switching, their average quote response was down to two working days.",
      de: "Nova Engineering, ein Elektronikfertiger aus den USA, war anfangs ebenso zurückhaltend. Innerhalb von drei Monaten nach dem Wechsel lag die durchschnittliche Antwortzeit auf Anfragen bei zwei Arbeitstagen."
    },
    limit: {
      en: "To be fair, Nova was replacing older quoting software, so your start may look different.",
      de: "Fairerweise: Nova hat eine ältere Kalkulationssoftware ersetzt, Ihr Start kann also anders aussehen."
    },
    proves: ["Two working days average quote response within three months of switching", "The first hesitation about a new tool faded"],
    limits: ["How long the set-up took", "How slow quotes were before the switch", "That a team working from memory or Excel gets the same result"],
    flags: ["Nova has 600 people. If the prospect is much smaller, ask customer success for a closer match."]
  },
  {
    id: "omega", name: "Omega EMS", type: "EMS", region: "US", people: "over 185 people",
    industries: ["industrial", "medical"], roles: ["sales", "operations"], tags: ["speed"],
    url: "https://luminovo.com/customers/case-studies/omega-ems",
    call: [
      "Omega EMS in San Jose has over 185 people and promises customers a quote the same day.",
      "Costing the parts for a quote now takes about 20 minutes, where it used to take several hours.",
      "About 95% of the material work is automated and the exceptions go to a person, so where does your team lose the most time today?"
    ],
    proof: {
      en: "Omega EMS in San Jose now costs the parts for a quote in about 20 minutes, down from several hours. About 95% of the material work is automated, and exceptions are flagged for a person.",
      de: "Omega EMS in San Jose kalkuliert das Material für ein Angebot jetzt in rund 20 Minuten statt in mehreren Stunden. Etwa 95 % der Materialkalkulation laufen automatisch, Ausnahmen werden zur Prüfung markiert."
    },
    limit: {
      en: "Omega focuses on new products and complex builds, so your numbers may differ.",
      de: "Omega ist auf Neuprodukte und komplexe Baugruppen spezialisiert, Ihre Werte können also abweichen."
    },
    proves: ["About 20 minutes to cost the parts for a quote, down from several hours", "About 95% of material requirements automated"],
    limits: ["How long the set-up took", "How many people do the quoting", "Any effect on orders won"],
    flags: []
  },
  {
    id: "indak", name: "Indak Manufacturing", type: "EMS", region: "US", people: "about 300 people",
    industries: ["industrial", "automotive"], roles: ["sales", "operations"], tags: ["speed", "risk"],
    url: "https://luminovo.com/customers/case-studies/indak-manufacturing",
    call: [
      "Indak is a US manufacturer with more than 70 years behind it and about 300 people.",
      "Circuit board quotes that used to take four to six weeks now take days.",
      "They also see parts that are being discontinued before the price goes out, so when do you find that out today?"
    ],
    proof: {
      en: "Indak, a US manufacturer with about 300 people, now quotes circuit boards in days. It used to take four to six weeks. They also see part lifecycle risks before the price goes out.",
      de: "Indak, ein US-Fertiger mit rund 300 Mitarbeitenden, erstellt Angebote für Baugruppen jetzt in Tagen. Früher dauerte das vier bis sechs Wochen. Risiken im Lebenszyklus von Bauteilen werden sichtbar, bevor der Preis an den Kunden geht."
    },
    limit: {
      en: "Indak worked with Excel and email before, so the gain may be smaller if you already use a quoting tool.",
      de: "Indak hat vorher mit Excel und E-Mail gearbeitet. Wenn Sie bereits ein Kalkulationstool nutzen, kann der Effekt kleiner sein."
    },
    proves: ["Quotes in days, down from four to six weeks", "Part lifecycle risk visible when the part list is uploaded"],
    limits: ["How long the set-up took", "How the team learned it", "Any effect on orders won"],
    flags: []
  },
  {
    id: "leuze", name: "Leuze", type: "OEM", region: "DACH", people: "over 1,500 people",
    industries: ["sensors", "industrial"], roles: ["purchasing", "engineering"], tags: ["cost", "early"],
    url: "https://luminovo.com/customers/case-studies/leuze",
    call: [
      "Leuze makes industrial sensors in Baden-Württemberg, and exact costs were often not final until the design was finished.",
      "A cost calculation now takes less than a day, where it used to take several weeks.",
      "In one check of 44 parts worth €500,000 they found 10% savings potential, so could we run the same check on one of your part lists?"
    ],
    proof: {
      en: "Leuze, a sensor maker in Baden-Württemberg, often had exact costs only once the design was finished. A cost calculation now takes less than a day, down from several weeks. A check of 44 parts worth €500,000 showed 10% savings potential.",
      de: "Leuze, ein Sensorhersteller aus Baden-Württemberg, kannte die genauen Kosten oft erst, wenn die Entwicklung abgeschlossen war. Eine Kostenkalkulation dauert jetzt weniger als einen Tag statt mehrerer Wochen. Ein Vergleich von 44 Bauteilen mit einem Volumen von 500.000 € zeigte 10 % Einsparpotenzial."
    },
    limit: {
      en: "The 10% is savings potential from one check, not a promise for your parts.",
      de: "Die 10 % sind das Potenzial aus einem einzelnen Vergleich und keine Zusage für Ihre Bauteile."
    },
    proves: ["Cost calculation in less than a day, down from several weeks", "10% savings potential on 44 parts worth €500,000", "17% lower cost on one sensor project moved back from Asia"],
    limits: ["That the 10% was actually saved", "That 17% is typical: it came from moving one project", "Any payback period"],
    flags: ["Leuze also makes sensors and may compete with this prospect. Check with the account owner before naming them.", "Do not promise 17%. It came from moving one project back to Germany."]
  },
  {
    id: "alps", name: "Alps Alpine", type: "OEM", region: "Global", people: "over 25,900 people",
    industries: ["automotive", "industrial"], roles: ["purchasing", "engineering"], tags: ["cost", "early"],
    url: "https://luminovo.com/customers/case-studies/alps-alpine",
    call: [
      "Alps Alpine uses the software to work out what a product should cost before it bids for new business.",
      "On the projects checked so far, they found up to €1 million in savings on parts over a product's life.",
      "At what point in your projects do you first see the real part cost?"
    ],
    proof: {
      en: "Alps Alpine checks what a product should cost before it bids for new business. On the projects checked so far, they found up to €1 million in part savings over a product's life.",
      de: "Alps Alpine prüft vor der Abgabe eines Angebots, was ein Produkt kosten sollte. In den bisher geprüften Projekten fand das Unternehmen bis zu 1 Mio. € Einsparungen bei den Bauteilen über die Produktlebensdauer."
    },
    limit: {
      en: "Alps Alpine is a very large company, so the amounts will look different for you.",
      de: "Alps Alpine ist ein sehr großes Unternehmen, die Beträge werden bei Ihnen anders aussehen."
    },
    proves: ["Up to €1 million in lifetime part savings found on projects checked so far", "The check happens before the bid"],
    limits: ["That the savings were achieved", "How the lifetime figure was worked out", "Any payback period"],
    flags: ["Alps Alpine has over 25,900 people. A mid-sized buyer may not see themselves in it."]
  },
  {
    id: "grossenbacher", name: "Grossenbacher Systeme", type: "EMS", region: "DACH", people: "company size not stated in our notes",
    industries: ["medical"], roles: ["quality", "purchasing"], tags: ["audit", "compliance"],
    url: "https://luminovo.com/customers/case-studies/grossenbacher-systeme-ag",
    call: [
      "I don't have a published story of a medical device maker that passed its audit with our software and got its money back within a year.",
      "The closest I have is Grossenbacher, a Swiss contract manufacturer certified to ISO 13485, the medical quality standard.",
      "Their yearly supplier review took about a week and is now available on demand, so would that part of your audit work be worth a look?"
    ],
    proof: {
      en: "The closest story is Grossenbacher, a Swiss contract manufacturer that works for medical customers and is certified to ISO 13485. Their yearly supplier review took about a week and is now available on demand.",
      de: "Am nächsten kommt Grossenbacher, ein Schweizer Elektronikfertiger, der für Medizintechnik-Kunden arbeitet und nach ISO 13485 zertifiziert ist. Die jährliche Lieferantenbewertung dauerte rund eine Woche und ist jetzt jederzeit abrufbar."
    },
    limit: {
      en: "They build for device makers and are not one themselves. The story names no audit result and no payback.",
      de: "Grossenbacher fertigt für Gerätehersteller und ist selbst keiner. Ein Auditergebnis oder eine Amortisationszeit nennt der Bericht nicht."
    },
    proves: ["Yearly supplier review down from about a week to on demand", "The company is certified to ISO 13485"],
    limits: ["That any audit was passed because of the software", "Any savings or payback", "Anything about a medical device maker"],
    flags: ["Ask customer success for a medical device maker who will talk privately before the next call."]
  }
];
