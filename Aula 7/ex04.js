// ex04.js

function calculadora(a, b, operacao) {
  return operacao(a, b);
}

// Testes passando arrow functions diretamente como callback
const soma = calculadora(10, 5, (x, y) => x + y);
console.log("Soma:", soma); // Saída: 15

const subtracao = calculadora(10, 5, (x, y) => x - y);
console.log("Subtração:", subtracao); // Saída: 5

const multiplicacao = calculadora(10, 5, (x, y) => x * y);
console.log("Multiplicação:", multiplicacao); // Saída: 50

const divisao = calculadora(10, 5, (x, y) => y !== 0 ? x / y : "Erro: divisão por zero");
console.log("Divisão:", divisao); // Saída: 2
