// 1. Crée une interface `Montre` avec :
//    - id : number (readonly)
//    - nom : string
//    - marque : string
//    - prix : number
//    - disponible : boolean
//    - description : string (optionnel)

// 2. Crée un type `Categorie` qui accepte uniquement :
//    "homme" | "femme" | "unisexe"

// 3. Étends l'interface Montre en une interface MontreComplete
//    qui ajoute : categorie (de type Categorie) et stock : number

// 4. Crée une fonction `afficherMontre` qui :
//    - prend une MontreComplete en paramètre
//    - retourne une string formatée :
//      "[marque] - [nom] | [prix] FCFA | Stock: [stock]"

// 5. Crée un tableau de 2 MontreComplete et appelle
//    afficherMontre sur chacune

interface Montre {
  readonly id: number;
  nom: string;
  marque: string;
  prix: number;
  disponible: boolean;
  description?: string;
}

type Categorie = "homme" | "femme" | "unisexe";

interface MontreComplete extends Montre {
  categorie: Categorie;
  stock: number;
}

function afficherMontre(montre: MontreComplete): string {
  return `${montre.marque} - ${montre.nom} | ${montre.prix} FCFA | Stock: ${montre.stock}`;
}

const montres: MontreComplete[] = [
  {
    id: 1,
    nom: "Classic",
    marque: "Rolex",
    prix: 5000,
    disponible: true,
    categorie: "homme",
    stock: 10
  },
  {
    id: 2,
    nom: "Datejust",
    marque: "Rolex",
    prix: 7000,
    disponible: true,
    categorie: "femme",
    stock: 5
  }
];

montres.forEach(montre => {
  console.log(afficherMontre(montre));
});