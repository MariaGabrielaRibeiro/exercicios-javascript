function aplicar(lista, fn) {
  const resultado = [];
  
  for (let i = 0; i < lista.length; i++) {
    resultado.push(fn(lista[i]));
  }
  
  return resultado;
}

// Teste 1: Multiplicar números por 10
const numeros = [ 1, 2, 3 ];
const multiplicados = aplicar(numeros, n => n * 10);
console.log(multiplicados); // Saída: [ 10, 20, 30 ]

// Teste 2: Transformar nomes em letras maiúsculas
const nomes = ["ana", "bruno", "carla"];
const maiusculos = aplicar(nomes, nome => nome.toUpperCase());
console.log(maiusculos); // Saída: ["ANA", "BRUNO", "CARLA"]
