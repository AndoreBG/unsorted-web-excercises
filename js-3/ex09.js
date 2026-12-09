/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

function calcularMedia(num) {
  const somaTotal = num.reduce(function(acumulador, numeroAtual) {
    return acumulador + numeroAtual;
  }, 0);

  const media = somaTotal / num.length;
  return media;
}

const notasUm = [10, 8, 6, 9];
console.log(calcularMedia(notasUm));

const notasDois = [5, 8, 2, 4];
console.log(calcularMedia(notasDois));