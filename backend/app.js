// app.js
const express = require('express');
const path = require("path");
const cors = require("cors");
const app = express();
app.use(cors());

app.use(express.json());

const dayjs = require("dayjs");
const relativeTime = require("dayjs/plugin/relativeTime");
dayjs.extend(relativeTime);
const books = require("./livres.json");
const fleurs = require("../fleurs")

app.get("/books", (req, res) => {
 
  const sorted = [...books].sort((a, b) => {
    return dayjs(a.date).valueOf() - dayjs(b.date).valueOf();
  });

  const listItems = sorted
    .map(b => `<li>${b.date} — ${b.titre} (${b.auteur}) age:${dayjs().diff(b.date, 'year')}</li>`)
    .join("");

  const html = `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <title>Books</title>
</head>
<body>
  <h1>Livres triés par date</h1>
  <ul>${listItems}</ul>
</body>
</html>`;

  res.type("html").send(html);
});

const PUBLIC_DIR = path.join(__dirname, "../public");
app.use(express.static(PUBLIC_DIR));

app.get('/', (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, "../index.html"));
});


// Test Route GET
 app.get("/fleurs", (req, res) => {
  let html = "<h1>Liste de mes fleurs</h1><ul>";

  for (let fleur of fleurs) {
    html += `<li><a href="/fleurs/${fleur}">${fleur}</a></li>`;
  }

  html += "</ul>";

  res.send(html);
});

app.get("/fleurs/:fleur", (req, res) =>{
  res.send(`Tout savoir sur la ${req.params.fleur} </br>
    <a href="/fleurs">Retour</a>`)
})

app.post('/test', (req, res) => {
  //console.log(req.body);
  res.json({ message: 'Data received', data: req.body });
});

module.exports = app;