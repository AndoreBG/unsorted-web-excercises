/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

const frase = "Será c0ntada a quantidade de dígit0s dessa string!"
const arrayFrase = frase.split("");

let contador = 0;
for (let i = 0; i < arrayFrase.length; i++) {
    if (arrayFrase[i] >= '0' && arrayFrase[i] <= '9') {
        contador++;
    }
}

console.log("A frase '" + frase + "' tem " + contador + " digitos!");