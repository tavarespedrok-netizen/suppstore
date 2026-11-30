/**
 * Dados dos produtos exibidos na loja.
 *
 * Cada item representa um suplemento e fornece as informações usadas
 * nos cards, no modal de detalhes e na lista de interesse.
 */
const produtos = [
  {
    id: 1,
    nome: "100% Whey Protein Concentrado",
    categoria: "Proteínas",
    sigla: "WHEY 100%",
    peso: "900g • 30 doses",
    destaque: "Mais Vendido",
    preco: 119.90,
    resumo: "Alta concentração proteica para recuperação e ganho de massa muscular.",
    uso: "Diluir 1 scoop (30g) em 200ml de água ou leite após o treino.",
    macros: [
      { valor: "24g", label: "Proteína" },
      { valor: "3,2g", label: "Carboidratos" },
      { valor: "124 kcal", label: "Calorias" }
    ]
  },
  {
    id: 2,
    nome: "Creatina Monohidratada Pura",
    categoria: "Creatina",
    sigla: "CREATINA",
    peso: "300g • 100 doses",
    destaque: "Custo-Benefício",
    preco: 84.90,
    resumo: "Aumento de força, explosão muscular e melhora no desempenho físico.",
    uso: "Consumir 3g (1 dosador) diariamente, junto a uma refeição.",
    macros: [
      { valor: "3000mg", label: "Creatina" },
      { valor: "0g", label: "Carboidratos" },
      { valor: "0 kcal", label: "Calorias" }
    ]
  },
  {
    id: 3,
    nome: "Pré-Treino Insane Focus",
    categoria: "Pré-Treino",
    sigla: "PRE-WORKOUT",
    peso: "300g • 30 doses",
    destaque: "Alta Energia",
    preco: 109.90,
    resumo: "Fórmula com cafeína, beta-alanina e taurina para foco e resistência.",
    uso: "Tomar 1 dosador (10g) em 250ml de água gelada 30 min antes do treino.",
    macros: [
      { valor: "200mg", label: "Cafeína" },
      { valor: "2000mg", label: "Beta-Alanina" },
      { valor: "1000mg", label: "Taurina" }
    ]
  },
  {
    id: 4,
    nome: "Whey Protein Isolado Zero",
    categoria: "Proteínas",
    sigla: "ISO WHEY",
    peso: "900g • 30 doses",
    destaque: "",
    preco: 169.90,
    resumo: "Filtragem avançada com baixíssimo teor de carboidratos e zero lactose.",
    uso: "Misturar 1 scoop (30g) em 200ml de água logo após o treino.",
    macros: [
      { valor: "27g", label: "Proteína" },
      { valor: "0,8g", label: "Carboidratos" },
      { valor: "112 kcal", label: "Calorias" }
    ]
  },
  {
    id: 5,
    nome: "Multivitamínico Daily Complex",
    categoria: "Vitaminas",
    sigla: "MULTI A-Z",
    peso: "60 cápsulas",
    destaque: "",
    preco: 49.90,
    resumo: "Suporte imunológico e reposição diária de vitaminas e minerais essenciais.",
    uso: "Ingerir 1 cápsula ao dia junto com o almoço.",
    macros: [
      { valor: "13", label: "Vitaminas" },
      { valor: "9", label: "Minerais" },
      { valor: "0 kcal", label: "Calorias" }
    ]
  },
  {
    id: 6,
    nome: "Ômega 3 Ultra EPA/DHA",
    categoria: "Vitaminas",
    sigla: "OMEGA 3",
    peso: "120 cápsulas",
    destaque: "",
    preco: 64.90,
    resumo: "Ácidos graxos essenciais para saúde cardiovascular e ação anti-inflamatória.",
    uso: "Ingerir 2 cápsulas ao dia antes das principais refeições.",
    macros: [
      { valor: "540mg", label: "EPA" },
      { valor: "360mg", label: "DHA" },
      { valor: "18 kcal", label: "Calorias" }
    ]
  }
];

/** Categoria selecionada atualmente pelos filtros. */
let categoriaAtual = "Todos";

/** Texto normalizado informado pelo campo de busca. */
let termoBusca = "";

/** Lista de produtos adicionados à sacola, incluindo a quantidade. */
let sacola = [];

const gridEl = document.getElementById("products-grid");

/**
 * Converte um valor numérico para o formato de moeda brasileiro.
 *
 * @param {number} v Valor a ser formatado.
 * @returns {string} Valor formatado em reais.
 */
const formatarMoeda = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/**
 * Filtra e renderiza os produtos no grid principal.
 *
 * Os filtros considerados são a categoria selecionada e o termo de busca.
 * Quando nenhum produto corresponde, uma mensagem de estado vazio é exibida.
 */
