/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

const frase = "Essa string será invertida!"
const arrayFraseNormal = frase.split("");

let fraseInvertida = arrayFraseNormal.toReversed().toString().replaceAll(",", "");;

// for(let i = arrayFraseNormal.length; i > -1; i--) {
//     arrayFraseInvertida.push(arrayFraseNormal[i]);
// }

console.log("A frase normal é: " + frase + "\nA frase invertida é: " + fraseInvertida);