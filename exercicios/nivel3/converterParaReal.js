// Exercício 3.2 — converterParaReal
// Carlos testa o conversor de moedas sem chamar a API do Banco Central.
//
// Recebe (valorUsd, buscarCotacao) onde buscarCotacao é uma função async
// que retorna a cotação atual do dólar em reais.
//
//   await converterParaReal(100, buscarCotacao)  → 520  (se cotação for 5.20)

async function converterParaReal(valorUsd, buscarCotacao) {
  const cotacao = await buscarCotacao();
  return valorUsd * cotacao;
}

module.exports = { converterParaReal };
