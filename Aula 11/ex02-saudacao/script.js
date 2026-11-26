const inputNome = document.getElementById("campo-nome");
const btnSaudar = document.getElementById("btn-saudar");
const pMensagem = document.getElementById("mensagem");

function saudar() {
  const nome = inputNome.value.trim();

  if (nome === "") {
    pMensagem.textContent = "Por favor, digite seu nome antes de continuar.";
    pMensagem.className = "erro";
    return;
  }

  pMensagem.textContent = `Olá, ${nome}! Seja bem-vindo(a)!`;
  pMensagem.className = "sucesso";
  inputNome.value = "";
  inputNome.focus();
}

btnSaudar.addEventListener("click", saudar);

// Também funciona ao pressionar Enter ("Digite")
inputNome.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    saudar();
  }
});
