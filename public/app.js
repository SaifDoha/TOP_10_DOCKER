async function charger() {
  const response = await fetch("/api/albums");
  const albums = await response.json();
  console.log("Albums reçus :", albums.length);

  // Vider la liste, puis ajouter chaque album
  const liste = document.getElementById("liste");
  liste.innerHTML = "";

  for (let i = 0; i < albums.length; i++) {
    const a = albums[i];
    liste.innerHTML += `
      <div class="album">
        <a href="${a.lien}" target="_blank"><img src="${a.image}" alt="${a.titre}"></a>
        <h3>#${i + 1} ${a.titre}</h3>
        <p>${a.artiste}</p>
        <span>Sortie : ${a.date}</span>
        <a class="bouton" href="${a.lien}" target="_blank">Voir l'album</a>
      </div>`;
  }
}
charger();
