// ===== CONFIGURAÇÃO =====
// Troque pelo WhatsApp da sua loja (código do país + DDD + número, sem espaços)
const WHATSAPP = '5518999999999';

// ===== CARDÁPIO =====
// Para adicionar um produto, copie uma linha e mude os dados
const produtos = [
  { id: 1,  nome: 'X-Burger',        desc: 'Pão, hambúrguer 150g, queijo, alface e tomate.',     preco: 22.90, cat: 'lanches',    emoji: '🍔' },
  { id: 2,  nome: 'X-Bacon',         desc: 'Hambúrguer 150g, queijo, muito bacon e maionese.',   preco: 27.90, cat: 'lanches',    emoji: '🥓' },
  { id: 3,  nome: 'Cachorro-Quente', desc: 'Duas salsichas, purê, batata palha e molho.',        preco: 16.90, cat: 'lanches',    emoji: '🌭' },
  { id: 4,  nome: 'Pizza Calabresa', desc: 'Calabresa, cebola, mussarela e orégano. 8 fatias.',  preco: 48.00, cat: 'pizzas',     emoji: '🍕' },
  { id: 5,  nome: 'Pizza Mussarela', desc: 'Mussarela, tomate e manjericão. 8 fatias.',          preco: 44.00, cat: 'pizzas',     emoji: '🧀' },
  { id: 6,  nome: 'Batata Frita',    desc: 'Porção crocante com cheddar e bacon.',               preco: 24.90, cat: 'porcoes',    emoji: '🍟' },
  { id: 7,  nome: 'Isca de Frango',  desc: 'Frango empanado com molho especial.',                preco: 32.90, cat: 'porcoes',    emoji: '🍗' },
  { id: 8,  nome: 'Refrigerante',    desc: 'Lata 350ml. Coca, Guaraná ou Fanta.',                preco: 6.50,  cat: 'bebidas',    emoji: '🥤' },
  { id: 9,  nome: 'Suco Natural',    desc: 'Laranja, limão ou maracujá. 500ml.',                 preco: 9.00,  cat: 'bebidas',    emoji: '🧃' },
  { id: 10, nome: 'Milkshake',       desc: 'Chocolate, morango ou ovomaltine. 400ml.',           preco: 15.90, cat: 'bebidas',    emoji: '🥛' },
  { id: 11, nome: 'Brownie',         desc: 'Brownie de chocolate com sorvete de creme.',         preco: 14.90, cat: 'sobremesas', emoji: '🍫' },
  { id: 12, nome: 'Sorvete',         desc: 'Taça com 3 bolas e calda à escolha.',                preco: 12.90, cat: 'sobremesas', emoji: '🍨' }
];

// ===== ESTADO =====
let carrinho = JSON.parse(localStorage.getItem('quefome-carrinho')) || [];

// ===== ATALHOS =====
const $ = (id) => document.getElementById(id);
const dinheiro = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// ===== MOSTRAR PRODUTOS =====
function mostrarProdutos(categoria = 'todos') {
  const lista = categoria === 'todos'
    ? produtos
    : produtos.filter((p) => p.cat === categoria);

  $('produtos').innerHTML = lista.map((p) => `
    <article class="produto">
      <div class="produto-img">${p.emoji}</div>
      <div class="produto-info">
        <h3>${p.nome}</h3>
        <p>${p.desc}</p>
        <div class="produto-rodape">
          <span class="preco">${dinheiro(p.preco)}</span>
          <button class="add" onclick="adicionar(${p.id})">+ Adicionar</button>
        </div>
      </div>
    </article>
  `).join('');
}

// ===== FILTRO DE CATEGORIAS =====
$('categorias').addEventListener('click', (e) => {
  if (!e.target.classList.contains('cat')) return;
  document.querySelectorAll('.cat').forEach((b) => b.classList.remove('ativa'));
  e.target.classList.add('ativa');
  mostrarProdutos(e.target.dataset.cat);
});

// ===== CARRINHO =====
function salvar() {
  localStorage.setItem('quefome-carrinho', JSON.stringify(carrinho));
}

