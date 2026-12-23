class Cache {
    constructor(duree = 5 * 60 * 1000) {
        this.donnees = null;
        this.dateCache = 0;
        this.duree = duree;
    }

    estValide() {
        return this.donnees !== null &&
            Date.now() - this.dateCache < this.duree;
    }

    lire() {
        return this.donnees;
    }

    stocker(donnees) {
        this.donnees = donnees;
        this.dateCache = Date.now();
    }
}

module.exports = Cache;