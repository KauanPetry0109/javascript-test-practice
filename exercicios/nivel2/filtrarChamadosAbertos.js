// Exercício 2.2 — filtrarChamadosAbertos
// Larissa lista os chamados que ainda esperam atendimento.
//
// TODO: implementar.
// Recebe array de { id, status } e devolve array só dos IDs com status === 'aberto'.
//
//   filtrarChamadosAbertos([
//     { id: 1, status: 'aberto' },
//     { id: 2, status: 'fechado' },
//     { id: 3, status: 'aberto' }
//   ])
//   → [1, 3]

function filtrarChamadosAbertos(chamados) {
  return chamados
    .filter((chamado) => chamado.status === "aberto")
    .map((chamado) => chamado.id);
}

module.exports = { filtrarChamadosAbertos };
