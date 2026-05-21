const { converterParaReal } = require("./converterParaReal");

// TODO: 2 testes assíncronos usando jest.fn().mockResolvedValue(5.20).

test("US$ 100 com cotação 5.20 resulta em R$ 520", async () => {
  const buscarCotacao = jest.fn().mockResolvedValue(5.2);

  const resultado = await converterParaReal(100, buscarCotacao);

  expect(resultado).toBe(520);
});

test("US$ 0 sempre resulta em R$ 0", async () => {
  const buscarCotacao = jest.fn().mockResolvedValue(5.2);

  const resultado = await converterParaReal(0, buscarCotacao);

  expect(resultado).toBe(0);
});
