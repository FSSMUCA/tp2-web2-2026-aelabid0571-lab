let nom = null;
let age = 0;
let ville = "";
let score = undefined;
let actif = false;

let variables = [
    ["nom", nom],
    ["age", age],
    ["ville", ville],
    ["score", score],
    ["actif", actif]
];

console.log("Partie A");
for (let i = 0; i < variables.length; i++) {
    let nomVar = variables[i][0];
    let val = variables[i][1];

    console.log(nomVar + " ?? \"valeur par défaut\" -> " + (val ?? "valeur par défaut"));
}

console.log("\nPartie B");
for (let i = 0; i < variables.length; i++) {
    let nomVar = variables[i][0];
    let val = variables[i][1];

    console.log(nomVar + " || \"valeur par défaut\" -> " + (val || "valeur par défaut"));
}

console.log("\nPartie C");
for (let i = 0; i < variables.length; i++) {
    let nomVar = variables[i][0];
    let val = variables[i][1];

    let r1 = val ?? "valeur par défaut";
    let r2 = val || "valeur par défaut";

    if (r1 === r2) {
        console.log(nomVar + " : ?? et || -> même résultat");
    } else {
        console.log(nomVar + " : ?? et || -> résultat différent");
    }
}