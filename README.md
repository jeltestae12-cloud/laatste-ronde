# Laatste Ronde

Pubquiz met drie schermen, allemaal op dezelfde site:

- **Quizmaster** (jouw laptop): `.../#quizmaster`
- **Presentatiescherm** (beamer): via de knop "Open presentatiescherm" bij de quizmaster
- **Teams** (telefoon): scannen de QR-code op het presentatiescherm

Vragen aanpassen: bewerk `questions.js`. Foto's komen van Pexels, muziekfragmenten zijn previews van Apple Music.
De live koppeling loopt via de openbare MQTT-server broker.emqx.io (zonder account). Voeg `&b=hivemq` toe aan alle links om een andere server te gebruiken.
Testen op één computer zonder internetkoppeling: voeg `?local=1` toe.
