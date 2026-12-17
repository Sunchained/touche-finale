const parametres = new URLSearchParams(window.location.search);
const nomChoisi = parametres.get("nom");
const commentaireFiche = document.querySelector(".fiche-commentaire");
const titreFiche = document.querySelector(".fiche-nom");
const photoFiche = document.querySelector(".fiche-photo");
const prixFiche = document.querySelector(".fiche-prix");
const stockFiche = document.querySelector(".fiche-stock");
const descriptionFiche = document.querySelector(".fiche-description");
const cheminFiche = document.querySelector(".fiche-chemin");
const techniqueFiche = document.querySelector(".fiche-technique");
const boutonPanier = document.querySelector(".bouton-panier");
const lienPanier = document.querySelector(".lien-panier");
const boutonMoins = document.querySelector(".quantite-moins");
const nombreQuantite = document.querySelector(".quantite-nombre");
const boutonPlus = document.querySelector(".quantite-plus");
let quantite = 1;
let nombreArticles = Number(localStorage.getItem("panier"));
lienPanier.textContent = "Panier (" + nombreArticles + ")";
let categorieFiche;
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

for (const produit of produits) {
  if (produit.nom === nomChoisi) {
    commentaireFiche.textContent = produit.commentaire;
    titreFiche.textContent = produit.nom;
    categorieFiche = produit.categorie;
    photoFiche.src = produit.image;
    photoFiche.alt = produit.nom;
    prixFiche.textContent = produit.prix + " €";
    descriptionFiche.textContent = produit.description;
    cheminFiche.textContent = produit.categorie + " / " + produit.nom;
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

    if (produit.stock === 0) {
      stockFiche.classList.add("fiche-stock-rupture");
      stockFiche.textContent = "Rupture de stock";
      boutonPanier.disabled = true;
      boutonPanier.textContent = "Indisponible";
    } else {
      stockFiche.textContent = "Disponible";
    }
  }
}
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

function ajouterAuPanier() {
  nombreArticles = nombreArticles + quantite;
  lienPanier.textContent = "Panier (" + nombreArticles + ")";
  localStorage.setItem("panier", nombreArticles);
}

boutonPanier.addEventListener("click", ajouterAuPanier);

function augmenterQuantite() {
  quantite = quantite + 1;
  nombreQuantite.textContent = quantite;
}

boutonPlus.addEventListener("click", augmenterQuantite);

function diminuerQuantite() {
  if (quantite > 1) {
    quantite = quantite - 1;
    nombreQuantite.textContent = quantite;
  }
}

boutonMoins.addEventListener("click", diminuerQuantite);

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
