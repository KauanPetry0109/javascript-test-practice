// Exercício 2.1 — validarEmail
// Patrícia filtra e-mails inválidos antes do disparo da newsletter.
//
// TODO: implementar.
// Retorno esperado:
//   válido            → { ok: true }
//   sem '@'           → { ok: false, razao: 'sem-arroba' }
//   sem '.' no domínio → { ok: false, razao: 'sem-ponto' }

function validarEmail(email) {
  if (!email.includes("@")) {
    return { ok: false, razao: "sem-arroba" };
  }

  const dominio = email.split("@")[1];

  if (!dominio.includes(".")) {
    return { ok: false, razao: "sem-ponto" };
  }

  return { ok: true };
}

module.exports = { validarEmail };
