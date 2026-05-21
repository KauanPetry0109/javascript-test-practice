const { filtrarChamadosAbertos } = require('./filtrarChamadosAbertos');

// TODO: 3 testes — usar toContain (lista mista) e toEqual([]) (sem abertos / lista vazia).

test('lista mista — resultado contém o id 1 e o id 3 (usar toContain)', () => {
  const resultado = filtrarChamadosAbertos([
    { id: 1, status: "aberto" },
    { id: 2, status: "fechado" },
    { id: 3, status: "aberto" },
  ]);

  expect(resultado).toContain(1);
  expect(resultado).toContain(3);
});

test('lista só com fechados — resultado é [] (usar toEqual)', () => {
  const resultado = filtrarChamadosAbertos([
    { id: 1, status: "fechado" },
    { id: 2, status: "fechado" },
  ]);

  expect(resultado).toEqual([]);
});

test('lista vazia — resultado é [] (usar toEqual)', () => {
  expect(filtrarChamadosAbertos([])).toEqual([]);
});
