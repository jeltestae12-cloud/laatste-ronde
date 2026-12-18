// Laatste Ronde – rondes, vragen en het drankspel.
// t: "mc" (meerkeuze, a = index van het goede antwoord) of "open" (a = lijst met goede antwoorden).
// img: Pexels-foto-id, audio: iTunes-fragment (id + previewlink).
// Pas hier vragen aan; de app leest alles uit deze lijst.

window.QUIZ = {
  name: "Laatste Ronde",
  seconds: 30,
  rounds: [
    {
      title: "Algemene kennis",
      sub: "Geen makkie",
      hero: 5531672,
      theme: { bg: "#232427", panel: "#2e3034", ink: "#efe9df", muted: "#a59d91", accent: "#c19a6b" },
      questions: [
        { t: "open", q: "Wat is de hoofdstad van Kazachstan?", a: ["astana", "nur-sultan", "nur sultan", "noer-soeltan"], show: "Astana (van 2019 tot 2022 heette de stad Nur-Sultan)" },
        { t: "mc", q: "Welk land heeft de meeste tijdzones, overzeese gebieden meegeteld?", o: ["Rusland", "Verenigde Staten", "Frankrijk", "Verenigd Koninkrijk"], a: 2, show: "Frankrijk (12 tijdzones)" },
        { t: "open", q: "Welk scheikundig element heeft het symbool W?", a: ["wolfraam", "wolfram", "tungsten"], show: "Wolfraam" },
        { t: "open", q: "Hoe heet het kleinste bot in het menselijk lichaam?", a: ["stijgbeugel", "stapes", "de stijgbeugel"], show: "De stijgbeugel (in het middenoor)" },
        { t: "mc", q: "Dit dier leeft in het wild alleen nog in kanalen bij welke stad?", img: 31446364, o: ["Lima", "Mexico-Stad", "Bogotá", "Quito"], a: 1, show: "Mexico-Stad (de axolotl, in Xochimilco)" },
        { t: "mc", q: "Welk land heeft de langste kustlijn ter wereld?", o: ["Rusland", "Australië", "Canada", "Indonesië"], a: 2 },
        { t: "open", q: "Hoeveel jaar duurde de Honderdjarige Oorlog?", a: ["116", "honderdzestien"], show: "116 jaar (1337 tot 1453)" },
        { t: "open", q: "Hoe heet deze vogel?", img: 5973613, a: ["lepelaar", "lepelaars", "spoonbill"], show: "Lepelaar" }
      ]
    },
    {
      title: "Muziek",
      sub: "Oren open",
      hero: 3916058,
      theme: { bg: "#241c25", panel: "#302531", ink: "#f1e8ea", muted: "#ab9ca8", accent: "#c8a24a" },
      questions: [
        { t: "open", q: "Wie zingt dit?", a: ["kate bush", "bush"], show: "Kate Bush – Running Up That Hill",
          audio: { id: 1675375090, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9d/b4/87/9db487bc-9aa6-390d-911d-7e234bc227f0/mzaf_571823162673168934.plus.aac.p.m4a" } },
        { t: "open", q: "Welke band hoor je hier?", a: ["talking heads"], show: "Talking Heads – Once in a Lifetime",
          audio: { id: 300948073, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9e/73/eb/9e73eb98-1b10-2ed1-d9e4-8f4b5018a6c8/mzaf_14843018100280298924.plus.aac.p.m4a" } },
        { t: "mc", q: "In welk jaar kwam dit nummer uit?", o: ["1975", "1977", "1979", "1981"], a: 1, show: "1977 (Fleetwood Mac – Dreams)",
          audio: { id: 594061856, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d4/37/e7/d437e72a-c41b-332c-f196-bee295a9d673/mzaf_11574904347171701919.plus.aac.p.m4a" } },
        { t: "mc", q: "Uit welk land komt deze band?", o: ["Noorwegen", "Zweden", "Denemarken", "IJsland"], a: 1, show: "Zweden (The Cardigans – Lovefool)",
          audio: { id: 1450141548, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9a/d1/36/9ad136e0-e328-2593-fc6c-8dbeb818f743/mzaf_2413478528681060781.plus.aac.p.m4a" } },
        { t: "open", q: "Wat is de titel van dit nummer?", a: ["sultans of swing", "sultan of swing"], show: "Sultans of Swing – Dire Straits",
          audio: { id: 1440801919, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b6/97/ac/b697ac92-6cf1-19a4-803c-efe05b04dcd9/mzaf_3948405866313408921.plus.aac.p.m4a" } },
        { t: "mc", q: "Op welk album stond dit nummer oorspronkelijk?", o: ["Wish You Were Here", "The Wall", "The Dark Side of the Moon", "Animals"], a: 2, show: "The Dark Side of the Moon (Pink Floyd – Money)",
          audio: { id: 1066498948, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/99/3e/e5/993ee5ea-6f6e-90c0-1206-1005ff67ed51/mzaf_5024889116279985513.plus.aac.p.m4a" } },
        { t: "open", q: "Wie zingt dit?", a: ["boudewijn de groot", "boudewijn"], show: "Boudewijn de Groot – Avond",
          audio: { id: 1444052008, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/78/28/8e/78288ea9-b7fb-1e2b-b9ea-a5c44cf558a6/mzaf_10609600025218390578.plus.aac.p.m4a" } },
        { t: "mc", q: "Dit is een cover. Wie maakte het origineel?", o: ["Depeche Mode", "Nine Inch Nails", "The Cure", "Pearl Jam"], a: 1, show: "Nine Inch Nails (Johnny Cash – Hurt)",
          audio: { id: 1440811252, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/05/60/f9/0560f982-4780-b042-d152-3d7d458ed070/mzaf_703203013366933038.plus.aac.p.m4a" } }
      ]
    },
    {
      title: "Wereld in beeld",
      sub: "Waar staan we?",
      hero: 2662116,
      theme: { bg: "#19212e", panel: "#232c3b", ink: "#eef0f2", muted: "#98a2b1", accent: "#d8c3a0" },
      questions: [
        { t: "mc", q: "In welk land ligt deze rotsstad?", img: 6664480, o: ["Egypte", "Jordanië", "Saudi-Arabië", "Syrië"], a: 1, show: "Jordanië (Petra)" },
        { t: "open", q: "In welk land staat deze tempel?", img: 5279020, a: ["cambodja", "cambodia", "kambodja"], show: "Cambodja (Angkor Wat)" },
        { t: "open", q: "In welke hoofdstad staat deze kerk?", img: 6675921, a: ["reykjavik"], show: "Reykjavik (Hallgrímskirkja)" },
        { t: "mc", q: "In welk land ligt dit dorp?", img: 14974640, o: ["Zwitserland", "Oostenrijk", "Duitsland", "Slovenië"], a: 1, show: "Oostenrijk (Hallstatt)" },
        { t: "mc", q: "In welk land ligt dit meer?", img: 29626814, o: ["Kroatië", "Oostenrijk", "Slovenië", "Slowakije"], a: 2, show: "Slovenië (meer van Bled)" },
        { t: "mc", q: "In welke stad staat deze moskee?", img: 13299493, o: ["Dubai", "Abu Dhabi", "Doha", "Muscat"], a: 1, show: "Abu Dhabi (Sjeik Zayed-moskee)" },
        { t: "open", q: "In welke stad staan deze torens?", img: 4239545, a: ["kuala lumpur", "kl"], show: "Kuala Lumpur (Petronas Towers)" },
        { t: "mc", q: "Hoe heet deze 'blauwe stad'?", img: 210478, o: ["Jodhpur", "Sidi Bou Said", "Chefchaouen", "Essaouira"], a: 2, show: "Chefchaouen (Marokko)" }
      ]
    },
    {
      title: "Film en tv",
      sub: "Doek op",
      hero: 7991321,
      theme: { bg: "#241718", panel: "#311f20", ink: "#f2e6e3", muted: "#ad9894", accent: "#d0644f" },
      questions: [
        { t: "mc", q: "Uit welke film komt deze muziek?", o: ["Interstellar", "Inception", "Dunkirk", "The Dark Knight"], a: 1, show: "Inception (Hans Zimmer – Time)",
          audio: { id: 380350246, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e0/1d/a4/e01da4a2-a75f-7ebf-9971-3d49e17efc57/mzaf_10500078769097048384.plus.aac.p.m4a" } },
        { t: "open", q: "Van welke tv-serie is dit de titelmuziek?", a: ["the sopranos", "sopranos"], show: "The Sopranos (Alabama 3 – Woke Up This Morning)",
          audio: { id: 283466475, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a7/43/45/a74345a1-491c-5d05-8f52-9b8fef781496/mzaf_11265081538084137760.plus.aac.p.m4a" } },
        { t: "open", q: "Welke componist schreef deze filmmuziek?", a: ["ennio morricone", "morricone"], show: "Ennio Morricone (The Good, the Bad and the Ugly)",
          audio: { id: 715628797, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b0/99/86/b09986f5-ef2c-801f-ec3a-f6f2e7189826/mzaf_9640375822381239964.plus.aac.p.m4a" } },
        { t: "mc", q: "In welke film zit de beruchte scène met dit nummer?", o: ["Pulp Fiction", "Reservoir Dogs", "Jackie Brown", "Kill Bill"], a: 1, show: "Reservoir Dogs (Stealers Wheel – Stuck in the Middle with You)",
          audio: { id: 1440847524, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/28/28/27/282827d0-72ac-6f9a-b010-25e93ee6001e/mzaf_1595593082487644279.plus.aac.p.m4a" } },
        { t: "open", q: "Welke film won als eerste niet-Engelstalige film de Oscar voor Beste Film?", a: ["parasite", "gisaengchung"], show: "Parasite (2020)" },
        { t: "open", q: "In welke stad speelt Breaking Bad zich af?", a: ["albuquerque"], show: "Albuquerque (New Mexico)" },
        { t: "mc", q: "Drie films wonnen 11 Oscars. Welke hoort daar NIET bij?", o: ["Ben-Hur", "Titanic", "Schindler's List", "The Return of the King"], a: 2, show: "Schindler's List (die won er 7)" },
        { t: "open", q: "Welke Nederlandse regisseur maakte RoboCop en Basic Instinct?", a: ["paul verhoeven", "verhoeven"], show: "Paul Verhoeven" }
      ]
    },
    {
      title: "Aan de bar",
      sub: "Proost",
      hero: 16064240,
      theme: { bg: "#261f17", panel: "#33291e", ink: "#f3ebdf", muted: "#ad9f8b", accent: "#d99a3e" },
      questions: [
        { t: "open", q: "Welke bessen geven gin en jenever hun smaak?", a: ["jeneverbes", "jeneverbessen", "juniper", "juniperbessen"], show: "Jeneverbessen" },
        { t: "mc", q: "In welk land drinken ze per inwoner het meeste bier?", o: ["Duitsland", "België", "Ierland", "Tsjechië"], a: 3 },
        { t: "mc", q: "Welke cocktail is dit?", img: 31495463, o: ["Negroni", "Americano", "Aperol Spritz", "Campari Spritz"], a: 2 },
        { t: "open", q: "Naar welke plant is absint genoemd?", a: ["alsem", "absintalsem", "wormwood", "artemisia"], show: "Alsem (Artemisia absinthium)" },
        { t: "mc", q: "Wat zit er NIET in een Long Island Iced Tea?", o: ["Wodka", "Tequila", "Whisky", "Gin"], a: 2 },
        { t: "mc", q: "Hoeveel milliliter zit er in een Engelse pint?", o: ["473", "500", "568", "600"], a: 2, show: "568 ml" },
        { t: "mc", q: "Met welke plant is hop het nauwst familie?", img: 17739194, o: ["Hennep", "Druif", "Klimop", "Gerst"], a: 0, show: "Hennep (allebei hennepfamilie)" },
        { t: "mc", q: "Uit welke Mexicaanse deelstaat komt de meeste echte tequila?", img: 11390607, o: ["Oaxaca", "Jalisco", "Sonora", "Yucatán"], a: 1, show: "Jalisco (Oaxaca is van de mezcal)" }
      ]
    }
  ]
};

// Drankspel. Elk shotje heeft een alcoholvrije tegenhanger voor teams die geen alcohol drinken.
// give: true = het team mag het shotje aan een ander team geven.
window.DRANK = {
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
