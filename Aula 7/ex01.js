const quadrado = n => n * n;

const ehMaiorDeIdade = idade => idade >= 18;

const maiorDeDois = (a, b) => (a > b ? a : b);

const apresentar = (nome, curso) => `Olá, meu nome é ${nome} e estudo ${curso}.`;

// Testes
console.log(quadrado(5)); // 25
console.log(ehMaiorDeIdade(20)); // true
console.log(maiorDeDois(10, 25)); // 25
console.log(apresentar("Maria", "Analise e Desenvolvimento de Sistemas")); // Olá, meu nome é Maria e estudo Analise e Desenvolvimento de Sistemas.
