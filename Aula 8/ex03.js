// ex03.js

const alunos = new Array(
  { nome: "Ana", curso: "SI", media: 8.5, faltas: 2 },
  { nome: "Bruno", curso: "ADS", media: 6.0, faltas: 6 },
  { nome: "Carla", curso: "SI", media: 9.2, faltas: 0 },
  { nome: "Diego", curso: "CC", media: 5.5, faltas: 4 },
  { nome: "Elena", curso: "SI", media: 7.0, faltas: 8 }
);

// 1. Encontrar a Carla
const carla = alunos.find(aluno => aluno.nome === "Carla");
console.log("Aluna encontrada:", carla);

// 2. Verificar se existe alguém com zero faltas
const temZeroFaltas = alunos.some(aluno => aluno.faltas === 0);
console.log("Existe alguém com zero faltas?", temZeroFaltas);

// 3. Verificar se todos têm média >= 4
const todosAcimaDeQuatro = alunos.every(aluno => aluno.media >= 4);
console.log("Todos têm média >= 4?", todosAcimaDeQuatro);
