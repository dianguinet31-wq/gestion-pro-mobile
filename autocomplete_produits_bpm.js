/* Gestion Pro Mobile - Recherche automatique des produits
   Exemple : l'utilisateur tape S, l'application affiche Sac avec son prix.
   Les 37 produits du devis BPM sont deja dedans avec leur prix unitaire.
   Tout nouveau produit enregistre une fois est memorise pour la prochaine fois.
   Installation : ajouter UNE ligne dans index.html, juste avant </body> :
   <script src="autocomplete_produits_bpm.js"></script>
   Le fichier trouve tout seul le champ produit et le champ prix unitaire. */

window.BPM_CATALOGUE = [
  {
    "id": 1,
    "categorie": "CPVC 20",
    "nom": "Barre de tuyau CPVC 20 IFANPLUS",
    "unite": "barre",
    "prix_unitaire_defaut": 3000,
    "synonymes": "barres tuyaux cpvc 20",
    "prix_modifiable": true
  },
  {
    "id": 2,
    "categorie": "CPVC 20",
    "nom": "Coude normal CPVC 20",
    "unite": "pièce",
    "prix_unitaire_defaut": 200,
    "synonymes": "coude égal cpvc 20",
    "prix_modifiable": true
  },
  {
    "id": 3,
    "categorie": "CPVC 20",
    "nom": "Coude fileté CPVC 20",
    "unite": "pièce",
    "prix_unitaire_defaut": 800,
    "synonymes": "coudes filetés cpvc 20",
    "prix_modifiable": true
  },
  {
    "id": 4,
    "categorie": "CPVC 20",
    "nom": "Té normal CPVC 20",
    "unite": "pièce",
    "prix_unitaire_defaut": 200,
    "synonymes": "tes égal cpvc 20; té égal",
    "prix_modifiable": true
  },
  {
    "id": 5,
    "categorie": "CPVC 20",
    "nom": "Té fileté CPVC 20",
    "unite": "pièce",
    "prix_unitaire_defaut": 800,
    "synonymes": "tes filetés cpvc 20; tes fillettes",
    "prix_modifiable": true
  },
  {
    "id": 6,
    "categorie": "CPVC 20",
    "nom": "Embout CPVC 20",
    "unite": "pièce",
    "prix_unitaire_defaut": 800,
    "synonymes": "embouts cpvc 20",
    "prix_modifiable": true
  },
  {
    "id": 7,
    "categorie": "CPVC 20",
    "nom": "Manchon CPVC 20",
    "unite": "pièce",
    "prix_unitaire_defaut": 200,
    "synonymes": "manchons cpvc 20",
    "prix_modifiable": true
  },
  {
    "id": 8,
    "categorie": "CPVC 20",
    "nom": "Vanne CPVC 20",
    "unite": "pièce",
    "prix_unitaire_defaut": 3000,
    "synonymes": "vannes cpvc 20",
    "prix_modifiable": true
  },
  {
    "id": 9,
    "categorie": "CPVC 20",
    "nom": "Boîte de colle CPVC 250g",
    "unite": "boîte",
    "prix_unitaire_defaut": 3000,
    "synonymes": "colle cpvc premier 250g flowguard",
    "prix_modifiable": true
  },
  {
    "id": 10,
    "categorie": "PVC 110",
    "nom": "Barre de tuyau PVC 110 RCI",
    "unite": "barre",
    "prix_unitaire_defaut": 7500,
    "synonymes": "barre pvc 110 rci sotici",
    "prix_modifiable": true
  },
  {
    "id": 11,
    "categorie": "PVC 110",
    "nom": "Coude PVC 110 90°",
    "unite": "pièce",
    "prix_unitaire_defaut": 800,
    "synonymes": "coude pvc 110 normal",
    "prix_modifiable": true
  },
  {
    "id": 12,
    "categorie": "PVC 110",
    "nom": "Coude PVC 110 45°",
    "unite": "pièce",
    "prix_unitaire_defaut": 1000,
    "synonymes": "coudes pvc 110 45",
    "prix_modifiable": true
  },
  {
    "id": 13,
    "categorie": "PVC 110",
    "nom": "Té PVC 110",
    "unite": "pièce",
    "prix_unitaire_defaut": 1200,
    "synonymes": "tes égal pvc 110; té égal 110",
    "prix_modifiable": true
  },
  {
    "id": 14,
    "categorie": "PVC 110",
    "nom": "Té culotte PVC 110",
    "unite": "pièce",
    "prix_unitaire_defaut": 1500,
    "synonymes": "tes goulettes pvc 110; té goulette 110",
    "prix_modifiable": true
  },
  {
    "id": 15,
    "categorie": "PVC 110",
    "nom": "Bouchon PVC 110",
    "unite": "pièce",
    "prix_unitaire_defaut": 800,
    "synonymes": "bouchons pvc 110",
    "prix_modifiable": true
  },
  {
    "id": 16,
    "categorie": "PVC 110",
    "nom": "Collier galvanisé 110",
    "unite": "pièce",
    "prix_unitaire_defaut": 750,
    "synonymes": "colliers galvanisé 110",
    "prix_modifiable": true
  },
  {
    "id": 17,
    "categorie": "PVC 75",
    "nom": "Barre de tuyau PVC 75 RCI",
    "unite": "barre",
    "prix_unitaire_defaut": 5000,
    "synonymes": "barres pvc 75 rci sotici",
    "prix_modifiable": true
  },
  {
    "id": 18,
    "categorie": "PVC 75",
    "nom": "Coude PVC 75 90°",
    "unite": "pièce",
    "prix_unitaire_defaut": 500,
    "synonymes": "coudes pvc 75 90",
    "prix_modifiable": true
  },
  {
    "id": 19,
    "categorie": "PVC 75",
    "nom": "Coude PVC 75 45°",
    "unite": "pièce",
    "prix_unitaire_defaut": 600,
    "synonymes": "coudes pvc 75 45",
    "prix_modifiable": true
  },
  {
    "id": 20,
    "categorie": "PVC 75",
    "nom": "Té PVC 75",
    "unite": "pièce",
    "prix_unitaire_defaut": 750,
    "synonymes": "tes pvc 75",
    "prix_modifiable": true
  },
  {
    "id": 21,
    "categorie": "PVC 75",
    "nom": "Té culotte PVC 75",
    "unite": "pièce",
    "prix_unitaire_defaut": 1000,
    "synonymes": "tes culottes 75; tes goulettes pvc 75",
    "prix_modifiable": true
  },
  {
    "id": 22,
    "categorie": "PVC 75",
    "nom": "Boîte de colle PVC 1kg",
    "unite": "boîte",
    "prix_unitaire_defaut": 3000,
    "synonymes": "colle pvc 1 kg",
    "prix_modifiable": true
  },
  {
    "id": 23,
    "categorie": "PVC 75",
    "nom": "Collier galvanisé 75",
    "unite": "pièce",
    "prix_unitaire_defaut": 500,
    "synonymes": "colliers galvanisé 75",
    "prix_modifiable": true
  },
  {
    "id": 24,
    "categorie": "PER D32",
    "nom": "Rouleau de tuyau PER D32 50m",
    "unite": "rouleau",
    "prix_unitaire_defaut": 60000,
    "synonymes": "rouleau 50m per 32",
    "prix_modifiable": true
  },
  {
    "id": 25,
    "categorie": "PER D32",
    "nom": "Coude D32",
    "unite": "pièce",
    "prix_unitaire_defaut": 1250,
    "synonymes": "coudes d32",
    "prix_modifiable": true
  },
  {
    "id": 26,
    "categorie": "PER D32",
    "nom": "Té D32",
    "unite": "pièce",
    "prix_unitaire_defaut": 2750,
    "synonymes": "tes d32",
    "prix_modifiable": true
  },
  {
    "id": 27,
    "categorie": "PER D32",
    "nom": "Raccord mixte D32",
    "unite": "pièce",
    "prix_unitaire_defaut": 1000,
    "synonymes": "raccords mixtes d32",
    "prix_modifiable": true
  },
  {
    "id": 28,
    "categorie": "PER D32",
    "nom": "Manchon D32",
    "unite": "pièce",
    "prix_unitaire_defaut": 1000,
    "synonymes": "manchons d32",
    "prix_modifiable": true
  },
  {
    "id": 29,
    "categorie": "Galvanisé et divers",
    "nom": "Réducteur galvanisé 26/20 f/f",
    "unite": "pièce",
    "prix_unitaire_defaut": 500,
    "synonymes": "réducteurs galvanisé 26/20",
    "prix_modifiable": true
  },
  {
    "id": 30,
    "categorie": "Galvanisé et divers",
    "nom": "Réducteur galvanisé 15/15 m/f",
    "unite": "pièce",
    "prix_unitaire_defaut": 150,
    "synonymes": "réducteurs galvanisé 15/15",
    "prix_modifiable": true
  },
  {
    "id": 31,
    "categorie": "Galvanisé et divers",
    "nom": "Bouchon galvanisé 15 mâle",
    "unite": "pièce",
    "prix_unitaire_defaut": 200,
    "synonymes": "bouchons 15 mâle",
    "prix_modifiable": true
  },
  {
    "id": 32,
    "categorie": "Galvanisé et divers",
    "nom": "Tuyau galvanisé 26",
    "unite": "mètre",
    "prix_unitaire_defaut": 3000,
    "synonymes": "tuyaux galvanisé 26 au mètre",
    "prix_modifiable": true
  },
  {
    "id": 33,
    "categorie": "Galvanisé et divers",
    "nom": "Coude galvanisé 26 f/f",
    "unite": "pièce",
    "prix_unitaire_defaut": 500,
    "synonymes": "coudes galvanisé 26",
    "prix_modifiable": true
  },
  {
    "id": 34,
    "categorie": "Galvanisé et divers",
    "nom": "Robinet Sanwa 26",
    "unite": "pièce",
    "prix_unitaire_defaut": 6000,
    "synonymes": "robinet sanwa 26",
    "prix_modifiable": true
  },
  {
    "id": 35,
    "categorie": "Galvanisé et divers",
    "nom": "Boîte de chevilles 12mm",
    "unite": "boîte",
    "prix_unitaire_defaut": 2000,
    "synonymes": "chevilles 12mm",
    "prix_modifiable": true
  },
  {
    "id": 36,
    "categorie": "Galvanisé et divers",
    "nom": "Rouleau de filasse",
    "unite": "rouleau",
    "prix_unitaire_defaut": 1500,
    "synonymes": "filasse",
    "prix_modifiable": true
  },
  {
    "id": 37,
    "categorie": "Galvanisé et divers",
    "nom": "Boîte de Téflon Venus",
    "unite": "boîte",
    "prix_unitaire_defaut": 1000,
    "synonymes": "téflon venus",
    "prix_modifiable": true
  }
];

