// ex06.js

const alunos = new Array(
  { nome: "Ana", curso: "SI", media: 8.5, faltas: 2 },
  { nome: "Bruno", curso: "ADS", media: 6.0, faltas: 6 },
  { nome: "Carla", curso: "SI", media: 9.2, faltas: 0 },
  { nome: "Diego", curso: "CC", media: 5.5, faltas: 4 },
  { nome: "Elena", curso: "SI", media: 7.0, faltas: 8 }
);

const boletim = alunos
  .map(aluno => {
    const situacao = aluno.media >= 7 ? "Aprovado" : "Reprovado";
    return `${aluno.nome} — média ${aluno.media.toFixed(1)} — ${situacao}`;
  })
  .join("\n");

console.log(boletim);