function adicionar(id) {
  const item = carrinho.find((i) => i.id === id);
  if (item) {
    item.qtd++;
  } else {
    carrinho.push({ id, qtd: 1 });
  }
  salvar();
  atualizarCarrinho();
  aviso('Adicionado ao carrinho! 🛒');
}

function alterarQtd(id, mudanca) {
  const item = carrinho.find((i) => i.id === id);
  if (!item) return;
  item.qtd += mudanca;
  if (item.qtd <= 0) {
    carrinho = carrinho.filter((i) => i.id !== id);
  }
  salvar();
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const total = carrinho.reduce((soma, i) => {
    const p = produtos.find((x) => x.id === i.id);
    return soma + p.preco * i.qtd;
  }, 0);
  const quantidade = carrinho.reduce((soma, i) => soma + i.qtd, 0);

  $('contador').textContent = quantidade;
  $('total').textContent = dinheiro(total);

  if (carrinho.length === 0) {
    $('itens-carrinho').innerHTML = '<p class="vazio">Seu carrinho está vazio 😋</p>';
    return;
  }

  $('itens-carrinho').innerHTML = carrinho.map((i) => {
    const p = produtos.find((x) => x.id === i.id);
    return `
      <div class="item-carrinho">
        <span class="emoji">${p.emoji}</span>
        <div class="dados">
          <strong>${p.nome}</strong>
          <small>${dinheiro(p.preco)}</small>
        </div>
        <div class="qtd">
          <button onclick="alterarQtd(${p.id}, -1)">−</button>
          <span>${i.qtd}</span>
          <button onclick="alterarQtd(${p.id}, 1)">+</button>
        </div>
      </div>
    `;
  }).join('');
}

// ===== ABRIR / FECHAR CARRINHO =====
function abrirCarrinho() {
  $('carrinho').classList.add('aberto');
  $('fundo').classList.add('aberto');
}
function fecharCarrinho() {
  $('carrinho').classList.remove('aberto');
  $('fundo').classList.remove('aberto');
}
$('abrir-carrinho').addEventListener('click', abrirCarrinho);
$('fechar-carrinho').addEventListener('click', fecharCarrinho);
$('fundo').addEventListener('click', fecharCarrinho);

$('limpar').addEventListener('click', () => {
  carrinho = [];
  salvar();
  atualizarCarrinho();
});

// ===== FINALIZAR PEDIDO NO WHATSAPP =====
$('finalizar').addEventListener('click', () => {
  if (carrinho.length === 0) {
    aviso('Adicione itens ao carrinho primeiro!');
    return;
  }

  const nome = $('cliente-nome').value.trim();
  const endereco = $('cliente-endereco').value.trim();
  if (!nome || !endereco) {
    aviso('Preencha seu nome e endereço!');
    return;
  }

  let total = 0;
  let mensagem = `*NOVO PEDIDO - QUE FOME* 🍔\n\n`;
  mensagem += `*Cliente:* ${nome}\n*Endereço:* ${endereco}\n\n*Itens:*\n`;

  carrinho.forEach((i) => {
    const p = produtos.find((x) => x.id === i.id);
    const subtotal = p.preco * i.qtd;
    total += subtotal;
    mensagem += `${i.qtd}x ${p.nome} - ${dinheiro(subtotal)}\n`;
  });

  mensagem += `\n*Pagamento:* ${$('pagamento').value}`;
  mensagem += `\n*Total:* ${dinheiro(total)}`;

  const link = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
  window.open(link, '_blank');
});

// ===== AVISO NA TELA =====
function aviso(texto) {
  let el = document.querySelector('.aviso');
  if (!el) {
    el = document.createElement('div');
    el.className = 'aviso';
    document.body.appendChild(el);
  }
  el.textContent = texto;
  el.classList.add('mostrar');
  clearTimeout(el.timer);
  el.timer = setTimeout(() => el.classList.remove('mostrar'), 1800);
}

// ===== INICIAR =====
mostrarProdutos();
atualizarCarrinho();