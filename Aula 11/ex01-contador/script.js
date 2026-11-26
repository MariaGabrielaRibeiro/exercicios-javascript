let contador = 0;

const visor = document.getElementById("valor");
const btnMais = document.getElementById("btn-mais");
const btnMenos = document.getElementById("btn-menos");
const btnZerar = document.getElementById("btn-zerar");

function atualizarTela() {
  visor.textContent = contador;
  if (contador < 0) {
    visor.classList.add("negativo");
  } else {
    visor.classList.remove("negativo");
  }
}

btnMais.addEventListener("click", () => {
  contador++;
  atualizarTela();
});

btnMenos.addEventListener("click", () => {
  contador--;
  atualizarTela();
});

btnZerar.addEventListener("click", () => {
  contador = 0;
  atualizarTela();
});
