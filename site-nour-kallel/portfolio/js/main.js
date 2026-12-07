// Script commun : menu sur téléphone et année du pied de page
document.documentElement.classList.add("js");

const bouton = document.querySelector(".burger");
const menu = document.getElementById("menu");

bouton.addEventListener("click", function () {
  const ouvert = menu.classList.toggle("ouvert");
  bouton.setAttribute("aria-expanded", ouvert);
});

document.getElementById("annee").textContent = new Date().getFullYear();
