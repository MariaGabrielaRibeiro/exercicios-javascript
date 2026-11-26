// ex04.js

const alunos = new Array(
  { nome: "Ana", curso: "SI", media: 8.5, faltas: 2 },
  { nome: "Bruno", curso: "ADS", media: 6.0, faltas: 6 },
  { nome: "Carla", curso: "SI", media: 9.2, faltas: 0 },
  { nome: "Diego", curso: "CC", media: 5.5, faltas: 4 },
  { nome: "Elena", curso: "SI", media: 7.0, faltas: 8 }
);

// 1. Média geral da turma
const somaMedias = alunos.reduce((acc, aluno) => acc + aluno.media, 0);
const mediaGeral = somaMedias / alunos.length;
console.log("Média geral da turma:", mediaGeral.toFixed(2));

// 2. Total de faltas
const totalFaltas = alunos.reduce((acc, aluno) => acc + aluno.faltas, 0);
console.log("Total de faltas:", totalFaltas);

// 3. Aluno com a maior média (comparando acc e atual)
const melhorAluno = alunos.reduce((acc, atual) => {
  return atual.media > acc.media ? atual : acc;
});
console.log("Aluno com maior média:", melhorAluno);
