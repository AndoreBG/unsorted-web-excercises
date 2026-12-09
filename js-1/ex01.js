/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

let contadorA = 0;
let frase = "Quantas letras 'A' tem nessa frase?" 

const arrayFrase = frase.toUpperCase().split("");

for (let i = 0; i < arrayFrase.length; i++) {
    if(arrayFrase[i] == 'A') {
        contadorA++;
    }
}

console.log("A frase: " + frase + "\nTem " + contadorA + " letras 'A'");

// =====================================================================================================
console.log();
// =====================================================================================================

contadorA = 0;
frase = "Um poste elétrico!" 
const arrayFraseDois = frase.toUpperCase().split("");

for (let i = 0; i < arrayFraseDois.length; i++) {
    if(arrayFraseDois[i] == 'A') {
        contadorA++;
    }
}

console.log("A frase: " + frase + "\nTem " + contadorA + " letras 'A'");
