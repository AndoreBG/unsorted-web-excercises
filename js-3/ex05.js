/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

const pessoas = [
  { nome: 'Andre', idade: 20 },
  { nome: 'Leonardo', idade: 21 },
  { nome: 'Miguel', idade: 20 }
];

// A função que ordena
function ordenarPorIdade(listaDePessoas) {
  listaDePessoas.sort(function(pessoaA, pessoaB) {
    return pessoaA.idade - pessoaB.idade;
  });
  return listaDePessoas;
}

console.log(ordenarPorIdade(pessoas));