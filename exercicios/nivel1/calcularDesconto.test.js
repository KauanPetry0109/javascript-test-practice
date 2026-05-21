const { calcularDesconto } = require("./calcularDesconto");

// TODO: implementar 3 testes usando toBe.

test("aplica 10% de desconto em compra de R$ 100 (esperado 90)", () => {
  expect(calcularDesconto(100, 0.1)).toBe(90);
});

test("aplica 50% de desconto em compra de R$ 80 (esperado 40)", () => {
  expect(calcularDesconto(80, 0.5)).toBe(40);
});

test("aplica 0% de desconto em compra de R$ 200 (esperado 200)", () => {
  expect(calcularDesconto(200, 0)).toBe(200);
});
