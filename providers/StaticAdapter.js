const MusicProvider = require("./MusicProvider");
const Album = require("../models/Album");

//Pour conserver le même mécanisme de récupération que les autres adaptateurs
const URL_STATIC = "http://localhost:3000/album.json";

class StaticAdapter extends MusicProvider {
  async recupererAlbums() {
    return this.charger(URL_STATIC, data =>
      data.map(a => new Album(
        a.titre, 
        a.artiste, 
        a.image, 
        a.lien, 
        a.date
      ))
    );
  }
}

module.exports = StaticAdapter;
