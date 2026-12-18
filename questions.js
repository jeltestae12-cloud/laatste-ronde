// Laatste Ronde – rondes, vragen en het drankspel.
// t: "mc" (meerkeuze, a = index van het goede antwoord), "open" (a = lijst met goede antwoorden)
// of "est" (schattingsvraag: a = het getal, unit = eenheid; wie het dichtst bij zit wint).
// De schattingsvraag staat vooraan: hij opent de ronde, daarna volgen de 8 gewone vragen.
// img: Pexels-foto-id, audio: iTunes-fragment (id + previewlink; rate: 0.72 speelt vertraagd af, 1.45 versneld).
// Pas hier vragen aan; de app leest alles uit deze lijst.

window.QUIZ_VERSION = "18 dec, muziek met klassiekers";

window.QUIZ = {
  name: "Laatste Ronde",
  seconds: 30,
  rounds: [
    {
      title: "Algemene kennis",
      sub: "Even opwarmen",
      hero: 5531672,
      theme: { bg: "#232427", panel: "#2e3034", ink: "#efe9df", muted: "#a59d91", accent: "#c19a6b" },
      questions: [
        { t: "est", q: "Hoe lang is de evenaar?", a: 40075, unit: "km", show: "40.075 km" },
        { t: "open", q: "Wat is de hoofdstad van Canada?", a: ["ottawa"], show: "Ottawa" },
        { t: "mc", q: "Welk land heeft de meeste tijdzones, overzeese gebieden meegeteld?", o: ["Rusland", "Verenigde Staten", "Frankrijk", "China"], a: 2, show: "Frankrijk (12 tijdzones)" },
        { t: "open", q: "Welk scheikundig element heeft het symbool Au?", a: ["goud", "gold", "aurum"], show: "Goud" },
        { t: "open", q: "Hoe heet dit dier?", img: 31446364, a: ["axolotl", "axolotel", "axolottl"], show: "Axolotl" },
        { t: "mc", q: "Welk land heeft de langste kustlijn ter wereld?", o: ["Rusland", "Australië", "Canada", "Indonesië"], a: 2 },
        { t: "mc", q: "Hoeveel jaar duurde de Honderdjarige Oorlog?", o: ["99", "100", "116", "130"], a: 2, show: "116 jaar (1337 tot 1453)" },
        { t: "mc", q: "Welke planeet heeft de meeste manen?", o: ["Jupiter", "Saturnus", "Uranus", "Neptunus"], a: 1 },
        { t: "mc", q: "Welk land heeft sinds 2023 de meeste inwoners?", o: ["China", "India", "Verenigde Staten", "Indonesië"], a: 1 }
      ]
    },
    {
      title: "Muziek",
      sub: "Oren open",
      hero: 3916058,
      theme: { bg: "#241c25", panel: "#302531", ink: "#f1e8ea", muted: "#ab9ca8", accent: "#c8a24a" },
      questions: [
        { t: "est", q: "Queen speelde dit nummer in 1985 op Live Aid in het Wembley-stadion. Hoeveel mensen stonden daar?", a: 72000, unit: "mensen", show: "Ongeveer 72.000 mensen (Queen – Bohemian Rhapsody)",
          audio: { id: 6781027645, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/44/10/de/4410de9b-4b10-c763-baf8-c4911c032248/mzaf_3700911105004619705.plus.aac.p.m4a" } },
        { t: "open", q: "Wat is de titel van dit nummer?", a: ["don't stop believin", "don't stop believin'", "dont stop believin", "don't stop believing", "dont stop believing"], show: "Don't Stop Believin' – Journey (1981)",
          audio: { id: 1640102584, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/24/d5/86/24d5863d-fa9f-ec0c-2f13-d2544a099e0f/mzaf_2942712645288810316.plus.aac.p.m4a" } },
        { t: "mc", q: "Valerie is een cover. Van welke band is het origineel?", o: ["The Kooks", "The Zutons", "The Coral", "Razorlight"], a: 1, show: "The Zutons (Mark Ronson & Amy Winehouse – Valerie)",
          audio: { id: 259107548, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d3/20/da/d320dacd-80b6-4cac-debc-27fe38d0e459/mzaf_15935523575833611990.plus.aac.p.m4a" } },
        { t: "open", q: "Welk duo hoor je hier?", a: ["eurythmics", "the eurythmics", "eurithmics"], show: "Eurythmics – Sweet Dreams (Are Made of This) (1983)",
          audio: { id: 255966421, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/86/e3/8a/86e38af3-8863-973c-1c55-9f8187125741/mzaf_11175782400808341439.plus.aac.p.m4a" } },
        { t: "mc", q: "Op welk album staat dit nummer?", o: ["Definitely Maybe", "(What's the Story) Morning Glory?", "Be Here Now", "Parklife"], a: 1, show: "(What's the Story) Morning Glory? (Oasis – Wonderwall)",
          audio: { id: 1525933490, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/86/3c/97/863c9741-2dbd-7ca2-3c88-67e87d504343/mzaf_13259566290948941960.plus.aac.p.m4a" } },
        { t: "mc", q: "In welk jaar kwam dit nummer uit?", o: ["2001", "2003", "2005", "2007"], a: 1, show: "2003 (The White Stripes – Seven Nation Army)",
          audio: { id: 1533513537, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/fe/2d/58/fe2d587f-6344-3fb3-43f7-d318a6253dcc/mzaf_16825320951570507954.plus.aac.p.m4a" } },
        { t: "mc", q: "Uit welk land komt de band die dit nummer maakte?", o: ["Zweden", "Noorwegen", "Denemarken", "Finland"], a: 1, show: "Noorwegen (a-ha – Take On Me, 1985)",
          audio: { id: 1035047668, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c4/ed/28/c4ed2806-14ff-8a6c-b22f-fde872f8a5d8/mzaf_7191743939498691729.plus.aac.p.m4a" } },
        { t: "open", q: "Welke band hoor je hier?", a: ["mgmt", "m g m t"], show: "MGMT – Kids",
          audio: { id: 264720124, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f4/d9/e7/f4d9e734-de12-668f-2599-e6cc3c7b1576/mzaf_6940733390828007456.plus.aac.p.m4a" } },
        { t: "mc", q: "Dit is een cover. Wie maakte het origineel?", o: ["Depeche Mode", "Nine Inch Nails", "The Cure", "Pearl Jam"], a: 1, show: "Nine Inch Nails (Johnny Cash – Hurt)",
          audio: { id: 1440811252, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/05/60/f9/0560f982-4780-b042-d152-3d7d458ed070/mzaf_703203013366933038.plus.aac.p.m4a" } }
      ]
    },
    {
      title: "Topografie",
      sub: "Waar ligt dat ook alweer?",
      hero: 14974640,
      theme: { bg: "#19212e", panel: "#232c3b", ink: "#eef0f2", muted: "#98a2b1", accent: "#d8c3a0" },
      questions: [
        { t: "est", q: "Hoe hoog is de Mount Everest?", a: 8849, unit: "meter", show: "8.849 meter" },
        { t: "mc", q: "Wat is de hoofdstad van Australië?", o: ["Sydney", "Melbourne", "Canberra", "Perth"], a: 2 },
        { t: "mc", q: "Door welke hoofdstad stroomt de Donau NIET?", o: ["Wenen", "Boedapest", "Bratislava", "Praag"], a: 3, show: "Praag (daar stroomt de Moldau)" },
        { t: "mc", q: "Wat is het grootste land van Afrika?", o: ["Congo", "Algerije", "Soedan", "Libië"], a: 1 },
        { t: "mc", q: "Welke zee ligt tussen Italië en de Balkan?", o: ["Egeïsche Zee", "Tyrreense Zee", "Adriatische Zee", "Ionische Zee"], a: 2 },
        { t: "mc", q: "Aan hoeveel landen grenst Duitsland?", o: ["7", "8", "9", "10"], a: 2, show: "9" },
        { t: "mc", q: "Wat is de hoofdstad van Nieuw-Zeeland?", o: ["Auckland", "Wellington", "Christchurch", "Queenstown"], a: 1 },
        { t: "mc", q: "In welk land ligt dit meer?", img: 2662116, o: ["Zwitserland", "Noorwegen", "Canada", "Nieuw-Zeeland"], a: 2, show: "Canada (Moraine Lake)" },
        { t: "mc", q: "Wat is de langste rivier van Europa?", o: ["Donau", "Rijn", "Wolga", "Dnjepr"], a: 2 }
      ]
    },
    {
      title: "Film en tv",
      sub: "Doek op",
      hero: 7991321,
      theme: { bg: "#241718", panel: "#311f20", ink: "#f2e6e3", muted: "#ad9894", accent: "#d0644f" },
      questions: [
        { t: "est", q: "Hoeveel dollar bracht Avatar (2009) wereldwijd op in de bioscoop?", a: 2923706026, unit: "dollar", show: "2,92 miljard dollar" },
        { t: "open", q: "Van welke serie is dit de titelmuziek?", a: ["game of thrones", "got"], show: "Game of Thrones",
          audio: { id: 1440799057, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/61/28/ad/6128ade4-d49a-3811-df92-b231bb3b3803/mzaf_1140403213038657471.plus.aac.p.m4a" } },
        { t: "mc", q: "Uit welke film komt deze muziek?", o: ["Interstellar", "Inception", "Dunkirk", "Oppenheimer"], a: 1, show: "Inception (Hans Zimmer – Time)",
          audio: { id: 380350246, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e0/1d/a4/e01da4a2-a75f-7ebf-9971-3d49e17efc57/mzaf_10500078769097048384.plus.aac.p.m4a" } },
        { t: "open", q: "Uit welke filmreeks komt deze muziek?", a: ["pirates of the caribbean", "pirates", "pirates of the carribean"], show: "Pirates of the Caribbean",
          audio: { id: 724369568, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/76/0f/14/760f14dd-bc4f-3ce9-05ca-75ce8b2982fb/mzaf_3389900659346103080.plus.aac.p.m4a" } },
        { t: "mc", q: "Voor welke filmreeks werd dit nummer gemaakt?", o: ["Rocky", "Top Gun", "Karate Kid", "Creed"], a: 0, show: "Rocky (Survivor – Eye of the Tiger)",
          audio: { id: 456794433, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3f/b7/37/3fb73787-d06d-a61d-f96e-1a398a3a8bd2/mzaf_743232801700414031.plus.aac.p.m4a" } },
        { t: "mc", q: "In welke stad speelt Breaking Bad zich af?", o: ["Phoenix", "Las Vegas", "Albuquerque", "El Paso"], a: 2 },
        { t: "mc", q: "Welke film won als eerste niet-Engelstalige film de Oscar voor Beste Film?", o: ["Roma", "Parasite", "Amélie", "La vita è bella"], a: 1, show: "Parasite (2020)" },
        { t: "mc", q: "Welke Nederlandse regisseur maakte RoboCop?", o: ["Paul Verhoeven", "Dick Maas", "Alex van Warmerdam", "Martin Koolhoven"], a: 0 },
        { t: "mc", q: "Hoe heet het koffietentje in Friends?", o: ["Central Park Café", "Central Perk", "The Grind", "Monica's"], a: 1 }
      ]
    },
    {
      title: "Aan de bar",
      sub: "Proost",
      hero: 16064240,
      theme: { bg: "#261f17", panel: "#33291e", ink: "#f3ebdf", muted: "#ad9f8b", accent: "#d99a3e" },
      questions: [
        { t: "est", q: "Hoeveel liter bier ging er op het Oktoberfest van 2026 doorheen?", a: 6700000, unit: "liter", show: "Ongeveer 6,7 miljoen liter" },
        { t: "mc", q: "Welke bessen geven gin en jenever hun smaak?", o: ["Vlierbessen", "Jeneverbessen", "Bramen", "Kruisbessen"], a: 1 },
        { t: "mc", q: "In welk land drinken ze per inwoner het meeste bier?", o: ["Duitsland", "België", "Ierland", "Tsjechië"], a: 3 },
        { t: "mc", q: "Welke cocktail is dit?", img: 31495463, o: ["Negroni", "Tequila Sunrise", "Aperol Spritz", "Mojito"], a: 2 },
        { t: "open", q: "Van welke plant wordt tequila gemaakt?", img: 11390607, a: ["agave", "blauwe agave", "agaves"], show: "Agave (blauwe agave)" },
        { t: "mc", q: "Wat zit er NIET in een Long Island Iced Tea?", o: ["Wodka", "Tequila", "Whisky", "Gin"], a: 2 },
        { t: "mc", q: "Met welke plant is hop familie?", img: 17739194, o: ["Hennep", "Druif", "Klimop", "Gerst"], a: 0, show: "Hennep (allebei hennepfamilie)" },
        { t: "mc", q: "Waar staat IPA voor?", o: ["Imperial Pale Ale", "India Pale Ale", "Irish Pale Ale", "International Pale Ale"], a: 1 },
        { t: "mc", q: "Uit welk land komt Jägermeister?", o: ["Oostenrijk", "Zwitserland", "Duitsland", "Denemarken"], a: 2 }
      ]
    }
  ]
};

// Drankspel. Elk shotje heeft een alcoholvrije tegenhanger voor teams die geen alcohol drinken.
// give: true = het team mag het shotje aan een ander team geven.
window.DRANK = {
  beer: { a: "glaasje bier", f: "glaasje 0.0-bier" },
  shots: [
    { a: "Tequila", f: "Citroensap" },
    { a: "Jägermeister", f: "Koude espresso" },
    { a: "Sambuca", f: "Augurkennat" },
    { a: "Wodka", f: "Ranja puur" },
    { a: "Jonge jenever", f: "Tabasco-tomatensap" },
    { a: "Licor 43", f: "Gemberwater" },
    { a: "Flügel", f: "Energydrink" },
    { a: "Uitdelen", f: "Uitdelen", give: true }
  ],
  who: [
    "wie het laatst jarig was",
    "de jongste van het team",
    "de oudste van het team",
    "wie de telefoon vasthoudt",
    "het hele team",
    "wie het dichtst bij de tv zit",
    "de langste van het team",
    "wie het laatst naar de wc is geweest",
    "wie de antwoorden intypt",
    "wie het hardst lacht"
  ]
};
