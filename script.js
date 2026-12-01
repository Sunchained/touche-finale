const produits = [
  {
    nom: "Aube 75",
    prix: 129,
    taille: "75 %",
    switches: "Linéaires",
    stock: 8,
    image: "images/aube-75.jpg",
    categorie: "Claviers",
  },
  {
    nom: "Brume 75",
    prix: 99,
    taille: "75 %",
    switches: "Tactiles",
    stock: 0,
    image: "images/brume-75.jpg",
    categorie: "Claviers",
  },
  {
    nom: "Cime 40",
    prix: 159,
    taille: "40 %",
    switches: "Clicky",
    stock: 14,
    image: "images/cime-40.jpg",
    categorie: "Claviers",
  },
  {
    nom: "Glacier",
    prix: 7,
    type: "Linéaires",
    force: "45 g",
    stock: 120,
    image: "images/glacier.jpg",
    categorie: "Switches",
  },
  {
    nom: "Lavande",
    prix: 8,
    type: "Tactiles",
    force: "62 g",
    stock: 0,
    image: "images/lavande.jpg",
    categorie: "Switches",
  },
  {
    nom: "Braise",
    prix: 9,
    type: "Clicky",
    force: "55 g",
    stock: 60,
    image: "images/braise.jpg",
    categorie: "Switches",
  },
  {
    nom: "Lave",
    prix: 39,
    matiere: "Résine",
    touches: "3 touches",
    stock: 5,
    image: "images/lave.jpg",
    categorie: "Keycaps",
  },
  {
    nom: "Abysse",
    prix: 59,
    matiere: "PBT",
    touches: "129 touches",
    stock: 12,
    image: "images/abysse.jpg",
    categorie: "Keycaps",
  },
];

const parametres = new URLSearchParams(window.location.search);
const categorieChoisie = parametres.get("categorie");
const titreRayon = document.querySelector(".titre-rayon");
if (categorieChoisie === null) {
  titreRayon.textContent = "Tous nos produits";
} else {
  titreRayon.textContent = "Nos " + categorieChoisie.toLowerCase();
}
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
