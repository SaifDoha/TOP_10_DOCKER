const MusicProvider = require("./MusicProvider");
const Album = require("../models/Album");

const URL_APPLE = "https://rss.marketingtools.apple.com/api/v2/us/music/most-played/10/albums.json";

class AppleAdapter extends MusicProvider {
  async recupererAlbums() {
    return this.charger(URL_APPLE, 
      data => data.feed.results.map(a => new Album(
        a.name,
        a.artistName,
        a.artworkUrl100,
        a.url,
        new Date(a.releaseDate).toLocaleDateString("fr-FR")
      ))
    );
  }
}
module.exports = AppleAdapter;
