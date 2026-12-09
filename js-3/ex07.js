/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

function dobrarNumeros(num) {
  const numerosDobrados = num.map(function(num) {
    return num * 2;
  });

  return numerosDobrados;
}

const numeros = [1, 2, 3, 4];
console.log(dobrarNumeros(numeros));