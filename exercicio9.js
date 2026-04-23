let palavra = "Arara";
let palavraInvertida = "";

for (let i = palavra.length - 1; i >= 0; i--) {
    palavraInvertida = palavraInvertida + palavra[i].toLowerCase();
};

palavra = palavra.toLowerCase()

if (palavraInvertida === palavra) {
    console.log("É um palíndromo");
} else {
    console.log("Não é um palíndromo");
};