const { ehMaiorDeIdade } = require("./ehMaiorDeIdade");

// TODO: implementar 3 testes usando toBe (incluir um de borda).

test("idade 25 retorna true", () => {
  expect(ehMaiorDeIdade(25)).toBe(true);
});

test("idade 17 retorna false", () => {
  expect(ehMaiorDeIdade(17)).toBe(false);
});

test("idade 18 (caso de borda) retorna true", () => {
  expect(ehMaiorDeIdade(18)).toBe(true);
});
