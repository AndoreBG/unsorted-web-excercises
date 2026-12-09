/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

const palavra = "Areia"
const frase   = "Acho que será mais difícil verificar palavras com acento!"

let contadorVogais;
const arrayVogais = [
    "a", "e", "i", "o", "u", 
    "á", "é", "í", "ó", "ú", 
    "à", "è", "ì", "ò", "ù",
    "â", "ê", "î", "ô", "û", 
    "ã", "õ",  
];

const arrayPalavra = palavra.toLowerCase().split("");
const arrayFrase   = frase.toLowerCase().split("");

contadorVogais = 0;
for(let i = 0; i < arrayPalavra.length; i++) {
    for(let j = 0; j < arrayVogais.length; j++) {
        if(arrayPalavra[i] == arrayVogais[j]) {
            contadorVogais++;
        }
    }
}
console.log("A palavra '" + palavra + "' tem " + contadorVogais + " vogais!");

contadorVogais = 0;
for(let i = 0; i < arrayFrase.length; i++) {
    for(let j = 0; j < arrayVogais.length; j++) {
        if(arrayFrase[i] == arrayVogais[j]) {
            contadorVogais++;
        }
    }
}
console.log("A frase '" + frase + "' tem " + contadorVogais + " vogais!");