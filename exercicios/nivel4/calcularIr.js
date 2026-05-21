// Exercício 4.2 — calcularIr
// Ana mede cobertura da calculadora de IR simplificada.
//
// TODO: implementar.
// Faixas:
//   salário <= 2000           → isento (imposto = 0)
//   2001 <= salário <= 4000   → 15% sobre o que excede 2000
//   salário > 4000            → 15% × 2000 + 27.5% × (salário - 4000)
//
// Meta: 100% de cobertura de branches usando npx jest --coverage.

function calcularIr(salario) {
  if (salario <= 2000) {
    return 0;
  }

  if (salario <= 4000) {
    return (salario - 2000) * 0.15;
  }

  return 2000 * 0.15 + (salario - 4000) * 0.275;
}

module.exports = { calcularIr };
