// WhatsApp do Recanto Pet Shop (DDI + DDD + Número)
const WHATSAPP_RECANTO = "5555999999999";

// Produtos da Loja
const produtos = [
    {
        id: 1,
        nome: "Ração Premium Cães Adultos 10kg",
        categoria: "racoes",
        categoriaLabel: "Rações & Petiscos",
        preco: 175.00,
        descricao: "Nutrição completa e equilibrada para manter energia, vitalidade e pelagem bonita.",
        imagem: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        nome: "Petiscos & Biscoitos Naturais 200g",
        categoria: "racoes",
        categoriaLabel: "Rações & Petiscos",
        preco: 23.90,
        descricao: "Deliciosos para agrados, treinos e momentos especiais no dia a dia.",
        imagem: "https://images.unsplash.com/photo-1582798358481-d199fb7347bb?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        nome: "Brinquedo Corda & Osso Divertido",
        categoria: "brinquedos",
        categoriaLabel: "Brinquedos & Ossos",
        preco: 32.90,
        descricao: "Resistente e divertido para brincar, roer e aliviar o tédio em casa.",
        imagem: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        nome: "Bolinha Interativa para Pets",
        categoria: "brinquedos",
        categoriaLabel: "Brinquedos & Ossos",
        preco: 29.90,
        descricao: "Ideal para estimular brincadeiras ativas com segurança para cães e gatos.",
        imagem: "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        nome: "Caminha Aconchego Recanto",
        categoria: "conforto",
        categoriaLabel: "Camas & Passeio",
        preco: 134.90,
        descricao: "Macia e confortável para sonecas tranquilas em qualquer época do ano.",
        imagem: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        nome: "Peitoral & Guia para Passeio",
        categoria: "conforto",
        categoriaLabel: "Camas & Passeio",
        preco: 72.00,
        descricao: "Confortável no corpo e prático para caminhadas seguras e agradáveis.",
        imagem: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        nome: "Shampoo Suave Cães & Gatos 500ml",
        categoria: "higiene",
        categoriaLabel: "Higiene",
        preco: 37.50,
        descricao: "Limpeza gentil com aroma agradável, deixando os pelos macios e fáceis de cuidar.",
        imagem: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        nome: "Kit Cuidados & Petiscos Felinos",
        categoria: "racoes",
        categoriaLabel: "Rações & Petiscos",
        preco: 39.90,
        descricao: "Seleção saborosa pensada para agradar os gatos com carinho e qualidade.",
        imagem: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=80"
    }
];

let carrinho = JSON.parse(localStorage.getItem("recantoPetShopCarrinho")) || [];
let filtroAtual = "todos";
let termoBusca = "";

// Elementos do DOM
const productsGrid = document.getElementById("productsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const cartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const toast = document.getElementById("toast");

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderizarProdutos() {
    productsGrid.innerHTML = "";

    const filtrados = produtos.filter(p => {
        const matchCat = filtroAtual === "todos" || p.categoria === filtroAtual;
        const matchBusca = p.nome.toLowerCase().includes(termoBusca.toLowerCase()) ||
                           p.descricao.toLowerCase().includes(termoBusca.toLowerCase());
        return matchCat && matchBusca;
    });

    if (filtrados.length === 0) {
        productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#5A6569;">Nenhum produto encontrado.</p>`;
        return;
    }

    filtrados.forEach(prod => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${prod.imagem}" alt="${prod.nome}" class="product-img">
            <div class="product-body">
                <span class="product-cat">${prod.categoriaLabel}</span>
                <h3 class="product-title">${prod.nome}</h3>
                <p class="product-desc">${prod.descricao}</p>
                <div class="product-bottom">
                    <span class="product-price">${formatarMoeda(prod.preco)}</span>
                    <button class="add-btn" onclick="adicionarAoCarrinho(${prod.id})">
                        <i class="fas fa-cart-plus"></i> Comprar
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        filtroAtual = btn.dataset.category;
        renderizarProdutos();
    });
});

searchInput.addEventListener("input", e => {
    termoBusca = e.target.value;
    renderizarProdutos();
});

function adicionarAoCarrinho(id) {
    const existente = carrinho.find(i => i.id === id);
    if (existente) {
        existente.qtd++;
    } else {
        const prod = produtos.find(p => p.id === id);
        carrinho.push({ ...prod, qtd: 1 });
    }
    salvarCarrinho();
    mostrarToast("Adicionado ao carrinho do Recanto!");
}

