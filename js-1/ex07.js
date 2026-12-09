/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

const frase = "Será encontrado o maior caractére nesta frase!";
const arrayFrase = frase.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replaceAll(" ", "").split("").toSorted().toReversed();

console.log("A maior letra da frase '" + frase + "' é " + arrayFrase[0]);