// Questions : texte, choix proposés et position de la bonne réponse (0, 1 ou 2)
const questions = [
  { q: "Que signifie HTML ?", choix: ["HyperText Markup Language", "High Transfer Machine Language", "HyperText Machine Learning"], bonne: 0 },
  { q: "Quelle balise sémantique contient le menu de navigation ?", choix: ["<menu-nav>", "<nav>", "<section>"], bonne: 1 },
  { q: "Quel attribut décrit une image pour les lecteurs d'écran ?", choix: ["title", "src", "alt"], bonne: 2 },
  { q: "Quelle balise crée le titre le plus important ?", choix: ["<h6>", "<h1>", "<head>"], bonne: 1 },
  { q: "Quelle balise relie une feuille de style externe ?", choix: ["<link>", "<style src>", "<css>"], bonne: 0 },
  { q: "En CSS, comment cibler l'élément d'identifiant « menu » ?", choix: [".menu", "#menu", "menu"], bonne: 1 },
  { q: "Quelle propriété change la couleur du texte ?", choix: ["font-color", "text-color", "color"], bonne: 2 },
  { q: "À quoi sert une media query ?", choix: ["Lire une vidéo", "Adapter le style à la taille de l'écran", "Interroger une base de données"], bonne: 1 },
  { q: "Quel mot-clé déclare une constante en JavaScript ?", choix: ["const", "var", "static"], bonne: 0 },
  { q: "Quelle méthode sélectionne un élément par son identifiant ?", choix: ["document.getElementById()", "document.getId()", "window.selectId()"], bonne: 0 },
  { q: "Que fait addEventListener ?", choix: ["Crée une balise", "Exécute une fonction quand un événement se produit", "Charge un fichier CSS"], bonne: 1 },
  { q: "Que vaut typeof [] en JavaScript ?", choix: ["\"array\"", "\"list\"", "\"object\""], bonne: 2 }
];

const formulaire = document.getElementById("quiz");
const zone = document.getElementById("questions");
const resultat = document.getElementById("resultat");

// 1. Construire le formulaire (textContent affiche "<nav>" comme du texte)
questions.forEach(function (question, i) {
  const bloc = document.createElement("fieldset");
  const titre = document.createElement("legend");
  titre.textContent = (i + 1) + ". " + question.q;
  bloc.appendChild(titre);

  question.choix.forEach(function (choix, j) {
    const label = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "q" + i;
    radio.value = j;
    radio.required = true;
    label.append(radio, " " + choix);
    bloc.appendChild(label);
  });
  zone.appendChild(bloc);
});

// 2. Corriger quand le visiteur valide
formulaire.addEventListener("submit", function (e) {
  e.preventDefault();
  let score = 0;
  const corrige = document.getElementById("corrige");
  corrige.innerHTML = "";

  questions.forEach(function (question, i) {
    const reponse = formulaire.querySelector('input[name="q' + i + '"]:checked');
    const juste = Number(reponse.value) === question.bonne;
    if (juste) score++;

    const bloc = zone.children[i];
    bloc.classList.remove("juste", "faux");
    bloc.classList.add(juste ? "juste" : "faux");

    const li = document.createElement("li");
    li.textContent = question.q + " → " + question.choix[question.bonne] + (juste ? " ✔" : " ✘");
    corrige.appendChild(li);
  });

  document.getElementById("note").textContent = score + " / " + questions.length;
  resultat.hidden = false;
  resultat.scrollIntoView({ behavior: "smooth" });
});

// 3. Effacer la correction
formulaire.addEventListener("reset", function () {
  resultat.hidden = true;
  for (const bloc of zone.children) bloc.classList.remove("juste", "faux");
});
