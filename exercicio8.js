let palavra = "lions startups";
let contagemLetras = {};

for (let i = 0; i < palavra.length; i++) {
    if (contagemLetras[palavra[i]] >= 1) {
        contagemLetras[palavra[i]]++
    } else {
        contagemLetras[palavra[i]] = 1
    }
}

console.log(contagemLetras)