function renderizarProdutos() {
  const filtrados = produtos.filter((p) => {
    const bateCat = categoriaAtual === "Todos" || p.categoria === categoriaAtual;
    const bateBusca =
      p.nome.toLowerCase().includes(termoBusca) ||
      p.resumo.toLowerCase().includes(termoBusca);
    return bateCat && bateBusca;
  });

  if (filtrados.length === 0) {
    gridEl.innerHTML = `<p class="empty-msg">Nenhum suplemento encontrado.</p>`;
    return;
  }

  gridEl.innerHTML = filtrados.map((p) => `
    <article class="product-card">
      <div>
        <div class="card-top">
          <span class="tag-cat">${p.categoria}</span>
          ${p.destaque ? `<span class="tag-destaque">${p.destaque}</span>` : ""}
        </div>
        <div class="product-visual">
          <span>${p.sigla}</span>
          <small>${p.peso}</small>
        </div>
        <h2 class="product-title">${p.nome}</h2>
        <p class="product-desc">${p.resumo}</p>
      </div>

      <div>
        <div class="product-price">${formatarMoeda(p.preco)}</div>
        <div class="card-actions">
          <button class="btn btn-outline" onclick="abrirDetalhes(${p.id})">Detalhes</button>
          <button class="btn btn-primary" onclick="adicionarSacola(${p.id})">+ Adicionar</button>
        </div>
      </div>
    </article>
  `).join("");
}

// Configura os filtros por categoria e atualiza o card ativo.
document.querySelectorAll(".cat-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    categoriaAtual = btn.dataset.cat;
    renderizarProdutos();
  });
});

// Atualiza os produtos exibidos enquanto o usuário digita.
document.getElementById("search-input").addEventListener("input", (e) => {
  termoBusca = e.target.value.toLowerCase().trim();
  renderizarProdutos();
});

/**
 * Abre o modal com as informações completas de um produto.
 *
 * @param {number} id Identificador do produto.
 */
function abrirDetalhes(id) {
  const p = produtos.find((item) => item.id === id);
  if (!p) return;

  document.getElementById("modal-cat").textContent = p.categoria;
  document.getElementById("modal-title").textContent = p.nome;
  document.getElementById("modal-desc").textContent = p.resumo;
  document.getElementById("modal-uso").textContent = p.uso;
  document.getElementById("modal-price").textContent = formatarMoeda(p.preco);

  p.macros.forEach((m, idx) => {
    document.getElementById(`macro-${idx + 1}`).textContent = m.valor;
    document.getElementById(`macro-${idx + 1}-label`).textContent = m.label;
  });

  const addBtn = document.getElementById("modal-add-btn");
  addBtn.onclick = () => {
    adicionarSacola(p.id);
    document.getElementById("detail-modal").classList.add("hidden");
  };

  document.getElementById("detail-modal").classList.remove("hidden");
}

document.getElementById("close-detail").onclick = () => {
  document.getElementById("detail-modal").classList.add("hidden");
};

/**
 * Adiciona um produto à sacola.
 *
 * Quando o produto já existe, apenas incrementa sua quantidade.
 *
 * @param {number} id Identificador do produto.
 */
function adicionarSacola(id) {
  const itemExistente = sacola.find((i) => i.id === id);
  if (itemExistente) {
    itemExistente.qtd += 1;
  } else {
    const prod = produtos.find((p) => p.id === id);
    sacola.push({ ...prod, qtd: 1 });
  }
  atualizarSacola();
}

/**
 * Incrementa ou decrementa a quantidade de um item da sacola.
 *
 * Produtos com quantidade menor ou igual a zero são removidos.
 *
 * @param {number} id Identificador do produto.
 * @param {number} delta Variação da quantidade; positivo ou negativo.
 */
function alterarQtd(id, delta) {
  const idx = sacola.findIndex((i) => i.id === id);
  if (idx === -1) return;
  sacola[idx].qtd += delta;
  if (sacola[idx].qtd <= 0) sacola.splice(idx, 1);
  atualizarSacola();
}

/**
 * Atualiza o contador, o valor total e os itens exibidos na sacola.
 */
function atualizarSacola() {
  const totalItens = sacola.reduce((acc, i) => acc + i.qtd, 0);
  const totalValor = sacola.reduce((acc, i) => acc + i.preco * i.qtd, 0);

  document.getElementById("cart-count").textContent = totalItens;
  document.getElementById("cart-total").textContent = formatarMoeda(totalValor);

  const container = document.getElementById("cart-items");
  if (sacola.length === 0) {
    container.innerHTML = `<p class="empty-msg">Sua lista está vazia.</p>`;
    return;
  }

  container.innerHTML = sacola.map((item) => `
    <div class="cart-item">
      <div>
        <strong class="cart-item-title">${item.nome}</strong>
        <span class="cart-item-price">${formatarMoeda(item.preco)} un.</span>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="alterarQtd(${item.id}, -1)">-</button>
        <span>${item.qtd}</span>
        <button class="qty-btn" onclick="alterarQtd(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

// Abre o painel lateral da sacola.
document.getElementById("open-cart").onclick = () => {
  document.getElementById("cart-drawer-backdrop").classList.remove("hidden");
};

// Fecha o painel lateral da sacola.
document.getElementById("close-cart").onclick = () => {
  document.getElementById("cart-drawer-backdrop").classList.add("hidden");
};

// Remove todos os itens da sacola.
document.getElementById("clear-cart").onclick = () => {
  sacola = [];
  atualizarSacola();
};

// Renderização inicial dos produtos e do estado vazio ou atual da sacola.
renderizarProdutos();
atualizarSacola();