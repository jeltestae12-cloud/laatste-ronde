// Laatste Ronde – rondes, vragen en het drankspel.
// t: "mc" (meerkeuze, a = index van het goede antwoord), "open" (a = lijst met goede antwoorden)
// of "est" (schattingsvraag: a = het getal, unit = eenheid; wie het dichtst bij zit wint).
// De schattingsvraag staat vooraan: hij opent de ronde, daarna volgen de 8 gewone vragen.
// img: Pexels-foto-id, audio: iTunes-fragment (id + previewlink).
// Pas hier vragen aan; de app leest alles uit deze lijst.

window.QUIZ_VERSION = "18 dec, rondeshotje + shot- en biervragen";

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
        { t: "open", q: "Wie zingt dit?", a: ["kate bush", "bush"], show: "Kate Bush – Running Up That Hill",
          audio: { id: 1675375090, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9d/b4/87/9db487bc-9aa6-390d-911d-7e234bc227f0/mzaf_571823162673168934.plus.aac.p.m4a" } },
        { t: "mc", q: "Op welk album van deze band staat dit nummer?", o: ["Hot Fuss", "Sam's Town", "Day & Age", "Battle Born"], a: 0, show: "Hot Fuss (The Killers – Mr. Brightside)",
          audio: { id: 1526194192, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5b/17/4e/5b174e80-1047-7214-1077-d822ba1f9520/mzaf_5975692497663881329.plus.aac.p.m4a" } },
        { t: "mc", q: "Wie zingt er in dit nummer?", o: ["John Legend", "Aloe Blacc", "Pharrell Williams", "Sam Smith"], a: 1, show: "Aloe Blacc (Avicii – Wake Me Up)",
          audio: { id: 1440872929, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/68/1e/60/681e601f-e1f2-4ebb-37de-adf00bdf57b6/mzaf_8266263075137964740.plus.aac.p.m4a" } },
        { t: "mc", q: "Uit welke Engelse stad komt deze band?", o: ["Manchester", "Liverpool", "Sheffield", "Leeds"], a: 2, show: "Sheffield (Arctic Monkeys – Do I Wanna Know?)",
          audio: { id: 663097965, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/71/cb/ba/71cbbaa1-016b-0e73-dfc2-9f4ede9ddfc0/mzaf_16266777024198047150.plus.aac.p.m4a" } },
        { t: "mc", q: "Wat gebeurde er met dit nummer op het Songfestival?", o: ["Het won", "Het werd laatste", "Het werd gediskwalificeerd", "Het werd tweede"], a: 2, show: "Joost werd vóór de finale gediskwalificeerd (Europapa, 2024)",
          audio: { id: 1732041802, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4a/76/8f/4a768fb6-1ccc-539c-cb75-1d0e84345e0a/mzaf_10046446371916706924.plus.aac.p.m4a" } },
        { t: "mc", q: "Uit welke stad komt dit hiphopduo?", o: ["Houston", "Atlanta", "Memphis", "New Orleans"], a: 1, show: "Atlanta (OutKast – Hey Ya!)",
          audio: { id: 1774799818, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7b/90/59/7b9059ba-a8f2-2540-5bbb-d63a178bd8ce/mzaf_1797078659976130902.plus.aac.p.m4a" } },
        { t: "mc", q: "In welk jaar kwam dit nummer uit?", o: ["1975", "1977", "1979", "1981"], a: 1, show: "1977 (Fleetwood Mac – Dreams)",
          audio: { id: 594061856, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d4/37/e7/d437e72a-c41b-332c-f196-bee295a9d673/mzaf_11574904347171701919.plus.aac.p.m4a" } },
        { t: "mc", q: "Wie produceerde dit nummer?", o: ["Max Martin", "Jack Antonoff", "Finneas", "Mark Ronson"], a: 2, show: "Finneas, haar broer (Billie Eilish – bad guy)",
          audio: { id: 1450695739, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c3/87/1f/c3871f7e-3260-d615-1c66-5fdca2c3a48f/mzaf_10721331211699880949.plus.aac.p.m4a" } }
      ]
    },
    {
      title: "Wereld in beeld",
      sub: "Waar staan we?",
      hero: 2662116,
      theme: { bg: "#19212e", panel: "#232c3b", ink: "#eef0f2", muted: "#98a2b1", accent: "#d8c3a0" },
      questions: [
        { t: "est", q: "Hoeveel ton ijzer zit er in de Eiffeltoren?", img: 1461974, a: 7300, unit: "ton", show: "7.300 ton" },
        { t: "open", q: "In welke stad staat dit?", img: 2064827, a: ["rome", "roma"], show: "Rome (Colosseum)" },
        { t: "open", q: "In welke stad staat deze kerk?", img: 14365080, a: ["barcelona"], show: "Barcelona (Sagrada Família)" },
        { t: "open", q: "In welke stad staat deze brug?", img: 3566419, a: ["londen", "london"], show: "Londen (Tower Bridge)" },
        { t: "open", q: "Welke stad is dit?", img: 797724, a: ["venetie", "venice", "venezia", "venetië"], show: "Venetië" },
        { t: "open", q: "In welke stad staat dit beeld?", img: 356844, a: ["new york", "new york city", "nyc", "ny"], show: "New York (Vrijheidsbeeld)" },
        { t: "open", q: "Welke stad is dit?", img: 995765, a: ["sydney"], show: "Sydney (Opera House)" },
        { t: "open", q: "In welke stad staat dit bouwwerk?", img: 13650146, a: ["brussel", "brussels", "bruxelles"], show: "Brussel (Atomium)" },
        { t: "mc", q: "In welke stad staan deze torens?", img: 4239545, o: ["Singapore", "Kuala Lumpur", "Bangkok", "Jakarta"], a: 1, show: "Kuala Lumpur (Petronas Towers)" }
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
