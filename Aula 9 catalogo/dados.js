// dados.js
const filmes = new Array(
  // Os 3 filmes que você escolheu:
  { titulo: "John Wick: De Volta ao Jogo", ano: 2014, genero: "Ação", nota: 8.8, emoji: "🐕" },
  { titulo: "Vingadores: Ultimato", ano: 2019, genero: "Ficção", nota: 9.2, emoji: "🧤" },
  { titulo: "Velozes e Furiosos 5: Operação Rio", ano: 2011, genero: "Ação", nota: 8.5, emoji: "🏎️" },
  
  // Filme com gênero "Terror" pedido no enunciado para teste:
  { titulo: "Invocação do Mal", ano: 2013, genero: "Terror", nota: 8.4, emoji: "👻" }
  
  // ... mantenha aqui os outros 6 filmes originais do seu arquivo para fechar os 10!
);

/*
EXPLICAÇÃO SOBRE O FILME DE "TERROR":
1. Por que aparece em "Todos" mas não tem opção no filtro?
   Porque o botão "Todos" exibe o array completo sem filtrar, mas os botões de gênero
   foram criados fixos no HTML (ou numa lista fixa de 5 gêneros) sem incluir "Terror".

2. Por que ganhou a cor cinza?
   Porque o código mapeia cores específicas apenas para os cinco gêneros conhecidos.
   Como "Terror" não tem cor cadastrada, ele recebe a cor padrão (cinza).
*/
