/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

const palavraUm   = "Ovo"
const palavraDois = "Teste"

const palavraUmInvertida   = palavraUm.split("").toReversed().toString().replaceAll(",", "");
const palavraDoisInvertida = palavraDois.split("").toReversed().toString().replaceAll(",", "");

if(palavraUm.toUpperCase() == palavraUmInvertida.toUpperCase()) {
    console.log("A palavra " + palavraUm + " (" + palavraUmInvertida + ") é um palíndromo!");
} 
else {
    console.log("A palavra " + palavraUm + " (" + palavraUmInvertida + ") não é um palíndromo!");
}

if(palavraDois.toUpperCase() == palavraDoisInvertida.toUpperCase()) {
    console.log("A palavra " + palavraDois + " (" + palavraDoisInvertida + ") é um palíndromo!");
} 
else {
    console.log("A palavra " + palavraDois + " (" + palavraDoisInvertida + ") não é um palíndromo!");
}