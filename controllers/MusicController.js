class MusicController {

  constructor(musicService) {
    this.musicService = musicService;
  }

  async getAppleAlbums(req, res) {
    try {
      const albums = await this.musicService.obtenirAlbums("apple");
      res.json(albums);//renvoie les albums au format JSON au client
    } catch (erreur) {
      res.status(500).json({ erreur: erreur.message });
    }
  }

  async getAudiusAlbums(req, res) {
    try {
      const albums = await this.musicService.obtenirAlbums("audius");
      res.json(albums);
    } catch (erreur) {
      res.status(500).json({ erreur: erreur.message });
    }
  }

  async getStaticAlbums(req, res) {
    try {
      const albums = await this.musicService.obtenirAlbums("static");
      res.json(albums);
    } catch (erreur) {
      res.status(500).json({ erreur: erreur.message });
    }
  }
}

module.exports = MusicController;
