// ==========================================
// 1. Cartão de perfil
// ==========================================
const nomeEl = document.getElementById("perfil-nome");
const bioEl = document.getElementById("perfil-bio");
const divCorEl = document.getElementById("perfil-cor");

nomeEl.textContent = "Maria Gabriela";
bioEl.textContent = "Estudante de Análise e Desenvolvimento de Sistemas, focada em JavaScript e Front-end.";
divCorEl.style.backgroundColor = "#4f46e5";


// ==========================================
// 2. Semáforo de classes
// ==========================================
const pOk = document.getElementById("msg-ok");
const pAtencao = document.getElementById("msg-atencao");
const pErro = document.getElementById("msg-erro");

pOk.classList.add("ok");
pAtencao.classList.add("atencao");
pErro.classList.add("erro");


// ==========================================
// 3. Lista gerada
// ==========================================
const linguagens = ["JavaScript", "Java", "Python", "C"];
const ulLinguagens = document.getElementById("lista-linguagens");

linguagens.forEach(linguagem => {
  const li = document.createElement("li");
  li.textContent = linguagem;
  ulLinguagens.appendChild(li);
});


// ==========================================
// 4 & Desafio 🌶️ 5. Tabela de alunos + Filtro renderizado
// ==========================================
const alunos = new Array(
  { nome: "Ana", curso: "SI", media: 8.5, faltas: 2 },
  { nome: "Bruno", curso: "ADS", media: 6.0, faltas: 6 },
  { nome: "Carla", curso: "SI", media: 9.2, faltas: 0 },
  { nome: "Diego", curso: "CC", media: 5.5, faltas: 4 },
  { nome: "Elena", curso: "SI", media: 7.0, faltas: 8 }
);

function renderizarLista(listaAlunos, elementoUl) {
  elementoUl.innerHTML = "";

  listaAlunos.forEach(aluno => {
    const situacao = aluno.media >= 7 ? "Aprovado" : "Reprovado";
    const li = document.createElement("li");

    li.textContent = `${aluno.nome} — média ${aluno.media.toFixed(1)} — ${situacao}`;
    li.classList.add(aluno.media >= 7 ? "aprovado" : "reprovado");

    elementoUl.appendChild(li);
  });
}

// Renderiza a lista completa (Exercício 4)
const ulTodos = document.getElementById("lista-todos");
renderizarLista(alunos, ulTodos);

// Filtra apenas os aprovados e renderiza na segunda lista (Desafio 🌶️ 5)
const ulAprovados = document.getElementById("lista-aprovados");
const apenasAprovados = alunos.filter(aluno => aluno.media >= 7);
renderizarLista(apenasAprovados, ulAprovados);
