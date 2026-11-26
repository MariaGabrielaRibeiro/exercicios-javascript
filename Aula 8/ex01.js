// ex01.js

const alunos = new Array(
  { nome: "Ana", curso: "SI", media: 8.5, faltas: 2 },
  { nome: "Bruno", curso: "ADS", media: 6.0, faltas: 6 },
  { nome: "Carla", curso: "SI", media: 9.2, faltas: 0 },
  { nome: "Diego", curso: "CC", media: 5.5, faltas: 4 },
  { nome: "Elena", curso: "SI", media: 7.0, faltas: 8 }
);

// 1. Array de strings "Nome (CURSO)"
const nomesECursos = alunos.map(aluno => `${aluno.nome} (${aluno.curso})`);
console.log("Nomes e Cursos:", nomesECursos);

// 2. Array de objetos { nome, situacao }
const situacoes = alunos.map(aluno => ({
  nome: aluno.nome,
  situacao: aluno.media >= 7 ? "Aprovado" : "Reprovado"
}));
console.log("Situações:", situacoes);
