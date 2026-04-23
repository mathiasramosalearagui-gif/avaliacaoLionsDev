let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 3, 3, 2, 10];
let verificarNumero = {};
let repetidos = [];
let repetiu = false;

for (let i = 0; i < numeros.length; i++) {

    if (verificarNumero[numeros[i]] >= 1) {
        verificarNumero[numeros[i]]++
        repetiu = true
    } else {
        verificarNumero[numeros[i]] = 1
    };

    if (verificarNumero[numeros[i]] > 1) {
        repetidos[verificarNumero[numeros[i]]] = numeros[i]
    };
};

if (repetiu) {
    console.log("Os números repetidos são: ");
    for (let i = 0; i < repetidos.length; i++) {
        if (repetidos[i] > 1) {
            console.log(repetidos[i])
        }
    }
} else {
    console.log("Não existem números repetidos.");
};