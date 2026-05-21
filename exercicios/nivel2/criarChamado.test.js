const { criarChamado } = require("./criarChamado");

// TODO: 3 testes — entrada ok (toEqual ignorando id via expect.objectContaining),
//                  título vazio (toThrow), título ausente (toThrow).

test("entrada válida retorna objeto com titulo, descricao e status='aberto'", () => {
  const chamado = criarChamado({
    titulo: "Impressora sem tinta",
    descricao: "Trocar cartucho do setor financeiro",
  });

  expect(chamado).toEqual(
    expect.objectContaining({
      titulo: "Impressora sem tinta",
      descricao: "Trocar cartucho do setor financeiro",
      status: "aberto",
    }),
  );
});

test("título vazio ('') lança erro", () => {
  expect(() => criarChamado({ titulo: "", descricao: "Sem acesso" })).toThrow(
    "titulo obrigatorio",
  );
});

test("título ausente (undefined) lança erro", () => {
  expect(() => criarChamado({ descricao: "Sem acesso" })).toThrow(
    "titulo obrigatorio",
  );
});
