let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let somaTotal = 0;

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i]%2===0) {
        somaTotal = somaTotal + numeros[i];
    };
};

console.log("A soma dos pares é " + somaTotal);