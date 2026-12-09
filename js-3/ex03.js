/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

function inverterArray(arrayOriginal) {
  const arrayInvertido = [];

  for (let i = arrayOriginal.length - 1; i >= 0; i--) {
    arrayInvertido.push(arrayOriginal[i]);
  }

  return arrayInvertido;
}

const letras = ['a', 'b', 'c', 'd'];
console.log(inverterArray(letras));

const numeros = ['1', '2', '3', '4'];
console.log(inverterArray(numeros));