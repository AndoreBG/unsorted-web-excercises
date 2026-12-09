/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

function removerDuplicados(num) {
  const resultado = [];

  for (let i = 0; i < num.length; i++) {
    const numAtual = num[i];
    if (!resultado.includes(numAtual)) {
      resultado.push(numAtual);
    }
  }

  return resultado;
}

const numeros = [1, 2, 5, 2, 1, 8, 5];
console.log(removerDuplicados(numeros));