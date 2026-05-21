const { validarEmail } = require('./validarEmail');

// TODO: 4 testes usando toEqual para comparar os objetos retornados.

test("'ana@exemplo.com' retorna { ok: true }", () => {
  expect(validarEmail("ana@exemplo.com")).toEqual({ ok: true });
});

test("'ana.exemplo.com' (sem arroba) retorna { ok: false, razao: 'sem-arroba' }", () => {
  expect(validarEmail("ana.exemplo.com")).toEqual({
    ok: false,
    razao: "sem-arroba",
  });
});

test("'ana@exemplo' (sem ponto) retorna { ok: false, razao: 'sem-ponto' }", () => {
  expect(validarEmail("ana@exemplo")).toEqual({
    ok: false,
    razao: "sem-ponto",
  });
});

test("'bruno@empresa.com.br' retorna { ok: true }", () => {
  expect(validarEmail("bruno@empresa.com.br")).toEqual({ ok: true });
});
