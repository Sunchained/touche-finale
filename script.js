// Adresse de la page
const parametres = new URLSearchParams(window.location.search);
const categorieChoisie = parametres.get("categorie");

// Barre du haut : menu
const categories = ["Claviers", "Switches", "Keycaps"];
const zoneMenu = document.querySelector(".menu");
for (const categorie of categories) {
  const ligneMenu = document.createElement("li");
  const lienMenu = document.createElement("a");
  lienMenu.textContent = categorie;
  lienMenu.href = "?categorie=" + categorie;
  if (categorie === categorieChoisie) {
    lienMenu.classList.add("actif");
  }
  ligneMenu.append(lienMenu);
  zoneMenu.append(ligneMenu);
}

// Barre du haut : compteur du panier
const lienPanier = document.querySelector(".lien-panier");
let nombreArticles = Number(localStorage.getItem("panier"));
lienPanier.textContent = "Panier (" + nombreArticles + ")";

// Titre du rayon
const titreRayon = document.querySelector(".titre-rayon");
if (categorieChoisie === null) {
  titreRayon.textContent = "Tous nos produits";
} else {
  titreRayon.textContent = "Nos " + categorieChoisie.toLowerCase();
}

// Cartes des produits
const zoneProduits = document.querySelector(".produits");
for (const produit of produits) {
  if (categorieChoisie !== null && produit.categorie !== categorieChoisie) {
    continue;
  }
  const ligneProduit = document.createElement("li");
  ligneProduit.classList.add("carte");
  const photoProduit = document.createElement("img");
  photoProduit.classList.add("carte-photo");
  photoProduit.src = produit.image;
  ligneProduit.append(photoProduit);
  const nomProduit = document.createElement("h3");
  nomProduit.classList.add("carte-nom");
  const lienProduit = document.createElement("a");
  lienProduit.textContent = produit.nom;
  lienProduit.href = "produit.html?nom=" + produit.nom;
  nomProduit.append(lienProduit);
  ligneProduit.append(nomProduit);
  const detailsProduit = document.createElement("p");
  detailsProduit.classList.add("carte-details");
  if (produit.categorie === "Claviers") {
    detailsProduit.textContent = produit.taille + " · " + produit.switches;
    photoProduit.alt = "Clavier " + produit.nom + " vu du dessus";
  } else if (produit.categorie === "Switches") {
    detailsProduit.textContent = produit.type + " · " + produit.force;
    photoProduit.alt = "Switch " + produit.nom + " de près";
  } else if (produit.categorie === "Keycaps") {
    detailsProduit.textContent = produit.matiere + " · " + produit.touches;
    photoProduit.alt = "Jeu de keycaps " + produit.nom;
  }
  ligneProduit.append(detailsProduit);
  const stockProduit = document.createElement("p");
  stockProduit.classList.add("carte-stock");
  if (produit.stock === 0) {
    stockProduit.textContent = "Rupture de stock";
    ligneProduit.classList.add("rupture");
  } else {
    stockProduit.textContent = "Disponible";
  }
  ligneProduit.append(stockProduit);
  const prixProduit = document.createElement("p");
  prixProduit.classList.add("carte-prix");
  prixProduit.textContent = produit.prix + " €";
  ligneProduit.append(prixProduit);
  zoneProduits.append(ligneProduit);
}
