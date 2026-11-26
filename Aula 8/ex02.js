// ex02.js

const alunos = new Array(
  { nome: "Ana", curso: "SI", media: 8.5, faltas: 2 },
  { nome: "Bruno", curso: "ADS", media: 6.0, faltas: 6 },
  { nome: "Carla", curso: "SI", media: 9.2, faltas: 0 },
  { nome: "Diego", curso: "CC", media: 5.5, faltas: 4 },
  { nome: "Elena", curso: "SI", media: 7.0, faltas: 8 }
);

// 1. Alunos de SI
const alunosSI = alunos.filter(aluno => aluno.curso === "SI");
console.log("Alunos de SI:", alunosSI);

// 2. Aprovados (média >= 7) e com menos de 5 faltas
const aprovadosAssiduos = alunos.filter(aluno => aluno.media >= 7 && aluno.faltas < 5);
console.log("Aprovados com menos de 5 faltas:", aprovadosAssiduos);

// 3. Reprovados (lista de recuperação)
const recuperacao = alunos.filter(aluno => aluno.media < 7);
console.log("Lista de recuperação:", recuperacao);
