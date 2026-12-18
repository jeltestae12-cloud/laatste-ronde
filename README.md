# Laatste Ronde

Pubquiz met drie schermen, allemaal op dezelfde site:

- **Quizmaster + presentatie** (jouw laptop, cast naar de tv): `.../#quizmaster`. Bediening met de knop rechtsonder of spatie; antwoorden corrigeren onder Beheer (B).
- **Apart presentatiescherm** (optioneel, voor een tweede scherm): via Beheer > "Apart presentatiescherm"
- **Teams** (telefoon): scannen de QR-code op het presentatiescherm

**Overzicht (O)**: een dia-overzicht van alle rondes en vragen, zoals in een slideshow. Klik op een dia om erheen te springen; pijltje links = vorige dia. Gespeelde vragen openen met het antwoord, zodat scores en rondeshotjes blijven kloppen; nieuwe vragen starten met de tijd.

Stijl: "Feestkroeg" (lampjes, confetti, briefjes met tape). Lettertypes Shrikhand, Permanent Marker en Kalam staan in `lib/fonts`, dus ze laden ook zonder Google Fonts.

Vragen aanpassen: bewerk `questions.js`. Foto's komen van Pexels, muziekfragmenten zijn previews van Apple Music.
De live koppeling loopt via de openbare MQTT-server broker.emqx.io (zonder account). Voeg `&b=hivemq` toe aan alle links om een andere server te gebruiken.
Testen op één computer zonder internetkoppeling: voeg `?local=1` toe.

## Drankspel

Zet het drankspel aan of uit onder Beheer > Instellingen (Uit, Aan, of Aan + Rad van de Kater).

- Elke ronde begint met een **schattingsvraag**. Daarna kiest het team dat het dichtst bij zat als eerste een shotje voor een ander team, dan de nummer 2, enzovoort. Dat shotje is het **rondeshotje** van dat team: daar speelt het de rest van de ronde voor. Ieder team krijgt er precies één, nooit van zichzelf. Met spatie verdeel je de rest willekeurig. Bij een gelijke afstand gaat voor wie het eerst antwoordde.
- De 8 vragen daarna wisselen af: **shotvraag** (fout = je rondeshotje) en **biervraag** (fout = een glaasje bier). De app wijst aan wie van het team drinkt.
- **Quizmaster drinkt mee** (vinkje in Beheer, standaard aan): het team dat het dichtst bij zat kiest eerst het rondeshotje van de quizmaster. De quizmaster drinkt als alle teams een vraag goed of alle teams hem fout hebben: bij een shotvraag het rondeshotje, bij een biervraag bier.
- Met **Aan + Rad van de Kater** draait de laagste rondescore na elke ronde ook nog het rad.
- De winnaar mag aan het eind een shotje uitdelen.

Teams kunnen bij het aanmelden "alcoholvrij" aanvinken; de quizmaster kan dit per team aan- of uitzetten met de knop 0.0 in Beheer. Zij krijgen een alcoholvrije variant van het shotje en 0.0-bier.
Shotjes, bier en "wie drinkt"-regels pas je aan onderaan `questions.js`. Sneltoets D = rad opnieuw draaien.
