// 🔒 Login simples
function fazerLogin() {
  const user = document.getElementById('user').value;
  const pass = document.getElementById('pass').value;

  if (user === 'demo' && pass === '123') {
    alert("Login bem-sucedido!");
    window.location.href = 'index.html';
  } else {
    alert("Usuário ou senha incorretos.");
  }
}

// 📚 Catálogo com 20 livros fictícios
const livros = [
  { titulo: "A Máquina do Tempo", autor: "H. G. Wells", genero: "Ficção", preco: "R$29,90" },
  { titulo: "Caminhos da Alma", autor: "Ana Luz", genero: "Autoajuda", preco: "R$24,90" },
  { titulo: "Código do Dragão", autor: "Lucas Fang", genero: "Fantasia", preco: "R$39,90" },
  { titulo: "O Último Códice", autor: "Márcio Tavares", genero: "Suspense", preco: "R$34,90" },
  { titulo: "Luz & Sombras", autor: "Bruna Costa", genero: "Romance", preco: "R$27,90" },
  { titulo: "O Guardião de Éter", autor: "Felipe Araújo", genero: "Fantasia", preco: "R$42,00" },
  { titulo: "As Crônicas de Orion", autor: "D. M. Silva", genero: "Sci-Fi", preco: "R$36,50" },
  { titulo: "Fragmentos de Mim", autor: "Juliana Lopes", genero: "Drama", preco: "R$22,90" },
  { titulo: "A Fórmula da Coragem", autor: "Eduardo Mota", genero: "Motivacional", preco: "R$31,00" },
  { titulo: "Labirinto de Vozes", autor: "Tássia Reis", genero: "Terror", preco: "R$28,75" },
  { titulo: "O Círculo do Vento", autor: "Pedro S. Lima", genero: "Aventura", preco: "R$29,50" },
  { titulo: "Versos Perdidos", autor: "Clara Moura", genero: "Poesia", preco: "R$19,90" },
  { titulo: "A Última Luz do Sol", autor: "Carlos Freitas", genero: "Romance histórico", preco: "R$33,20" },
  { titulo: "Planeta Zerus", autor: "Rafael Matos", genero: "Sci-Fi", preco: "R$37,60" },
  { titulo: "Entre Dois Mundos", autor: "Bianca Torres", genero: "Fantasia", preco: "R$40,00" },
  { titulo: "O Mestre das Runas", autor: "Renan Soares", genero: "Aventura", preco: "R$35,00" },
  { titulo: "Em Nome da Fé", autor: "Paulo André", genero: "Suspense religioso", preco: "R$39,00" },
  { titulo: "Sob o Céu Vermelho", autor: "Larissa Gomes", genero: "Drama", preco: "R$25,90" },
  { titulo: "O Espelho da Verdade", autor: "Viviane Rocha", genero: "Mistério", preco: "R$32,00" },
  { titulo: "O Código da Liberdade", autor: "Rodrigo Salém", genero: "Autoajuda", preco: "R$26,40" }
];

// 🖼️ Renderiza livros na tela
function carregarCatalogo(lista = livros) {
  const listaContainer = document.getElementById('lista-livros');
  if (!listaContainer) return;
  listaContainer.innerHTML = "";

  lista.forEach(l => {
    const div = document.createElement('div');
    div.classList.add("livro-card");
    div.innerHTML = `
      <h3>${l.titulo}</h3>
      <p><strong>Autor:</strong> ${l.autor}</p>
      <p><strong>Gênero:</strong> ${l.genero}</p>
      <p><strong>Preço:</strong> ${l.preco}</p>
      <button onclick="comprarLivro('${l.titulo}')">Comprar</button>
    `;
    listaContainer.appendChild(div);
  });
}

// 🔍 Filtra livros por título
function filtrarLivros() {
  const termo = document.getElementById('buscar').value.toLowerCase();
  const resultados = livros.filter(l => l.titulo.toLowerCase().includes(termo));
  carregarCatalogo(resultados);
}

// 🛒 Armazena o livro selecionado
function comprarLivro(titulo) {
  localStorage.setItem("livroEscolhido", titulo);
  window.location.href = "compra.html";
}

// ✅ Mostra nome do livro na página de compra
function confirmarCompra() {
  const livro = localStorage.getItem("livroEscolhido") || "Livro não identificado";
  alert(`Obrigado por comprar "${livro}"! 📚`);
}

// 🚀 Carregamento automático
window.onload = function () {
  // Carrega catálogo ao abrir catalogo.html
  if (document.getElementById('lista-livros')) {
    carregarCatalogo();
  }

  // Atualiza compra.html com nome do livro
  if (document.getElementById('resumo-compra')) {
    const livro = localStorage.getItem("livroEscolhido") || "Nenhum livro selecionado";
    document.getElementById('resumo-compra').innerText = `Livro: ${livro}`;
  }
};
