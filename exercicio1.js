let numeros = [1, 2, 3, 4, 5];
let somaTotal = 0;
let media = 0;

for (let i = 0; i < numeros.length; i++) {
    somaTotal = somaTotal + numeros[i];
};

media = somaTotal / numeros.length;

console.log("A média é " + media)