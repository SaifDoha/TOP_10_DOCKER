class MusicProvider {
  async recupererAlbums() {
    throw new Error("La méthode recupererAlbums doit être implémentée");
  }
  
  async charger(url, transformer) {
    try {
      const response = await fetch(url);
      const data = await response.json();
      return transformer(data).slice(0, 10);
    } catch (erreur) {
      console.log("Erreur :", erreur.message);
      return [];
    }
  }
}
module.exports = MusicProvider;
