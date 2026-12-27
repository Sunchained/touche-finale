// Adresse de la page
const parametres = new URLSearchParams(window.location.search);
const nomChoisi = parametres.get("nom");

// Barre du haut : compteur du panier
const lienPanier = document.querySelector(".lien-panier");
let nombreArticles = Number(localStorage.getItem("panier"));
lienPanier.textContent = "Panier (" + nombreArticles + ")";

// Fiche produit : les zones de la page
const cheminFiche = document.querySelector(".fiche-chemin");
const photoFiche = document.querySelector(".fiche-photo");
const commentaireFiche = document.querySelector(".fiche-commentaire");
const titreFiche = document.querySelector(".fiche-nom");
const prixFiche = document.querySelector(".fiche-prix");
const stockFiche = document.querySelector(".fiche-stock");
const descriptionFiche = document.querySelector(".fiche-description");
const techniqueFiche = document.querySelector(".fiche-technique");
const boutonMoins = document.querySelector(".quantite-moins");
const nombreQuantite = document.querySelector(".quantite-nombre");
const boutonPlus = document.querySelector(".quantite-plus");
const boutonPanier = document.querySelector(".bouton-panier");
let categorieFiche;
let quantite = 1;

// Fiche produit : une ligne de la fiche technique
function ajouterLigneTechnique(nom, valeur) {
  const ligneTechnique = document.createElement("div");
  const nomTechnique = document.createElement("dt");
  const valeurTechnique = document.createElement("dd");
  nomTechnique.textContent = nom;
  valeurTechnique.textContent = valeur;
  ligneTechnique.append(nomTechnique);
  ligneTechnique.append(valeurTechnique);
  techniqueFiche.append(ligneTechnique);
}

// Fiche produit : remplir la page
for (const produit of produits) {
  if (produit.nom === nomChoisi) {
    categorieFiche = produit.categorie;
    cheminFiche.textContent = produit.categorie + " / " + produit.nom;
    photoFiche.src = produit.image;
    photoFiche.alt = produit.nom;
    commentaireFiche.textContent = produit.commentaire;
    titreFiche.textContent = produit.nom;
    document.title = produit.nom + " | Touche Finale";
    prixFiche.textContent = produit.prix + " €";
    if (produit.stock === 0) {
      stockFiche.classList.add("fiche-stock-rupture");
      stockFiche.textContent = "Rupture de stock";
      boutonPanier.disabled = true;
      boutonPanier.textContent = "Indisponible";
    } else {
      stockFiche.textContent = "Disponible";
    }
    descriptionFiche.textContent = produit.description;
    if (produit.categorie === "Claviers") {
      ajouterLigneTechnique("Format", produit.taille);
      ajouterLigneTechnique("Switches", produit.switches);
      ajouterLigneTechnique("Boîtier", produit.boitier);
      ajouterLigneTechnique("Connexion", produit.connexion);
    } else if (produit.categorie === "Switches") {
      ajouterLigneTechnique("Type", produit.type);
      ajouterLigneTechnique("Force", produit.force);
    } else if (produit.categorie === "Keycaps") {
      ajouterLigneTechnique("Matière", produit.matiere);
      ajouterLigneTechnique("Touches", produit.touches);
    }
  }
}

// Barre du haut : menu (après la fiche, il a besoin de categorieFiche)
const categories = ["Claviers", "Switches", "Keycaps"];
const zoneMenu = document.querySelector(".menu");
for (const categorie of categories) {
  const ligneMenu = document.createElement("li");
  const lienMenu = document.createElement("a");
  lienMenu.textContent = categorie;
  lienMenu.href = "index.html?categorie=" + categorie;
  if (categorie === categorieFiche) {
    lienMenu.classList.add("actif");
  }
  ligneMenu.append(lienMenu);
  zoneMenu.append(ligneMenu);
}

// Quantité : boutons − et +
function diminuerQuantite() {
  if (quantite > 1) {
    quantite = quantite - 1;
    nombreQuantite.textContent = quantite;
  }
}

boutonMoins.addEventListener("click", diminuerQuantite);

function augmenterQuantite() {
  quantite = quantite + 1;
  nombreQuantite.textContent = quantite;
}

boutonPlus.addEventListener("click", augmenterQuantite);

// Bouton « Ajouter au panier »
function ajouterAuPanier() {
  nombreArticles = nombreArticles + quantite;
  lienPanier.textContent = "Panier (" + nombreArticles + ")";
  localStorage.setItem("panier", nombreArticles);
  const dejaAjoutes = Number(localStorage.getItem(nomChoisi));
  localStorage.setItem(nomChoisi, dejaAjoutes + quantite);
}

boutonPanier.addEventListener("click", ajouterAuPanier);

// Vous aimerez aussi
const zoneAussi = document.querySelector(".aussi-produits");

let nombreAussi = 0;

function ajouterProduitAussi(produitAussi) {
  const ligneAussi = document.createElement("li");
  ligneAussi.classList.add("carte");
  const photoAussi = document.createElement("img");
  photoAussi.classList.add("carte-photo");
  photoAussi.src = produitAussi.image;
  photoAussi.alt = produitAussi.nom;
  ligneAussi.append(photoAussi);
  const nomAussi = document.createElement("h3");
  nomAussi.classList.add("carte-nom");
  const lienAussi = document.createElement("a");
  lienAussi.textContent = produitAussi.nom;
  lienAussi.href = "produit.html?nom=" + produitAussi.nom;
  nomAussi.append(lienAussi);
  ligneAussi.append(nomAussi);
  const detailsAussi = document.createElement("p");
  detailsAussi.classList.add("carte-details");
  if (produitAussi.categorie === "Claviers") {
    detailsAussi.textContent =
      produitAussi.taille + " · " + produitAussi.switches;
  } else if (produitAussi.categorie === "Switches") {
    detailsAussi.textContent = produitAussi.type + " · " + produitAussi.force;
  } else if (produitAussi.categorie === "Keycaps") {
    detailsAussi.textContent =
      produitAussi.matiere + " · " + produitAussi.touches;
  }
  ligneAussi.append(detailsAussi);
  const prixAussi = document.createElement("p");
  prixAussi.classList.add("carte-prix");
  prixAussi.textContent = produitAussi.prix + " €";
  ligneAussi.append(prixAussi);
  zoneAussi.append(ligneAussi);
  nombreAussi = nombreAussi + 1;
}

for (const produit of produits) {
  if (produit.nom === nomChoisi) {
    continue;
  }
  if (produit.categorie !== categorieFiche) {
    continue;
  }
  ajouterProduitAussi(produit);
  if (nombreAussi === 3) {
    break;
  }
}

for (const produit of produits) {
  if (produit.categorie === categorieFiche) {
    continue;
  }
  ajouterProduitAussi(produit);
  if (nombreAussi === 3) {
    break;
  }
}
