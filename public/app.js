async function charger(provider) {
  console.log("Clic : chargement de", provider);
  
  const response = await fetch("/api/" + provider);
  const albums = await response.json();
  console.log("Albums reçus :", albums.length, albums);

  // Vider la liste avant d'afficher
  const liste = document.getElementById("liste");
  liste.innerHTML = "";
  // Ajouter chaque album directement dans la page
  for (let i = 0; i < albums.length; i++) {
    const a = albums[i];
    liste.innerHTML += `
      <div class="album">
        <a href="${a.lien}" target="_blank"><img src="${a.image}"></a>
        <h3>#${i + 1} ${a.titre}</h3>
        <p>${a.artiste}</p>
        <span>Sortie : ${a.date}</span>
        <a href="${a.lien}" target="_blank">Voir l'album</a>
      </div>`;
  }
}
charger("static"); // provider par défaut

function selectionner(bouton, provider) {
          document.querySelectorAll(".provider-btn").forEach(btn => btn.classList.remove("active"));
          bouton.classList.add("active");
          charger(provider);
  }