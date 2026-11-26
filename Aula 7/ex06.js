// ex06.js

// ==========================================
// CENÁRIO 1: Atribuição direta (const b = a)
// ==========================================
const a1 = new Array(10, 20, 30);
const b1 = a1;

b1.push(40); // Alterando apenas b1

console.log("Cenário 1 - a1:", a1); // Saída: [ 10, 20, 30, 40 ]
console.log("Cenário 1 - b1:", b1); // Saída: [ 10, 20, 30, 40 ]

/*
EXPLICAÇÃO CENÁRIO 1:
Arrays em JavaScript são tipos de referência. Quando fazemos "const b1 = a1",
não estamos criando um novo array, mas sim copiando o endereço de memória.
Como a1 e b1 apontam para o exato mesmo lugar na memória, qualquer alteração
feita em b1 também afeta a1.
*/


// ==========================================
// CENÁRIO 2: Cópia com Spread (const b = [...a])
// ==========================================
const a2 = new Array(10, 20, 30);
const b2 = [...a2];

b2.push(40); // Alterando apenas b2

console.log("\nCenário 2 - a2:", a2); // Saída: [ 10, 20, 30 ]
console.log("Cenário 2 - b2:", b2); // Saída: [ 10, 20, 30, 40 ]

/*
EXPLICAÇÃO CENÁRIO 2:
O operador spread ([...a2]) espalha os elementos dentro de um NOVO array na memória.
Assim, b2 ganha uma referência independente. Alterar b2 não modifica o array
original a2, mantendo os dados originais intactos (imutabilidade).
*/
