# Laatste Ronde

Pubquiz met drie schermen, allemaal op dezelfde site:

- **Quizmaster + presentatie** (jouw laptop, cast naar de tv): `.../#quizmaster`. Bediening met de knop rechtsonder of spatie; antwoorden corrigeren onder Beheer (B).
- **Apart presentatiescherm** (optioneel, voor een tweede scherm): via Beheer > "Apart presentatiescherm"
- **Teams** (telefoon): scannen de QR-code op het presentatiescherm

Vragen aanpassen: bewerk `questions.js`. Foto's komen van Pexels, muziekfragmenten zijn previews van Apple Music.
De live koppeling loopt via de openbare MQTT-server broker.emqx.io (zonder account). Voeg `&b=hivemq` toe aan alle links om een andere server te gebruiken.
Testen op één computer zonder internetkoppeling: voeg `?local=1` toe.

## Drankspel

Kies onder Beheer > Instellingen hoe pittig (Uit, Licht, Normaal, Pittig):

- **Altijd (als het drankspel aan staat):** elke ronde begint met een **schattingsvraag**, vóór de 8 gewone vragen. Daarna delen de teams op hun telefoon shotjes uit: wie het dichtst bij zat kiest eerst een shotje én het team dat het moet drinken, dan de nummer 2, enzovoort. Ieder team krijgt er precies één, nooit van zichzelf. De quizmaster kan met spatie de rest willekeurig verdelen. Bij een gelijke afstand gaat het team voor dat het eerst antwoordde. Teams mogen ook "2,5 miljoen" of "72k" intypen.
- **Licht:** na elke ronde draait het team met de laagste rondescore het *Rad van de Kater*. Het rad kiest het shotje, de app kiest wie van het team drinkt. Gelijke stand = iedereen drinkt.
- **Normaal** (standaard): plus één geheime **shotvraag** per ronde; wie die fout heeft, drinkt een shotje.
- **Pittig:** plus één slok voor elk fout antwoord.
- De winnaar mag aan het eind een shotje uitdelen.

Teams kunnen bij het aanmelden "alcoholvrij" aanvinken; de quizmaster kan dit per team aan- of uitzetten met de knop 0.0 in Beheer. Zij krijgen een alcoholvrije variant (citroensap, augurkennat, enz.).
Shotjes en "wie drinkt"-regels pas je aan onderaan `questions.js`. Sneltoets D = rad opnieuw draaien.
