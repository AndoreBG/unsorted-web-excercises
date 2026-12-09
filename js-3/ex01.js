/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

function somarArray(num) {
  let soma = 0;

  for (let i = 0; i < num.length; i++) {
    soma = soma + num[i];
  }

  return soma;
}

const numeros = [10, 5, 20];
console.log(somarArray(numeros));