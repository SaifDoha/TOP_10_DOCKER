const Cache = require("./Cache");

class MusicProvider {
    constructor() {
        this.cache = new Cache();
    }

    async recupererAlbums() {
        throw new Error(
            "La méthode recupererAlbums doit être implémentée"
        );
    }

    async charger(url, transformer) {
        if (this.cache.estValide()) {
            console.log("Données récupérées depuis le cache");
            return this.cache.lire();
        }

        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Erreur HTTP : " + response.status);
            }

            const data = await response.json();
            const albums = transformer(data).slice(0, 10);

            this.cache.stocker(albums);

            return albums;

        } catch (erreur) {
            console.log("Erreur :", erreur.message);
            return this.cache.lire() ?? [];
        }
    }
}

module.exports = MusicProvider;