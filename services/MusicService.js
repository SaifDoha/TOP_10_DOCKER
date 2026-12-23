class MusicService {
 
  constructor(providers) {
    this.providers = providers;
  }

  async obtenirAlbums(nomProvider) {
    switch (nomProvider) {
      case "apple": 
        return this.providers.apple.recupererAlbums();
        break;
      case "audius":
        return this.providers.audius.recupererAlbums();
        break;
      case "static":
        return this.providers.static.recupererAlbums();
        break;    
      default:
        throw new Error("Fournisseur de musique inconnu");
    }
  }
}


module.exports = MusicService;
