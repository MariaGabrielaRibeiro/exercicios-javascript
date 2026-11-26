const inputItem = document.getElementById("campo-item");
const btnAdicionar = document.getElementById("btn-adicionar");
const pAviso = document.getElementById("aviso");
const ulLista = document.getElementById("lista");

function adicionarItem() {
  const texto = inputItem.value.trim();

  if (texto === "") {
    pAviso.textContent = "Digite um texto antes de adicionar à lista.";
    return;
  }

  pAviso.textContent = "";
  const li = document.createElement("li");
  li.textContent = texto;
  ulLista.appendChild(li);

  inputItem.value = "";
  inputItem.focus();
}

btnAdicionar.addEventListener("click", adicionarItem);

inputItem.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    adicionarItem();
  }
});
