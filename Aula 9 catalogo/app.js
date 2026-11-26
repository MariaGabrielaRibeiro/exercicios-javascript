/*
ERRO AO INVERTER OS SCRIPTS NO INDEX.HTML:
Uncaught ReferenceError: filmes is not defined
Linha apontada no Console: app.js:68 (onde 'filmes' é usado pela primeira vez)
Motivo: O app.js tentou acessar a constante 'filmes' antes do arquivo dados.js ser carregado.
*/

// ==========================================
// PARTE 1: Lógica pura (Bloco 2)
// ==========================================

function filmesDoGenero(lista, genero) {
  if (genero === "Todos") return lista;
  return lista.filter(filme => filme.genero === genero);
}

function melhorFilme(lista) {
  return lista.reduce((melhor, atual) => (atual.nota > melhor.nota ? atual : melhor));
}

// Desafio 🌶️: Devolve os filmes de uma década (ex: 1990 -> 1990 a 1999)
function filmesDaDecada(lista, decada) {
  return lista.filter(filme => filme.ano >= decada && filme.ano < decada + 10);
}

// ==========================================
// PARTE 2: Manipulação da página (DOM)
// ==========================================

const containerFilmes = document.getElementById("lista-filmes");
const selectGenero = document.getElementById("filtro-genero");
const textoEstatisticas = document.getElementById("estatisticas");
const spanQueroVer = document.getElementById("contador-quero-ver");

let totalQueroVer = 0;

function mostrarFilmes(lista) {
  containerFilmes.innerHTML = "";

  lista.forEach(filme => {
    const card = document.createElement("article");
    card.className = `cartao genero-${filme.genero}`;

    card.innerHTML = `
      <h3>${filme.emoji} ${filme.titulo} (${filme.ano})</h3>
      <span class="tag-genero">${filme.genero}</span>
      <p>⭐ Nota: <strong>${filme.nota.toFixed(1)}</strong></p>
      <button class="btn-quero">+ Quero ver</button>
    `;

    const botao = card.querySelector(".btn-quero");
    botao.addEventListener("click", () => {
      botao.classList.toggle("marcado");
      if (botao.classList.contains("marcado")) {
        botao.textContent = "✓ Na lista";
        totalQueroVer++;
      } else {
        botao.textContent = "+ Quero ver";
        totalQueroVer--;
      }
      spanQueroVer.textContent = totalQueroVer;
    });

    containerFilmes.appendChild(card);
  });

  atualizarEstatisticas(lista);
}

function atualizarEstatisticas(lista) {
  if (lista.length === 0) {
    textoEstatisticas.textContent = "Nenhum filme encontrado.";
    return;
  }
  const soma = lista.reduce((acc, f) => acc + f.nota, 0);
  const media = (soma / lista.length).toFixed(2);
  const melhor = melhorFilme(lista);
  textoEstatisticas.textContent = `Exibindo ${lista.length} filmes | Média: ${media} | Melhor: ${melhor.titulo} (${melhor.nota})`;
}

selectGenero.addEventListener("change", () => {
  const filtrados = filmesDoGenero(filmes, selectGenero.value);
  mostrarFilmes(filtrados);
});

// Inicializa a página mostrando todos os filmes
mostrarFilmes(filmes);
