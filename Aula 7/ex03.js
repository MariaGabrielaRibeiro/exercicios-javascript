// ex03.js

function filtrar(lista, teste) {
  const resultado = [];

  for (let i = 0; i < lista.length; i++) {
    if (teste(lista[i])) {
      resultado.push(lista[i]);
    }
  }

  return resultado;
}

// Teste 1: Filtrar números pares
const numeros = new Array(1, 2, 3, 4, 5, 6);
const pares = filtrar(numeros, n => n % 2 === 0);
console.log(pares); // Saída: [ 2, 4, 6 ]

// Teste 2: Filtrar nomes com mais de 4 letras
const nomes = ["Ana", "Bruno", "Carla", "João", "Mariana"];
const nomesLongos = filtrar(nomes, nome => nome.length > 4);
console.log(nomesLongos); // Saída: [ 'Bruno', 'Carla', 'Mariana' ]
