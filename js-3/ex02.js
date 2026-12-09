/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

function encontrarMaior(num) {
  let maiorNumero = num[0];

  for (let i = 1; i < num.length; i++) {
    if (num[i] > maiorNumero) {
      maiorNumero = num[i];
    }
  }

  return maiorNumero;
}

const numeros = [3, 40, 15, 8];
console.log(encontrarMaior(numeros));