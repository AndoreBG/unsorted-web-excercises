/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

const pessoasComIdades = [
  { nome: 'Andre', idade: 20 },
  { nome: 'Leonardo', idade: 21 },
  { nome: 'Malame Amarelo', idade: 13 },
  { nome: 'Miguel', idade: 20 },
  { nome: 'Gerson Games', idade: 17 }
];

function filtrarMaioresDeIdade(listaDePessoas) {
  const maioresDeIdade = listaDePessoas.filter(function(pessoa) {
    return pessoa.idade >= 18;
  });

  return maioresDeIdade;
}

console.log(filtrarMaioresDeIdade(pessoasComIdades));