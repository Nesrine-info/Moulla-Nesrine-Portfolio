// Données des projets (tableau d'objets)
const projets = [
  {
    titre: "Créateur de cartes d'affaires",
    description:
      "Laboratoire interactif réalisé en JavaScript permettant de saisir ses coordonnées et de générer en temps réel l'aperçu d'une carte professionnelle via le DOM.",
    categorie: "JavaScript",
    image: "assets/projet-cartes.jpg",
    alt: "Aperçu de l'application Créateur de cartes d'affaires sur ordinateur et mobile",
    lien: "#",
    texteLien: "Voir le dépôt (bientôt)"
  },
  {
    titre: "Site vitrine responsive",
    description:
      "Conception d'une page web multi-sections en HTML5 sémantique et CSS3 (Flexbox et Grid) adaptée aux écrans mobiles et ordinateurs.",
    categorie: "HTML/CSS",
    image: "",
    alt: "",
    lien: "#",
    texteLien: "Voir le dépôt (bientôt)"
  },
  {
    titre: "Application orientée objet & SQL",
    description:
      "Développement d'une application structurée en C# reliée à une base de données relationnelle SQL avec validation des entrées et tests fonctionnels.",
    categorie: "Application",
    image: "",
    alt: "",
    lien: "#",
    texteLien: "Voir le dépôt (bientôt)"
  }
];

// 1. Gestion du menu mobile
function initMenuMobile() {
  const boutonMenu = document.getElementById("menu-toggle");
  const navigation = document.getElementById("nav-menu");
  const liensNav = navigation.querySelectorAll("a");

  boutonMenu.addEventListener("click", () => {
    const estOuvert = navigation.classList.toggle("ouverte");
    boutonMenu.setAttribute("aria-expanded", String(estOuvert));
  });

  liensNav.forEach((lien) => {
    lien.addEventListener("click", () => {
      navigation.classList.remove("ouverte");
      boutonMenu.setAttribute("aria-expanded", "false");
    });
  });
}

// 2. Affichage dynamique et filtrage des projets
function afficherProjets(categorieChoisie = "tous") {
  const conteneurProjets = document.getElementById("liste-projets");
  conteneurProjets.innerHTML = "";

  const projetsFiltres =
    categorieChoisie === "tous"
      ? projets
      : projets.filter((projet) => projet.categorie === categorieChoisie);

  projetsFiltres.forEach((projet) => {
    const article = document.createElement("article");
    article.className = "carte-projet";

    const hautCarte = document.createElement("div");

    if (projet.image) {
      const img = document.createElement("img");
      img.src = projet.image;
      img.alt = projet.alt || projet.titre;
      img.className = "image-projet";
      hautCarte.appendChild(img);
    }

    const badge = document.createElement("span");
    badge.className = "badge-categorie";
    badge.textContent = projet.categorie;

    const titre = document.createElement("h3");
    titre.textContent = projet.titre;

    const description = document.createElement("p");
    description.textContent = projet.description;

    hautCarte.append(badge, titre, description);

    const lien = document.createElement("a");
    lien.className = "lien-projet";
    lien.href = projet.lien;
    lien.textContent = projet.texteLien;

    article.append(hautCarte, lien);
    conteneurProjets.appendChild(article);
  });
}

function initFiltresProjets() {
  const boutonsFiltre = document.querySelectorAll(".bouton-filtre");

  boutonsFiltre.forEach((bouton) => {
    bouton.addEventListener("click", () => {
      boutonsFiltre.forEach((btn) => btn.classList.remove("actif"));
      bouton.classList.add("actif");

      const categorie = bouton.dataset.categorie;
      afficherProjets(categorie);
    });
  });
}

// 3. Validation côté client du formulaire de contact
function initFormulaireContact() {
  const formulaire = document.getElementById("formulaire-contact");
  const messageRetour = document.getElementById("message-retour");

  formulaire.addEventListener("submit", (evenement) => {
    evenement.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const courriel = document.getElementById("courriel").value.trim();
    const message = document.getElementById("message").value.trim();
    const motifCourriel = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nom || !courriel || !message) {
      messageRetour.textContent = "Veuillez remplir tous les champs obligatoires.";
      messageRetour.className = "message-retour erreur";
      return;
    }

    if (!motifCourriel.test(courriel)) {
      messageRetour.textContent = "Veuillez saisir une adresse courriel valide.";
      messageRetour.className = "message-retour erreur";
      return;
    }

    messageRetour.textContent = `Merci ${nom}, votre message a bien été validé !`;
    messageRetour.className = "message-retour succes";
    formulaire.reset();
  });
}

// Initialisation au chargement de la page
document.addEventListener("DOMContentLoaded", () => {
  initMenuMobile();
  afficherProjets();
  initFiltresProjets();
  initFormulaireContact();
});
