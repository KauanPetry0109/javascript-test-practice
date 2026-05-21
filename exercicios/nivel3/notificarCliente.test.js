const { notificarCliente } = require("./notificarCliente");

// TODO: 3 testes usando jest.fn().
//   - enviarSms foi chamado 1 vez (toHaveBeenCalledTimes(1))
//   - enviarSms recebeu telefone e mensagem corretos (toHaveBeenCalledWith)
//   - telefone vazio → enviarSms NÃO foi chamado (not.toHaveBeenCalled)

test("com telefone válido, enviarSms é chamado uma vez", () => {
  const enviarSms = jest.fn();

  notificarCliente({
    telefone: "47999990000",
    mensagem: "Chamado atualizado",
    enviarSms,
  });

  expect(enviarSms).toHaveBeenCalledTimes(1);
});

test("com telefone válido, enviarSms recebe { telefone, mensagem } corretos", () => {
  const enviarSms = jest.fn();

  notificarCliente({
    telefone: "47999990000",
    mensagem: "Chamado atualizado",
    enviarSms,
  });

  expect(enviarSms).toHaveBeenCalledWith({
    telefone: "47999990000",
    mensagem: "Chamado atualizado",
  });
});

test("com telefone vazio, enviarSms NÃO é chamado", () => {
  const enviarSms = jest.fn();

  const resultado = notificarCliente({
    telefone: "",
    mensagem: "Chamado atualizado",
    enviarSms,
  });

  expect(resultado).toEqual({ ok: false });
  expect(enviarSms).not.toHaveBeenCalled();
});
