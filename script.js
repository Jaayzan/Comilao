// ============================================
// COMILÃO - Fast Food Online Ordering System
// JavaScript Controller
// ============================================

// ============================================
// DADOS DO CARDÁPIO
// ============================================

const menuData = {
    sanduiches: [
        {
            id: 's1',
            name: 'Hamburguês Clássico',
            description: 'Pão artesanal, carne fresca e nossos molhos especiais',
            price: 18.90,
            emoji: '🍔',
            options: [
                { name: 'Queijo extra', type: 'checkbox' },
                { name: 'Sem cebola', type: 'checkbox' },
                { name: 'Sem picles', type: 'checkbox' },
                { name: 'Bacon extra', type: 'checkbox' }
            ]
        },
        {
            id: 's2',
            name: 'Sanduíche de Frango',
            description: 'Frango grelhado, alface, tomate e maionese caseira',
            price: 16.90,
            emoji: '🍗',
            options: [
                { name: 'Queijo fundido', type: 'checkbox' },
                { name: 'Sem alface', type: 'checkbox' },
                { name: 'Extra tempero', type: 'checkbox' }
            ]
        },
        {
            id: 's3',
            name: 'Veggie Deluxe',
            description: 'Grão-de-bico frito, alface, tomate, abacate e azeite',
            price: 15.90,
            emoji: '🥗',
            options: [
                { name: 'Queijo extra', type: 'checkbox' },
                { name: 'Sem tomate', type: 'checkbox' }
            ]
        }
    ],
    acompanhamentos: [
        {
            id: 'a1',
            name: 'Batatas Fritas',
            description: 'Crocantes e temperadas',
            price: 6.90,
            emoji: '🍟',
            options: []
        },
        {
            id: 'a2',
            name: 'Anéis de Cebola',
            description: 'Empanados e fritos',
            price: 7.90,
            emoji: '🧅',
            options: []
        },
        {
            id: 'a3',
            name: 'Salada Fresca',
            description: 'Alface, tomate e cenoura',
            price: 8.90,
            emoji: '🥙',
            options: []
        }
    ],
    bebidas: [
        {
            id: 'b1',
            name: 'Refrigerante',
            description: 'Escolha: Coca, Sprite ou Guaraná',
            price: 5.90,
            emoji: '🥤',
            options: [
                { name: 'Grande (500ml)', type: 'radio', group: 'size' },
                { name: 'Pequeno (300ml)', type: 'radio', group: 'size' }
            ]
        },
        {
            id: 'b2',
            name: 'Suco Natural',
            description: 'Laranja, melancia ou morango',
            price: 6.90,
            emoji: '🧃',
            options: []
        },
        {
            id: 'b3',
            name: 'Milkshake',
            description: 'Chocolate, morango ou baunilha',
            price: 8.90,
            emoji: '🥛',
            options: []
        }
    ],
    combos: [
        {
            id: 'c1',
            name: 'Combo Basic',
            description: 'Hambúrguer + Batatas Fritas + Refrigerante',
            price: 24.90,
            emoji: '🎁',
            options: []
        },
        {
            id: 'c2',
            name: 'Combo Premium',
            description: 'Sanduíche + Anéis de Cebola + Milkshake + Sobremesa',
            price: 32.90,
            emoji: '👑',
            options: []
        },
        {
            id: 'c3',
            name: 'Combo Saudável',
            description: 'Veggie + Salada + Suco Natural',
            price: 28.90,
            emoji: '💚',
            options: []
        }
    ]
};

// ============================================
// ESTADO GLOBAL
// ============================================

let currentPage = 'home';
let cart = [];
let currentProduct = null;
let currentProductOptions = [];

// ============================================
// NAVEGAÇÃO
// ============================================

function navigateTo(page) {
    // Remove active de todas as páginas
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    // Adiciona active na página nova
    document.getElementById(page + 'Page').classList.add('active');
    document.querySelector(`[data-page="${page}"]`)?.classList.add('active');

    currentPage = page;

    // Scroll para o topo
    window.scrollTo(0, 0);

    // Atualiza conteúdo específico
    if (page === 'menu') {
        renderMenuItems('sanduiches');
        updateViewCartButton();
    } else if (page === 'cart') {
        renderCart();
    } else if (page === 'checkout') {
        renderCheckoutReview();
    }
}

