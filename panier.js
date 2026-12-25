// Barre du haut : compteur du panier
const lienPanier = document.querySelector(".lien-panier");
let nombreArticles = Number(localStorage.getItem("panier"));
lienPanier.textContent = "Panier (" + nombreArticles + ")";

// Barre du haut : menu
const categories = ["Claviers", "Switches", "Keycaps"];
const zoneMenu = document.querySelector(".menu");
for (const categorie of categories) {
  const ligneMenu = document.createElement("li");
  const lienMenu = document.createElement("a");
  lienMenu.textContent = categorie;
  lienMenu.href = "index.html?categorie=" + categorie;
  ligneMenu.append(lienMenu);
  zoneMenu.append(ligneMenu);
}

// Lignes du panier
const zonePanier = document.querySelector(".panier-lignes");
let totalPanier = 0;
for (const produit of produits) {
  let quantitePanier = Number(localStorage.getItem(produit.nom));
  if (quantitePanier === 0) {
    continue;
  }
  const lignePanier = document.createElement("li");
  const photoPanier = document.createElement("img");
  photoPanier.classList.add("panier-photo");
  photoPanier.src = produit.image;
  photoPanier.alt = produit.nom;
  lignePanier.append(photoPanier);
  const nomPanier = document.createElement("h3");
  nomPanier.textContent = produit.nom;
  lignePanier.append(nomPanier);
  const boiteQuantite = document.createElement("div");
  boiteQuantite.classList.add("quantite");
  const boutonMoins = document.createElement("button");
  boutonMoins.textContent = "−";
  boutonMoins.ariaLabel = "Retirer un " + produit.nom;
  boutonMoins.classList.add("quantite-moins");
  boiteQuantite.append(boutonMoins);
  const nombrePanier = document.createElement("span");
  nombrePanier.textContent = quantitePanier;
  nombrePanier.classList.add("quantite-nombre");
  boiteQuantite.append(nombrePanier);
  const boutonPlus = document.createElement("button");
  boutonPlus.textContent = "+";
  boutonPlus.ariaLabel = "Ajouter un " + produit.nom;
  boutonPlus.classList.add("quantite-plus");
  boiteQuantite.append(boutonPlus);
  lignePanier.append(boiteQuantite);
  const prixPanier = document.createElement("p");
  prixPanier.textContent = produit.prix * quantitePanier + " €";
  lignePanier.append(prixPanier);
  const boutonRetirer = document.createElement("button");
  boutonRetirer.textContent = "Retirer";
  boutonRetirer.classList.add("panier-retirer");
  lignePanier.append(boutonRetirer);
  function retirerProduit() {
    lignePanier.remove();
    localStorage.removeItem(produit.nom);
    nombreArticles = nombreArticles - quantitePanier;
    lienPanier.textContent = "Panier (" + nombreArticles + ")";
    localStorage.setItem("panier", nombreArticles);
    totalPanier = totalPanier - produit.prix * quantitePanier;
    afficherTotal();
  }
  boutonRetirer.addEventListener("click", retirerProduit);
  function augmenterPanier() {
    quantitePanier = quantitePanier + 1;
    nombrePanier.textContent = quantitePanier;
    prixPanier.textContent = produit.prix * quantitePanier + " €";
    totalPanier = totalPanier + produit.prix;
    afficherTotal();
    nombreArticles = nombreArticles + 1;
    lienPanier.textContent = "Panier (" + nombreArticles + ")";
    localStorage.setItem("panier", nombreArticles);
    localStorage.setItem(produit.nom, quantitePanier);
  }
  boutonPlus.addEventListener("click", augmenterPanier);
  function diminuerPanier() {
    if (quantitePanier > 1) {
      quantitePanier = quantitePanier - 1;
      nombrePanier.textContent = quantitePanier;
      prixPanier.textContent = produit.prix * quantitePanier + " €";
      totalPanier = totalPanier - produit.prix;
      afficherTotal();
      nombreArticles = nombreArticles - 1;
      lienPanier.textContent = "Panier (" + nombreArticles + ")";
      localStorage.setItem("panier", nombreArticles);
      localStorage.setItem(produit.nom, quantitePanier);
    }
  }
  boutonMoins.addEventListener("click", diminuerPanier);

  zonePanier.append(lignePanier);
  totalPanier = totalPanier + produit.prix * quantitePanier;
}
function afficherTotal() {
  const zoneTotal = document.querySelector(".panier-total");
  zoneTotal.textContent = "Total : " + totalPanier + " €";
  const zoneLivraison = document.querySelector(".panier-livraison");
  const resteLivraison = 150 - totalPanier;
  if (totalPanier === 0) {
    zoneTotal.textContent = "Votre panier est vide";
    zoneLivraison.textContent = "";
  } else if (totalPanier >= 150) {
    zoneLivraison.textContent = "Livraison offerte !";
  } else {
    zoneLivraison.textContent =
      "Plus que " + resteLivraison + " € pour la livraison offerte";
  }
}
afficherTotal();
