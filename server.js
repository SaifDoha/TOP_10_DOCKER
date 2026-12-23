const express = require("express");
const AppleAdapter = require("./providers/AppleAdapter");
const AudiusAdapter = require("./providers/AudiusAdapter");
const StaticAdapter = require("./providers/StaticAdapter");
const MusicService = require("./services/MusicService");
const MusicController = require("./controllers/MusicController");
const creerMusicRoutes = require("./routes/musicRoutes");

const app = express();
app.use(express.static("public"));

const providers = {
  apple: new AppleAdapter(),
  audius: new AudiusAdapter(),
  static: new StaticAdapter()
};

const musicService = new MusicService(providers);
const musicController = new MusicController(musicService);

app.use("/api", creerMusicRoutes(musicController));

app.listen(3000, () => {
  console.log("Serveur lancé : http://localhost:3000");
});
