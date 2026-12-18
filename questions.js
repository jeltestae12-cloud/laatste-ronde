// Laatste Ronde – rondes en vragen.
// t: "mc" (meerkeuze, a = index van het goede antwoord) of "open" (a = lijst met goede antwoorden).
// img: Pexels-foto-id, audio: iTunes-fragment (id + previewlink).
// Pas hier vragen aan; de app leest alles uit deze lijst.

window.QUIZ = {
  name: "Laatste Ronde",
  seconds: 30,
  rounds: [
    {
      title: "Algemene kennis",
      sub: "Van alles wat",
      hero: 5531672,
      theme: { bg: "#232427", panel: "#2e3034", ink: "#efe9df", muted: "#a59d91", accent: "#c19a6b" },
      questions: [
        { t: "mc", q: "Wat is de hoofdstad van Australië?", o: ["Sydney", "Melbourne", "Canberra", "Perth"], a: 2 },
        { t: "open", q: "Hoeveel poten heeft een spin?", a: ["8", "acht"], show: "8" },
        { t: "mc", q: "Welk element heeft het symbool Fe?", o: ["Fluor", "IJzer", "Lood", "Fosfor"], a: 1 },
        { t: "open", q: "Wie schilderde De Nachtwacht?", a: ["rembrandt", "rembrandt van rijn"], show: "Rembrandt van Rijn" },
        { t: "mc", q: "Hoeveel spelers per team staan er bij voetbal op het veld?", o: ["9", "10", "11", "12"], a: 2 },
        { t: "open", q: "Wat is de grootste planeet van ons zonnestelsel?", a: ["jupiter"], show: "Jupiter" },
        { t: "mc", q: "In welk jaar viel de Berlijnse Muur?", o: ["1987", "1989", "1991", "1993"], a: 1 },
        { t: "open", q: "Welke taal spreken de meeste mensen in Brazilië?", a: ["portugees", "portuguese", "braziliaans portugees"], show: "Portugees" }
      ]
    },
    {
      title: "Muziek",
      sub: "Luister goed",
      hero: 3916058,
      theme: { bg: "#241c25", panel: "#302531", ink: "#f1e8ea", muted: "#ab9ca8", accent: "#c8a24a" },
      questions: [
        { t: "open", q: "Welke band hoor je hier?", a: ["queen"], show: "Queen – Bohemian Rhapsody",
          audio: { id: 6781080302, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/22/62/99/22629918-bc73-ac75-4751-7bc3bb2bf322/mzaf_3646528785331925443.plus.aac.p.m4a" } },
        { t: "mc", q: "Uit welk land komt deze groep?", o: ["Noorwegen", "Zweden", "Denemarken", "Finland"], a: 1, show: "Zweden (ABBA – Dancing Queen)",
          audio: { id: 1440816837, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/9a/c1/a4/9ac1a457-6b2d-91f2-a74a-5e2ee7241d69/mzaf_15132640738584640960.plus.aac.p.m4a" } },
        { t: "open", q: "Wat is de titel van dit nummer?", a: ["billie jean"], show: "Billie Jean – Michael Jackson",
          audio: { id: 273048789, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d0/fd/fa/d0fdfaca-785d-b877-f81f-7342dea82de0/mzaf_10830654895497666068.plus.aac.p.m4a" } },
        { t: "mc", q: "Van welk album komt dit nummer?", o: ["Ten", "In Utero", "Nevermind", "Bleach"], a: 2, show: "Nevermind (Nirvana – Smells Like Teen Spirit)",
          audio: { id: 1440783625, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/65/49/4e/65494e02-b6d3-26d8-6b0c-9bd98dcf4d5d/mzaf_7665413316386155700.plus.aac.p.m4a" } },
        { t: "open", q: "Wie zingt dit?", a: ["adele", "adele adkins"], show: "Adele – Rolling in the Deep",
          audio: { id: 403037877, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/84/ab/e5/84abe549-c9d6-3de2-cdd0-90e9256a637e/mzaf_7958095177960014950.plus.aac.p.m4a" } },
        { t: "mc", q: "Uit welke stad komt deze band?", o: ["Rotterdam", "Amsterdam", "Den Haag", "Utrecht"], a: 2, show: "Den Haag (Golden Earring – Radar Love)",
          audio: { id: 1600691241, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/46/52/64/465264fe-8153-ab4c-c875-2eb087092d1c/mzaf_9996538824650952262.plus.aac.p.m4a" } },
        { t: "open", q: "Welk Frans duo maakte dit nummer?", a: ["daft punk"], show: "Daft Punk – Get Lucky",
          audio: { id: 636968288, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/33/9c/29/339c2970-e296-b109-c11a-878534d40067/mzaf_12572643936196072909.plus.aac.p.m4a" } },
        { t: "mc", q: "In welk jaar kwam dit nummer uit?", o: ["2017", "2018", "2019", "2020"], a: 2, show: "2019 (Billie Eilish – bad guy)",
          audio: { id: 1450695739, url: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/c3/87/1f/c3871f7e-3260-d615-1c66-5fdca2c3a48f/mzaf_10721331211699880949.plus.aac.p.m4a" } }
      ]
    },
    {
      title: "Steden",
      sub: "Waar zijn we?",
      hero: 5847761,
      theme: { bg: "#19212e", panel: "#232c3b", ink: "#eef0f2", muted: "#98a2b1", accent: "#d8c3a0" },
      questions: [
        { t: "open", q: "Welke stad is dit?", img: 1461974, a: ["parijs", "paris"], show: "Parijs" },
        { t: "mc", q: "In welk land staat dit gebouw?", img: 2064827, o: ["Griekenland", "Italië", "Spanje", "Turkije"], a: 1, show: "Italië (Colosseum, Rome)" },
        { t: "open", q: "In welke stad staat deze kerk?", img: 14365080, a: ["barcelona"], show: "Barcelona (Sagrada Família)" },
        { t: "mc", q: "Welke stad ligt aan de voet van dit beeld?", img: 2818895, o: ["São Paulo", "Buenos Aires", "Rio de Janeiro", "Lima"], a: 2 },
        { t: "open", q: "Hoe heet deze brug?", img: 3566419, a: ["tower bridge"], show: "Tower Bridge (niet London Bridge!)" },
        { t: "mc", q: "Welke stad is dit?", img: 797724, o: ["Florence", "Venetië", "Amsterdam", "Brugge"], a: 1 },
        { t: "mc", q: "Welk land gaf dit beeld cadeau aan de Verenigde Staten?", img: 356844, o: ["Engeland", "Spanje", "Nederland", "Frankrijk"], a: 3 },
        { t: "open", q: "Welke stad is dit?", img: 995765, a: ["sydney"], show: "Sydney" }
      ]
    },
    {
      title: "Natuur en dieren",
      sub: "Buiten spelen",
      hero: 733534,
      theme: { bg: "#22261d", panel: "#2c3125", ink: "#eeeadb", muted: "#a3a089", accent: "#b5a874" },
      questions: [
        { t: "mc", q: "Welk dier is dit?", img: 7204747, o: ["Wasbeer", "Rode panda", "Vos", "Stinkdier"], a: 1 },
        { t: "open", q: "Wat is het snelste landdier?", a: ["jachtluipaard", "cheeta", "cheetah", "jachtluipaard cheeta"], show: "Jachtluipaard (cheeta)" },
        { t: "mc", q: "Hoeveel harten heeft een octopus?", o: ["1", "2", "3", "4"], a: 2 },
        { t: "open", q: "Welke vogel is dit?", img: 326900, a: ["ijsvogel", "ijsvogeltje", "kingfisher"], show: "IJsvogel" },
        { t: "mc", q: "Wat is het grootste dier op aarde?", o: ["Afrikaanse olifant", "Potvis", "Blauwe vinvis", "Walvishaai"], a: 2 },
        { t: "open", q: "Aan welke boom groeien eikels?", a: ["eik", "eikenboom", "eiken"], show: "Eik" },
        { t: "mc", q: "Wat eet een reuzenpanda vooral?", o: ["Bamboe", "Eucalyptus", "Vis", "Bessen"], a: 0 },
        { t: "open", q: "Hoe heet een jonge kangoeroe?", a: ["joey"], show: "Joey" }
      ]
    },
    {
      title: "Nederland",
      sub: "Dicht bij huis",
      hero: 12694568,
      theme: { bg: "#2a2521", panel: "#362f2a", ink: "#f2ebe3", muted: "#ab9f93", accent: "#c9803d" },
      questions: [
        { t: "open", q: "Hoeveel provincies heeft Nederland?", a: ["12", "twaalf"], show: "12" },
        { t: "mc", q: "Van welke provincie is Zwolle de hoofdstad?", o: ["Gelderland", "Drenthe", "Overijssel", "Flevoland"], a: 2 },
        { t: "open", q: "Wat is het hoogste punt van Europees Nederland?", a: ["vaalserberg", "de vaalserberg"], show: "Vaalserberg (322 m)" },
        { t: "mc", q: "In welk jaar werd Willem-Alexander koning?", o: ["2010", "2012", "2013", "2015"], a: 2 },
        { t: "open", q: "In welke stad staat deze brug?", img: 17017617, a: ["rotterdam"], show: "Rotterdam (Erasmusbrug)" },
        { t: "mc", q: "Wat is het grootste Waddeneiland van Nederland?", o: ["Vlieland", "Terschelling", "Ameland", "Texel"], a: 3 },
        { t: "open", q: "Welke schilder sneed een stuk van zijn eigen oor af?", a: ["van gogh", "vincent van gogh", "vincent"], show: "Vincent van Gogh" },
        { t: "mc", q: "Welke dijk verbindt Noord-Holland met Friesland?", o: ["Houtribdijk", "Afsluitdijk", "Brouwersdam", "Maeslantkering"], a: 1 }
      ]
    }
  ]
};
