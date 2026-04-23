let numeros = [2, 5, 1, 7, 12, 10];
let maiorNumero = numeros[0];
let menorNumero = numeros[0];

for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > maiorNumero) {
        maiorNumero = numeros[i];
    };
};
console.log("O maior número é " + maiorNumero)

for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] < menorNumero) {
        menorNumero = numeros[i];
    };
};
console.log("O menor número é " + menorNumero)

let diferenca = maiorNumero - menorNumero;

console.log("A diferença entre os dois é " + diferenca)