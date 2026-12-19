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