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

for (const produit of produits) {
  const quantitePanier = Number(localStorage.getItem(produit.nom));
  if (quantitePanier === 0) {
    continue;
  }
  const lignePanier = document.createElement("li");
  lignePanier.textContent = produit.nom + " × " + quantitePanier;
  zonePanier.append(lignePanier);
}