function bpmNormaliser(texte) {
  return (texte || "").toString().toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function bpmProduitsMemorises() {
  try { return JSON.parse(localStorage.getItem("bpm_produits_memorises") || "[]"); }
  catch (e) { return []; }
}

function bpmTousLesProduits() {
  var memorises = bpmProduitsMemorises();
  var noms = memorises.map(function (p) { return bpmNormaliser(p.nom); });
  var catalogue = window.BPM_CATALOGUE.filter(function (p) {
    return noms.indexOf(bpmNormaliser(p.nom)) === -1;
  });
  return memorises.concat(catalogue);
}

/* Memoriser un produit et son prix unitaire pour la prochaine fois. */
function bpmMemoriserProduit(nom, prixUnitaire, unite) {
  nom = (nom || "").trim();
  prixUnitaire = Number(String(prixUnitaire || "").replace(/[^0-9.]/g, "")) || 0;
  if (!nom || prixUnitaire <= 0) return;
  var liste = bpmProduitsMemorises();
  var cle = bpmNormaliser(nom);
  var trouve = null;
  liste.forEach(function (p) { if (bpmNormaliser(p.nom) === cle) trouve = p; });
  if (trouve) {
    trouve.prix_unitaire_defaut = prixUnitaire;
    if (unite) trouve.unite = unite;
  } else {
    liste.unshift({ nom: nom, unite: unite || "pièce",
      prix_unitaire_defaut: prixUnitaire, categorie: "Mes produits", synonymes: "" });
  }
  localStorage.setItem("bpm_produits_memorises", JSON.stringify(liste));
}

/* D'abord les noms qui commencent par les lettres tapees,
   ensuite les noms qui contiennent les lettres tapees. */
function bpmChercherProduits(texte) {
  var q = bpmNormaliser(texte);
  if (!q) return [];
  var debut = [], contient = [];
  bpmTousLesProduits().forEach(function (p) {
    var nom = bpmNormaliser(p.nom);
    var synonymes = bpmNormaliser(p.synonymes || "");
    var mots = nom.split(/[^a-z0-9]+/);
    var motCommence = mots.some(function (m) { return m.indexOf(q) === 0; });
    if (nom.indexOf(q) === 0 || motCommence) debut.push(p);
    else if (nom.indexOf(q) !== -1 || synonymes.indexOf(q) !== -1) contient.push(p);
  });
  return debut.concat(contient).slice(0, 8);
}

function bpmFormaterPrix(prix) {
  return Number(prix || 0).toLocaleString("fr-FR") + " FCFA";
}

/* Brancher la recherche sur un champ produit + un champ prix. */
function bpmBrancherAutocomplete(champNom, champPrix, champUnite) {
  if (!champNom || champNom.dataset.bpmAutocomplete) return;
  champNom.dataset.bpmAutocomplete = "1";

  var zone = document.createElement("div");
  zone.style.cssText = "display:none;border:1px solid #d1d5db;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 8px 24px rgba(0,0,0,.12);margin-top:6px;position:relative;z-index:9999";
  champNom.insertAdjacentElement("afterend", zone);

  function fermer() { zone.innerHTML = ""; zone.style.display = "none"; }

  champNom.addEventListener("input", function () {
    var resultats = bpmChercherProduits(champNom.value);
    zone.innerHTML = "";
    if (!resultats.length) { fermer(); return; }
    resultats.forEach(function (p) {
      var bouton = document.createElement("button");
      bouton.type = "button";
      bouton.textContent = p.nom + "  —  " + bpmFormaterPrix(p.prix_unitaire_defaut);
      bouton.style.cssText = "display:block;width:100%;text-align:left;padding:14px;border:0;border-bottom:1px solid #e5e7eb;background:#fff;font-size:16px;cursor:pointer";
      bouton.addEventListener("click", function () {
        champNom.value = p.nom;
        if (champPrix) champPrix.value = p.prix_unitaire_defaut;
        if (champUnite) champUnite.value = p.unite || "pièce";
        fermer();
        champNom.dispatchEvent(new Event("input", { bubbles: true }));
        champNom.dispatchEvent(new Event("change", { bubbles: true }));
        if (champPrix) {
          champPrix.dispatchEvent(new Event("input", { bubbles: true }));
          champPrix.dispatchEvent(new Event("change", { bubbles: true }));
        }
      });
      zone.appendChild(bouton);
    });
    zone.style.display = "block";
  });

  /* Quand on quitte le champ, memoriser le produit et son prix. */
  champNom.addEventListener("blur", function () {
    setTimeout(function () {
      if (champPrix) bpmMemoriserProduit(champNom.value, champPrix.value,
        champUnite ? champUnite.value : "");
    }, 300);
  });

  document.addEventListener("click", function (e) {
    if (e.target !== champNom && !zone.contains(e.target)) fermer();
  });
}

/* Trouver tout seul les champs produit / prix / unite dans la page. */
function bpmTexteDuChamp(champ) {
  var texte = [champ.id, champ.name, champ.placeholder,
    champ.getAttribute("aria-label") || ""].join(" ");
  if (champ.id) {
    var label = document.querySelector('label[for="' + champ.id + '"]');
    if (label) texte += " " + label.textContent;
  }
  return bpmNormaliser(texte);
}

function bpmBrancherAutomatiquement() {
  var champs = Array.prototype.slice.call(
    document.querySelectorAll("input:not([type=hidden]):not([type=checkbox]):not([type=radio])"));
  var champProduit = null, champPrix = null, champUnite = null;
  champs.forEach(function (champ) {
    var t = bpmTexteDuChamp(champ);
    if (!champProduit && /(produit|article|designation|libelle)/.test(t)) champProduit = champ;
    else if (!champPrix && /(prix|p\.u|pu\b|tarif)/.test(t)) champPrix = champ;
    else if (!champUnite && /unite/.test(t)) champUnite = champ;
  });
  if (champProduit) bpmBrancherAutocomplete(champProduit, champPrix, champUnite);
}

document.addEventListener("DOMContentLoaded", bpmBrancherAutomatiquement);
/* Re-chercher les champs quand un formulaire s'ouvre dans l'application. */
new MutationObserver(function () { bpmBrancherAutomatiquement(); })
  .observe(document.documentElement, { childList: true, subtree: true });
