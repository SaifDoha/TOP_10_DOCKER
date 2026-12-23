class MusicProvider {
   constructor() {
    this.cache = null;
    this.dateCache = 0; //date de la derniere mise a jour du cache
    this.dureeCache = 5 * 60 * 1000; //TTL 5 min
  }

  async recupererAlbums() { //abstarct pure 
    throw new Error("La méthode recupererAlbums doit être implémentée");
  }
 
  async charger(url, transformer) {  //tramsformer est un callback 
     
    if (this.cache !== null && Date.now() - this.dateCache < this.dureeCache) {
      console.log("Données récupérées depuis le cache");
      return this.cache;
    }

    try {
      console.log("Récupération depuis la source :", url);
      const response = await fetch(url); //objet js de type response
      const data = await response.json();//objet js
      this.cache = transformer(data).slice(0, 10);//stocker dans le cache
      this.dateCache = Date.now();
      return transformer(data).slice(0, 10); //normaliser les donnees

    } catch (erreur) {
      console.log("Erreur :", erreur.message);
      return this.cache ?? []    
    }
  }
}

module.exports = MusicProvider;
