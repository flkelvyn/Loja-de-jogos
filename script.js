const produtos = [
    { id: 1, nome: "GTA V", preco: 129.90, imagem: "./Imagens Produtos/GTA V.png" },
    { id: 2, nome: "Forza Horizon", preco: 249.90, imagem: "./Imagens Produtos/forza horizon.avif" },
    { id: 3, nome: "Minecraft", preco: 89.90, imagem: "./Imagens Produtos/Minecraft.png" },
    { id: 4, nome: "The Crew Motorfest", preco: 199.90, imagem: "./Imagens Produtos/The Crew Motorfest.avif" },
    { id: 5, nome: "Assetto Corsa", preco: 159.90, imagem: "./Imagens Produtos/Assetto Corsa.avif" },
    { id: 6, nome: "Euro Truck Simulator", preco: 149.90, imagem: "./Imagens Produtos/euro truck.jpg" },
    { id: 7, nome: "Flight Simulator", preco: 279.90, imagem: "./Imagens Produtos/Flight Simulator.jpg" },
    { id: 8, nome: "GTA VI", preco: 299.90, imagem: "./Imagens Produtos/gta 6.avif" }
];

// 2. Carrinho se não houver nada salvo no local
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// DOM manipulando
const vitrineEl = document.getElementById("vitrine");
const listaCarrinhoEl = document.getElementById("lista-carrinho");
const totalCarrinhoEl = document.getElementById("total-carrinho");
const avisoCarrinhoEl = document.getElementById("aviso-carrinho");
const btnFinalizarEl = document.getElementById("btn-finalizar");

const checkoutEl = document.getElementById("checkout");
const resumoCheckoutEl = document.getElementById("resumo-checkout");
const formCheckoutEl = document.getElementById("form-checkout");
const inputCepEl = document.getElementById("input-cep");
const btnBuscarCepEl = document.getElementById("btn-buscar-cep");
const feedbackCepEl = document.getElementById("feedback-cep");
const inputRuaEl = document.getElementById("input-rua");
const inputBairroEl = document.getElementById("input-bairro");
const inputCidadeUfEl = document.getElementById("input-cidade-uf");
const inputNumeroEl = document.getElementById("input-numero");

const mensagemPedidoEl = document.getElementById("mensagem-pedido");
const textoConfirmacaoEl = document.getElementById("texto-confirmacao");

// Formata número com cifrao e vírgula
function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// Salva o estado atual do carrinho 
function salvarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

// Calcula o valor total somando os preços 
function calcularTotal() {
  return carrinho.reduce((soma, item) => soma + item.preco, 0);
}

// 3. Renderiza os produtos da a vetrine  
function renderizarProdutos() {
  vitrineEl.innerHTML = "";

  produtos.forEach((produto) => {
    const card = document.createElement("article");
    card.className = "card-jogo";

    const img = document.createElement("img");
    img.src = produto.imagem;
    img.alt = produto.nome;

    const titulo = document.createElement("h3");
    titulo.textContent = produto.nome;

    const preco = document.createElement("p");
    preco.className = "preco";
    preco.textContent = formatarPreco(produto.preco);

    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = "Adicionar ao Carrinho";
    botao.addEventListener("click", () => adicionarAoCarrinho(produto.id));

    card.append(img, titulo, preco, botao);
    vitrineEl.appendChild(card);
  });
}

// Adiciona um produto ao carrinho e localizar pelo id
function adicionarAoCarrinho(idProduto) {
  const jogoEncontrado = produtos.find((item) => item.id === idProduto);
  if (!jogoEncontrado) return;

  carrinho.push(jogoEncontrado);
  salvarCarrinho();
  renderizarCarrinho();
}

// Remove um item específico
function removerDoCarrinho(indice) {
  carrinho.splice(indice, 1);
  salvarCarrinho();
  renderizarCarrinho();
}

// Atualiza lista, valor total e resumo 
function renderizarCarrinho() {
  listaCarrinhoEl.innerHTML = "";
  avisoCarrinhoEl.textContent = "";

  carrinho.forEach((item, indice) => {
    const li = document.createElement("li");
    li.className = "item-carrinho";

    const info = document.createElement("span");
    info.textContent = `${item.nome} - ${formatarPreco(item.preco)}`;

    const btnRemover = document.createElement("button");
    btnRemover.type = "button";
    btnRemover.className = "btn-remover";
    btnRemover.textContent = "Remover";
    btnRemover.addEventListener("click", () => removerDoCarrinho(indice));

    li.append(info, btnRemover);
    listaCarrinhoEl.appendChild(li);
  });

  const total = calcularTotal();
  totalCarrinhoEl.textContent = `Total: ${formatarPreco(total)}`;
  resumoCheckoutEl.textContent = `Total a pagar: ${formatarPreco(total)}`;
}