// ============================================
// MENU
// ============================================

function renderMenuItems(category = 'sanduiches') {
    const container = document.getElementById('menuItems');
    const items = menuData[category];

    container.innerHTML = items.map(item => `
        <div class="menu-item" onclick="openProductModal('${item.id}', '${category}')">
            <div class="menu-item-image">${item.emoji}</div>
            <div class="menu-item-content">
                <div class="menu-item-name">${item.name}</div>
                <div class="menu-item-description">${item.description}</div>
                <div class="menu-item-price">R$ ${item.price.toFixed(2)}</div>
                <button class="btn-add" onclick="event.stopPropagation(); openProductModal('${item.id}', '${category}')">
                    Customizar
                </button>
            </div>
        </div>
    `).join('');

    // Atualiza tabs ativos
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });
}

// Listeners para tabs
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            renderMenuItems(btn.dataset.category);
        });
    });
});

// ============================================
// MODAL DE PRODUTO
// ============================================

function openProductModal(productId, category) {
    // Encontra o produto
    let product = null;
    for (const cat in menuData) {
        const found = menuData[cat].find(p => p.id === productId);
        if (found) {
            product = found;
            break;
        }
    }

    if (!product) return;

    currentProduct = product;
    currentProductOptions = [];

    // Renderiza modal
    document.getElementById('productImage').textContent = product.emoji;
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productDescription').textContent = product.description;
    document.getElementById('productPrice').textContent = `R$ ${product.price.toFixed(2)}`;
    document.getElementById('quantityInput').value = '1';

    // Renderiza opções de customização
    const customizationContainer = document.getElementById('customizationOptions');
    if (product.options.length > 0) {
        customizationContainer.innerHTML = product.options.map((option, index) => `
            <div class="customization-group">
                <label>
                    <input 
                        type="${option.type}" 
                        ${option.type === 'radio' ? `name="group-${option.group}"` : ''}
                        value="${option.name}"
                        onchange="toggleOption('${option.name}', this.checked || this.checked)"
                    >
                    <span>${option.name}</span>
                </label>
            </div>
        `).join('');
        document.getElementById('customization').style.display = 'block';
    } else {
        document.getElementById('customization').style.display = 'none';
    }

    // Abre modal
    document.getElementById('productModal').classList.add('active');
}

function closeModal() {
    document.getElementById('productModal').classList.remove('active');
    currentProduct = null;
    currentProductOptions = [];
}

function toggleOption(option, isSelected) {
    if (isSelected && !currentProductOptions.includes(option)) {
        currentProductOptions.push(option);
    } else if (!isSelected) {
        currentProductOptions = currentProductOptions.filter(o => o !== option);
    }
}

function increaseQuantity() {
    const input = document.getElementById('quantityInput');
    input.value = parseInt(input.value) + 1;
}

function decreaseQuantity() {
    const input = document.getElementById('quantityInput');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

function addToCart() {
    if (!currentProduct) return;

    const quantity = parseInt(document.getElementById('quantityInput').value);
    const existingItem = cart.find(
        item => item.id === currentProduct.id && 
                JSON.stringify(item.customizations) === JSON.stringify(currentProductOptions)
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: currentProduct.id,
            name: currentProduct.name,
            price: currentProduct.price,
            emoji: currentProduct.emoji,
            quantity: quantity,
            customizations: [...currentProductOptions]
        });
    }

    updateCartCount();
    closeModal();

    // Feedback visual
    showNotification('Item adicionado ao carrinho! ✓');
}

function showNotification(message) {
    console.log(message);
    // Você pode expandir isso com um toast notification
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
    document.getElementById('viewCartBtn').style.display = count > 0 ? 'block' : 'none';
    document.getElementById('checkoutBtn').style.display = count > 0 ? 'block' : 'none';
}

