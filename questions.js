// Laatste Ronde – rondes, vragen en het drankspel.
// t: "mc" (meerkeuze, a = index van het goede antwoord), "open" (a = lijst met goede antwoorden)
// of "est" (schattingsvraag: a = het getal, unit = eenheid; wie het dichtst bij zit wint).
// De schattingsvraag staat vooraan: hij opent de ronde, daarna volgen de 8 gewone vragen.
// img: Pexels-foto-id, audio: iTunes-fragment (id + previewlink).
// Pas hier vragen aan; de app leest alles uit deze lijst.

window.QUIZ_VERSION = "18 dec, schattingsvraag vooraan";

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
        { t: "est", q: "Hoeveel botten heeft een volwassen mens?", a: 206, unit: "botten" },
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
        { t: "est", q: "In welk jaar kwam dit nummer uit?", a: 1975, unit: "", show: "1975 (Queen – Bohemian Rhapsody)",
          audio: { id: 6781027645, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/44/10/de/4410de9b-4b10-c763-baf8-c4911c032248/mzaf_3700911105004619705.plus.aac.p.m4a" } },
        { t: "mc", q: "Door welke serie werd dit nummer in 2022 opnieuw een wereldhit?", o: ["Wednesday", "Stranger Things", "Euphoria", "The Last of Us"], a: 1, show: "Stranger Things (Kate Bush – Running Up That Hill)",
          audio: { id: 1675375090, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/9d/b4/87/9db487bc-9aa6-390d-911d-7e234bc227f0/mzaf_571823162673168934.plus.aac.p.m4a" } },
        { t: "open", q: "Welke band hoor je hier?", a: ["the killers", "killers"], show: "The Killers – Mr. Brightside",
          audio: { id: 1526194192, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5b/17/4e/5b174e80-1047-7214-1077-d822ba1f9520/mzaf_5975692497663881329.plus.aac.p.m4a" } },
        { t: "mc", q: "Uit welk land kwam deze dj?", o: ["Noorwegen", "Nederland", "Zweden", "Denemarken"], a: 2, show: "Zweden (Avicii – Wake Me Up)",
          audio: { id: 1440872929, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/68/1e/60/681e601f-e1f2-4ebb-37de-adf00bdf57b6/mzaf_8266263075137964740.plus.aac.p.m4a" } },
        { t: "open", q: "Welke band hoor je hier?", a: ["arctic monkeys", "the arctic monkeys"], show: "Arctic Monkeys – Do I Wanna Know?",
          audio: { id: 663097965, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/71/cb/ba/71cbbaa1-016b-0e73-dfc2-9f4ede9ddfc0/mzaf_16266777024198047150.plus.aac.p.m4a" } },
        { t: "mc", q: "In welk jaar zou Joost hiermee naar het Songfestival gaan?", o: ["2022", "2023", "2024", "2025"], a: 2, show: "2024 (Joost – Europapa)",
          audio: { id: 1732041802, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4a/76/8f/4a768fb6-1ccc-539c-cb75-1d0e84345e0a/mzaf_10046446371916706924.plus.aac.p.m4a" } },
        { t: "open", q: "Wat is de titel van dit nummer?", a: ["hey ya", "hey ya!", "heya"], show: "Hey Ya! – OutKast",
          audio: { id: 1774799818, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7b/90/59/7b9059ba-a8f2-2540-5bbb-d63a178bd8ce/mzaf_1797078659976130902.plus.aac.p.m4a" } },
        { t: "mc", q: "Welke band hoor je hier?", o: ["Eagles", "Fleetwood Mac", "ABBA", "The Beach Boys"], a: 1, show: "Fleetwood Mac – Dreams",
          audio: { id: 594061856, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d4/37/e7/d437e72a-c41b-332c-f196-bee295a9d673/mzaf_11574904347171701919.plus.aac.p.m4a" } },
        { t: "open", q: "Wie zingt dit?", a: ["billie eilish", "billie"], show: "Billie Eilish – bad guy",
          audio: { id: 1450695739, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c3/87/1f/c3871f7e-3260-d615-1c66-5fdca2c3a48f/mzaf_10721331211699880949.plus.aac.p.m4a" } }
      ]
    },
    {
      title: "Wereld in beeld",
      sub: "Waar staan we?",
      hero: 2662116,
      theme: { bg: "#19212e", panel: "#232c3b", ink: "#eef0f2", muted: "#98a2b1", accent: "#d8c3a0" },
      questions: [
        { t: "est", q: "Hoe hoog is de Eiffeltoren?", img: 1461974, a: 330, unit: "meter", show: "330 meter (met antennes)" },
        { t: "mc", q: "In welk land ligt deze rotsstad?", img: 6664480, o: ["Egypte", "Jordanië", "Marokko", "Turkije"], a: 1, show: "Jordanië (Petra)" },
        { t: "mc", q: "In welk land staat deze tempel?", img: 5279020, o: ["Thailand", "Vietnam", "Cambodja", "Indonesië"], a: 2, show: "Cambodja (Angkor Wat)" },
        { t: "mc", q: "In welke hoofdstad staat deze kerk?", img: 6675921, o: ["Oslo", "Reykjavik", "Helsinki", "Kopenhagen"], a: 1, show: "Reykjavik (Hallgrímskirkja)" },
        { t: "mc", q: "In welk land ligt dit dorp?", img: 14974640, o: ["Zwitserland", "Oostenrijk", "Italië", "Noorwegen"], a: 1, show: "Oostenrijk (Hallstatt)" },
        { t: "open", q: "In welke stad staan deze torens?", img: 4239545, a: ["kuala lumpur", "kl"], show: "Kuala Lumpur (Petronas Towers)" },
        { t: "mc", q: "In welk land ligt deze blauwe stad?", img: 210478, o: ["Griekenland", "Marokko", "Tunesië", "Spanje"], a: 1, show: "Marokko (Chefchaouen)" },
        { t: "mc", q: "In welke stad staat deze moskee?", img: 13299493, o: ["Dubai", "Abu Dhabi", "Doha", "Istanbul"], a: 1, show: "Abu Dhabi (Sjeik Zayed-moskee)" },
        { t: "mc", q: "In welk land ligt dit meer?", img: 29626814, o: ["Oostenrijk", "Zwitserland", "Slovenië", "Kroatië"], a: 2, show: "Slovenië (meer van Bled)" }
      ]
    },
    {
      title: "Film en tv",
      sub: "Doek op",
      hero: 7991321,
      theme: { bg: "#241718", panel: "#311f20", ink: "#f2e6e3", muted: "#ad9894", accent: "#d0644f" },
      questions: [
        { t: "est", q: "In welk jaar kwam de eerste Shrek-film uit?", a: 2001, unit: "" },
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
        { t: "est", q: "Hoeveel milliliter zit er in een Engelse pint?", a: 568, unit: "ml" },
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