function alterarQuantidade(id, delta) {
    const item = carrinho.find(i => i.id === id);
    if (!item) return;

    item.qtd += delta;
    if (item.qtd <= 0) {
        carrinho = carrinho.filter(i => i.id !== id);
    }
    salvarCarrinho();
}

function removerProduto(id) {
    carrinho = carrinho.filter(i => i.id !== id);
    salvarCarrinho();
}

function salvarCarrinho() {
    localStorage.setItem("recantoPetShopCarrinho", JSON.stringify(carrinho));
    atualizarCarrinhoUI();
}

function atualizarCarrinhoUI() {
    const totalQtd = carrinho.reduce((acc, item) => acc + item.qtd, 0);
    cartCount.textContent = totalQtd;

    if (carrinho.length === 0) {
        cartItems.innerHTML = `<p class="empty-cart">Seu carrinho está vazio.<br>Escolha produtos para o seu pet!</p>`;
        cartTotal.textContent = "R$ 0,00";
        return;
    }

    cartItems.innerHTML = "";
    let totalPreco = 0;

    carrinho.forEach(item => {
        totalPreco += item.preco * item.qtd;
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <img src="${item.imagem}" alt="${item.nome}">
            <div class="cart-item-info">
                <h4>${item.nome}</h4>
                <span>${formatarMoeda(item.preco)}</span>
                <div class="qty-box">
                    <button onclick="alterarQuantidade(${item.id}, -1)">-</button>
                    <span>${item.qtd}</span>
                    <button onclick="alterarQuantidade(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-btn" onclick="removerProduto(${item.id})" aria-label="Remover">
                <i class="fas fa-trash"></i>
            </button>
        `;
        cartItems.appendChild(div);
    });

    cartTotal.textContent = formatarMoeda(totalPreco);
}

function abrirCarrinho() {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("active");
}

function fecharCarrinho() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("active");
}

cartBtn.addEventListener("click", abrirCarrinho);
closeCartBtn.addEventListener("click", fecharCarrinho);
cartOverlay.addEventListener("click", fecharCarrinho);

checkoutBtn.addEventListener("click", () => {
    if (carrinho.length === 0) {
        alert("Adicione algum produto ao carrinho antes de finalizar.");
        return;
    }

    const nome = document.getElementById("customerName").value.trim();
    const endereco = document.getElementById("customerAddress").value.trim();
    const pagamento = document.getElementById("paymentMethod").value;

    if (!nome || !endereco) {
        alert("Por favor, preencha seu nome e endereço (ou 'Retirar na loja').");
        return;
    }

    let msg = `🐾 *PEDIDO - RECANTO PET SHOP* 🐾\n\n`;
    msg += `*Cliente:* ${nome}\n`;
    msg += `*Entrega:* ${endereco}\n`;
    msg += `*Pagamento:* ${pagamento}\n\n`;
    msg += `*Itens:*\n`;

    let total = 0;
    carrinho.forEach(item => {
        const sub = item.preco * item.qtd;
        total += sub;
        msg += `• ${item.qtd}x ${item.nome} (${formatarMoeda(sub)})\n`;
    });

    msg += `\n*Total: ${formatarMoeda(total)}*`;

    window.open(`https://wa.me/${WHATSAPP_RECANTO}?text=${encodeURIComponent(msg)}`, "_blank");
});

function escolherServico(servico) {
    document.getElementById("serviceSelect").value = servico;
    document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const tutor = document.getElementById("tutorName").value.trim();
    const pet = document.getElementById("petName").value.trim();
    const servico = document.getElementById("serviceSelect").value;
    const data = document.getElementById("bookingDate").value.split("-").reverse().join("/");

    const msg = `🛁 *AGENDAMENTO - RECANTO PET SHOP* 🐾\n\n` +
                `Olá! Gostaria de agendar um horário:\n` +
                `• *Tutor:* ${tutor}\n` +
                `• *Pet:* ${pet}\n` +
                `• *Serviço:* ${servico}\n` +
                `• *Data:* ${data}`;

    window.open(`https://wa.me/${WHATSAPP_RECANTO}?text=${encodeURIComponent(msg)}`, "_blank");
});

function mostrarToast(texto) {
    toast.textContent = texto;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2400);
}

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("active");
});

renderizarProdutos();
atualizarCarrinhoUI();