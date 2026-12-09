/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

const transacoes = [
  { tipo: 'entrada', valor: 1000 },
  { tipo: 'saida', valor: 300 },
  { tipo: 'entrada', valor: 500 },
  { tipo: 'saida', valor: 150 },
  { tipo: 'entrada', valor: 200 }
];

function calcularTotalDeEntradas(listaDeTransacoes) {
  const transacoesDeEntrada = listaDeTransacoes.filter(function(transacao) {
    return transacao.tipo === 'entrada';
  });
  const valoresDeEntrada = transacoesDeEntrada.map(function(transacao) {
    return transacao.valor;
  });
  const totalDeEntradas = valoresDeEntrada.reduce(function(soma, valorAtual) {
    return soma + valorAtual;
  }, 0);

  return totalDeEntradas;
}

console.log(calcularTotalDeEntradas(transacoes));