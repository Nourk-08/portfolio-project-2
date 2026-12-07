// Filtre le tableau des projets pendant la saisie
const champ = document.getElementById("filtre");
const lignes = document.querySelectorAll("#projets tbody tr");

champ.addEventListener("input", function () {
  const mot = champ.value.toLowerCase();
  lignes.forEach(function (ligne) {
    ligne.hidden = !ligne.textContent.toLowerCase().includes(mot);
  });
});
