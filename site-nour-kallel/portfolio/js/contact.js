// Ouvre la messagerie du visiteur avec le message déjà rempli
document.getElementById("contact").addEventListener("submit", function (e) {
  e.preventDefault();
  const nom = document.getElementById("nom").value;
  const email = document.getElementById("email").value;
  const sujet = document.getElementById("sujet").value;
  const message = document.getElementById("message").value;
  const corps = message + "\n\n" + nom + " (" + email + ")";

  window.location.href = "mailto:nkallel04@gmail.com?subject=" +
    encodeURIComponent(sujet) + "&body=" + encodeURIComponent(corps);

  document.getElementById("statut").textContent =
    "Votre messagerie va s'ouvrir : cliquez sur Envoyer pour terminer.";
});
