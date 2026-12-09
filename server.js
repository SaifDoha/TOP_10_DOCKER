const express = require("express");
const app = express();
app.use(express.static("public"));


const URL_APPLE = "https://rss.marketingtools.apple.com/api/v2/us/music/most-played/10/albums.json";

app.get("/api/albums", async (req, res) => {
  console.log("1) Requête reçue : /api/albums");
  try {
    const response = await fetch(URL_APPLE);
    // Convertir la réponse (texte JSON) en objet JavaScript
    const data = await response.json();
    console.log("Nombre d'albums :", data.feed.results.length);
    const albums = [];
    for (let i = 0; i < data.feed.results.length; i++) {
      const a = data.feed.results[i];
      albums.push({
        titre: a.name,
        artiste: a.artistName,
        image: a.artworkUrl100,
        lien: a.url,
        date: new Date(a.releaseDate).toLocaleDateString("fr-FR"),
      });
    }
    res.json(albums);
    console.log("Réponse envoyée au navigateur");
  } catch (erreur) {
    console.log("ERREUR :", erreur.message);
    res.json([]);
  }
});

app.listen(8081, () => {console.log("Serveur lancé sur le port 8081");});