function updateViewCartButton() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const btn = document.getElementById('viewCartBtn');
    if (btn) {
        btn.textContent = `Ver Carrinho (${count} itens)`;
        btn.style.display = count > 0 ? 'block' : 'none';
    }
}

// ============================================
// CARRINHO
// ============================================

function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    const emptyCart = document.getElementById('emptyCart');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '';
        cartSummary.style.display = 'none';
        emptyCart.style.display = 'block';
        return;
    }

    emptyCart.style.display = 'none';
    cartSummary.style.display = 'block';

    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-image">${item.emoji}</div>
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>R$ ${item.price.toFixed(2)} cada</p>
                ${item.customizations.length > 0 ? `
                    <ul class="cart-item-customizations">
                        ${item.customizations.map(c => `<li>${c}</li>`).join('')}
                    </ul>
                ` : ''}
            </div>
            <div class="cart-item-price">R$ ${(item.price * item.quantity).toFixed(2)}</div>
            <div class="cart-item-actions">
                <div class="quantity-small">
                    <button onclick="updateCartQuantity(${index}, ${item.quantity - 1})">−</button>
                    <input type="number" value="${item.quantity}" readonly>
                    <button onclick="updateCartQuantity(${index}, ${item.quantity + 1})">+</button>
                </div>
                <button class="btn-remove" onclick="removeFromCart(${index})">Remover</button>
            </div>
        </div>
    `).join('');

    updateCartSummary();
}

function updateCartQuantity(index, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(index);
    } else {
        cart[index].quantity = newQuantity;
        updateCartCount();
        renderCart();
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    renderCart();
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = 5.00;
    const total = subtotal + delivery;

    document.getElementById('subtotal').textContent = `R$ ${subtotal.toFixed(2)}`;
    document.getElementById('total').textContent = `R$ ${total.toFixed(2)}`;
}

// ============================================
// CHECKOUT
// ============================================

function renderCheckoutReview() {
    const orderItemsContainer = document.getElementById('orderItems');
    const checkoutTotal = document.getElementById('checkoutTotal');

    orderItemsContainer.innerHTML = cart.map(item => `
        <div class="order-item">
            <span class="order-item-name">${item.name}</span>
            <span class="order-item-qty">x${item.quantity}</span>
            <span class="order-item-price">R$ ${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal + 5.00;
    checkoutTotal.textContent = `R$ ${total.toFixed(2)}`;
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('deliveryForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('customerName').value;
            const phone = document.getElementById('customerPhone').value;
            const email = document.getElementById('customerEmail').value;
            const address = document.getElementById('customerAddress').value;
            const payment = document.querySelector('input[name="payment"]:checked').value;

            // Simula envio do pedido
            completeOrder(name, phone, email, address, payment);
        });
    }
});

function completeOrder(name, phone, email, address, payment) {
    // Gera número de pedido
    const orderNumber = '#' + Math.floor(100000 + Math.random() * 900000);

    // Renderiza página de sucesso
    const successDetails = document.getElementById('successDetails');
    successDetails.innerHTML = `
        <div class="success-detail-item">
            <span class="success-detail-label">Nome:</span>
            <span class="success-detail-value">${name}</span>
        </div>
        <div class="success-detail-item">
            <span class="success-detail-label">Telefone:</span>
            <span class="success-detail-value">${phone}</span>
        </div>
        <div class="success-detail-item">
            <span class="success-detail-label">Endereço:</span>
            <span class="success-detail-value">${address}</span>
        </div>
        <div class="success-detail-item">
            <span class="success-detail-label">Forma de Pagamento:</span>
            <span class="success-detail-value">${payment.toUpperCase()}</span>
        </div>
    `;

    document.getElementById('orderNumber').textContent = orderNumber;

    // Limpa carrinho e navega para sucesso
    cart = [];
    updateCartCount();
    navigateTo('success');
}

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Inicializa na home
    navigateTo('home');
    
    // Fecha modal ao clicar fora
    document.getElementById('productModal').addEventListener('click', (e) => {
        if (e.target.id === 'productModal') {
            closeModal();
        }
    });
});
