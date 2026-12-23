class Album {
  constructor(titre, artiste, image, lien, date) {
    this.titre = titre;
    this.artiste = artiste;
    this.image = image;
    this.lien = lien;
    this.date = date;
  }
}

module.exports = Album;//rendre la class accessible au autres fichiers
