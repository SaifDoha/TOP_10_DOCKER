const MusicProvider = require("./MusicProvider");
const Album = require("../models/Album");

const URL_AUDIUS = "https://api.audius.co/v1/tracks/trending?limit=10&app_name=top10docker";

class AudiusAdapter extends MusicProvider {
  async recupererAlbums() {
    return this.charger(URL_AUDIUS, data =>
      data.data.map(a => new Album(
        a.title,
        a.user.name,
        a.artwork ? a.artwork["480x480"] : "",
        "https://audius.co" + a.permalink,
        a.release_date ? new Date(a.release_date).toLocaleDateString("fr-FR") : ""
      ))
    );
  }
}

module.exports = AudiusAdapter;
