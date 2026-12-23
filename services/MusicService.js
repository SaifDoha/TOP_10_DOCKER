class MusicService {
  constructor(providers) {
    this.providers = providers;
  }

  async obtenirAlbums(nomProvider) {
    const provider = this.providers[nomProvider];
    if (!provider) {
      throw new Error("Fournisseur inconnu");
    }
    return await provider.recupererAlbums();
  }
}

module.exports = MusicService;
