// Exercício 3.1 — notificarCliente
// Rafael testa o disparo de SMS sem mandar SMS real.
//
// TODO: implementar.
// A função recebe { telefone, mensagem, enviarSms } onde enviarSms é uma função.
// - Se telefone for vazio/ausente: NÃO chamar enviarSms (retornar { ok: false }).
// - Se telefone for válido: chamar enviarSms({ telefone, mensagem }) e retornar { ok: true }.

function notificarCliente({ telefone, mensagem, enviarSms }) {
  if (!telefone) {
    return { ok: false };
  }

  enviarSms({ telefone, mensagem });
  return { ok: true };
}

module.exports = { notificarCliente };
