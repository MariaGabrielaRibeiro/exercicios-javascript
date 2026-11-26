const textarea = document.getElementById("texto");
const pContador = document.getElementById("contador");

textarea.addEventListener("input", () => {
  const total = textarea.value.length;
  pContador.textContent = `${total}/140 caracteres`;

  if (total > 140) {
    pContador.classList.add("limite-excedido");
  } else {
    pContador.classList.remove("limite-excedido");
  }
});
