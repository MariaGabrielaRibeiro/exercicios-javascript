const input1 = document.getElementById("nota1");
const input2 = document.getElementById("nota2");
const input3 = document.getElementById("nota3");
const btnCalcular = document.getElementById("btn-calcular");
const pResultado = document.getElementById("resultado");

btnCalcular.addEventListener("click", () => {
  const v1 = input1.value.trim();
  const v2 = input2.value.trim();
  const v3 = input3.value.trim();

  if (v1 === "" || v2 === "" || v3 === "") {
    pResultado.textContent = "Preencha todas as três notas.";
    pResultado.className = "reprovado";
    return;
  }

  const n1 = Number(v1);
  const n2 = Number(v2);
  const n3 = Number(v3);

  if (Number.isNaN(n1) || Number.isNaN(n2) || Number.isNaN(n3)) {
    pResultado.textContent = "Insira apenas valores numéricos válidos.";
    pResultado.className = "reprovado";
    return;
  }

  const media = (n1 + n2 + n3) / 3;
  const aprovado = media >= 7;

  pResultado.textContent = `Média: ${media.toFixed(1)} — ${aprovado ? "Aprovado" : "Reprovado"}`;
  pResultado.className = aprovado ? "aprovado" : "reprovado";
});
