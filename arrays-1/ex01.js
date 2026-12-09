/*
4º Semestre de Jogos Digitais - Noturno, Primeira turma de 2024
André Bolandim Gorzoni, RA 0040962413010
Miguel Arcanjo Pellizzari Baldo, RA 0040962413035
Leonardo Trevisan, RA 0040962413049
*/

const produtos = [
  { nome: 'Banana', preco: 10.50, quantidade: 10 },
  { nome: 'Abacaxi', preco: 15.00, quantidade: 2 },
  { nome: 'Tomate', preco: 11.00, quantidade: 7 }
];

function calcularTotalDaCompra(listaDeProdutos) {
  const totaisPorProduto = listaDeProdutos.map(function(produto) {
    return produto.preco * produto.quantidade;
  });
  const valorTotal = totaisPorProduto.reduce(function(acumulador, totalAtual) {
    return acumulador + totalAtual;
  }, 0);

  return valorTotal;
}

console.log(calcularTotalDaCompra(produtos));