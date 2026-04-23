let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let contador = 0;

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
        contador++;
    };
};

console.log("Ao todo, são " + contador + " números pares.")