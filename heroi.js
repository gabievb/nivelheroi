// Definindo as variáveis do herói
let nomeHeroi = "Link";
let xpHeroi = 5000; // valor de experiência (XP)

// Variável para armazenar o nível do herói
let nivel = "";

// Estrutura de decisão para classificar o nível
if (xpHeroi < 1000) {
    nivel = "Ferro";
} else if (xpHeroi >= 1001 && xpHeroi <= 2000) {
    nivel = "Bronze";
} else if (xpHeroi > 200 && xpHeroi <= 5000) {
    nivel = "Prata";
} else if (xpHeroi > 5000 && xpHeroi <= 7000) {
    nivel = "Ouro";
} else if (xpHeroi > 7000 && xpHeroi <= 8000) {
    nivel = "Platina";
} else if (xpHeroi > 8000 && xpHeroi <= 9000) {
    nivel = "Ascendente";
} else if (xpHeroi > 9000 && xpHeroi <= 10000) {
    nivel = "Imortal";
} else{
    nivel = "Radiante";
}

// Exibindo a saída final
console.log(`O Herói de nome ${nomeHeroi} está no nível de ${nivel}`);