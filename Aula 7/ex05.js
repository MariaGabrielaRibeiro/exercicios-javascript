// ex05.js

function media(...notas) {
  if (notas.length === 0) return 0;

  let soma = 0;
  for (let i = 0; i < notas.length; i++) {
    soma += notas[i];
  }

  return soma / notas.length;
}

// Teste 1: Passando valores soltos diretamente (Rest agrupa em um array)
console.log("Média direta:", media(7, 8, 9)); // Saída: 8

// Teste 2: Usando Spread para espalhar um array existente na chamada
const minhasNotas = new Array(8.5, 9.0, 7.5, 10.0);
const resultado = media(...minhasNotas);
console.log("Média do array:", resultado); // Saída: 8.75
