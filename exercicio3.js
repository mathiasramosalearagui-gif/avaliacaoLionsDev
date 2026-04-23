let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let maiorNumero = numeros[0];

for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > maiorNumero) {
        maiorNumero = numeros[i];
    };
};

console.log("O maior número da lista é " + maiorNumero)