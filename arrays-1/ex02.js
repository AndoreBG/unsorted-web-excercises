/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

const alunos = [
  { nome: 'Andre', nota: 8.5 },
  { nome: 'Samuel', nota: 6.0 },
  { nome: 'Leonardo', nota: 9.0 },
  { nome: 'Miguel', nota: 7.0 }
];

function getNomesDosAprovados(listaDeAlunos) {
  const alunosAprovados = listaDeAlunos.filter(function(aluno) {
    return aluno.nota >= 7;
  });
  const nomesDosAprovados = alunosAprovados.map(function(alunoAprovado) {
    return alunoAprovado.nome;
  });

  return nomesDosAprovados;
}

console.log(getNomesDosAprovados(alunos));