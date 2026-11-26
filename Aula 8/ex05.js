// ex05.js

const alunos = new Array(
  { nome: "Elena", curso: "SI", media: 7.0, faltas: 8 },
  { nome: "Bruno", curso: "ADS", media: 6.0, faltas: 6 },
  { nome: "Carla", curso: "SI", media: 9.2, faltas: 0 },
  { nome: "Diego", curso: "CC", media: 5.5, faltas: 4 },
  { nome: "Ana", curso: "SI", media: 8.5, faltas: 2 }
);

// 1. Média geral apenas dos alunos de SI (filter -> reduce)
const alunosSI = alunos.filter(aluno => aluno.curso === "SI");
const mediaSI = alunosSI.reduce((acc, aluno) => acc + aluno.media, 0) / alunosSI.length;
console.log("Média geral de SI:", mediaSI.toFixed(2));

// 2. Nomes dos aprovados em ordem alfabética (filter -> map -> sort)
const nomesAprovadosOrdenados = alunos
  .filter(aluno => aluno.media >= 7)
  .map(aluno => aluno.nome)
  .sort((a, b) => a.localeCompare(b));

console.log("Aprovados em ordem alfabética:", nomesAprovadosOrdenados);
