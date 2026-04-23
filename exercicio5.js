let palavra = "Lions Startups";
let palavraInvertida = "";

for (let i = palavra.length - 1; i >= 0; i--) {
    let letra = palavra[i];

    palavraInvertida = palavraInvertida + letra;
};

console.log(palavraInvertida)