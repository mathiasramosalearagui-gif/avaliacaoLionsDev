let palavra = "Lions Startups";
let contador = 0;

for (let i = 0; i < palavra.length; i++) {
    let letra = palavra[i].toLowerCase();
    if (
        letra === "a" ||
        letra === "e" ||
        letra === "i" ||
        letra === "o" ||
        letra === "u"
    ) {
        contador++
    };
};

console.log("Ao todo, foram encontrados " + contador + " vogais");