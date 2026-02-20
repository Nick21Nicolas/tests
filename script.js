// Produtos mockados
const products = [
    {
        id: 1,
        name: "Placa Arduino Uno",
        shortDescription: "Ideal para projetos eletrônicos.",
        fullDescription: "Placa Arduino Uno R3 original com cabo USB incluso. Perfeita para iniciantes e profissionais em projetos de automação, robótica e IoT. Contém 14 pinos digitais e 6 pinos analógicos.",
        price: 89.90,
        image: "https://images.tcdn.com.br/img/img_prod/650361/placa_uno_smd_r3_atmega328_sem_cabo_compativel_com_arduino_773_1_24257def585099792978f0dff62d0b24.jpg",
        mercadoLivre: "https://www.mercadolivre.com.br"
    },
    {
        id: 2,
        name: "Raspberry Pi 4B",
        shortDescription: "Mini computador poderoso.",
        fullDescription: "Raspberry Pi 4 Model B com 4GB RAM. Processador Quad-core Cortex-A72 de 1.5GHz, suporte a dual display 4K, WiFi Gigabit e Bluetooth 5.0. Ideal para projetos de computação embarcada.",
        price: 349.90,
        image: "https://cdn.awsli.com.br/78/78150/produto/81625911/4e9563aeef.jpg",
        mercadoLivre: "https://www.mercadolivre.com.br"
    },
    {
        id: 3,
        name: "ESP32 DevKit",
        shortDescription: "WiFi e Bluetooth integrados.",
        fullDescription: "Placa de desenvolvimento ESP32 com WiFi dual-band e Bluetooth. Processador dual-core de 240MHz, 520KB SRAM, ideal para projetos IoT e automação residencial.",
        price: 45.90,
        image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTBsqahCqVGKVr3jot6LlZ6WpcT_6NgoMqe2xMogyH44f4bZYQBCwRMqILmUzrRU1xHQeN6tpvELuE340XuYInlF7ZK-nigpT9UiLhClxaal0Ka862YQ-Vn",
        mercadoLivre: "https://www.mercadolivre.com.br"
    },
    {
        id: 4,
        name: "Sensor Ultrassônico HC-SR04",
        shortDescription: "Medição de distância precisa.",
        fullDescription: "Sensor ultrassônico HC-SR04 para medição de distância de 2cm a 400cm. Precisão de 3mm, ideal para projetos de robótica, automação e sistemas de segurança.",
        price: 12.90,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST448OvhSgxbH7Kgz69Usz8QkcAT3OcXpZ9g&s",
        mercadoLivre: "https://www.mercadolivre.com.br"
    },
    {
        id: 5,
        name: "Módulo Relé 5V",
        shortDescription: "Controle de alta potência.",
        fullDescription: "Módulo relé de 1 canal 5V para controle de dispositivos AC/DC. Suporta cargas de até 250V AC/10A ou 30V DC/10A. Ideal para automação residencial e industrial.",
        price: 18.90,
        image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRXtAwqbBhJkvpnUGbr-2gqFZvfCg2ZC609fDIeEuLv6HeP3Dh66vRZBNk8i4MBxHHvKpmUpqml8D0Anv1l6KHyVblqCEWu",
        mercadoLivre: "https://www.mercadolivre.com.br"
    },
    {
        id: 6,
        name: "Display LCD 16x2",
        shortDescription: "Display para informações.",
        fullDescription: "Display LCD 16x2 com backlight azul e adaptador I2C. Fácil conexão com Arduino e outras placas. Ideal para exibir informações em projetos eletrônicos.",
        price: 28.90,
        image: "https://cdn.awsli.com.br/600x700/468/468162/produto/19414150/display-lcd-16x2-i2c-backlight-azul-7ff37942.jpg",
        mercadoLivre: "https://www.mercadolivre.com.br"
    }
];

// Funções de autenticação
function isLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

function login(email, password) {
    // Simulação de login - aceita qualquer credencial
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userEmail', email);
    return true;
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
}

// Renderizar produtos na página inicial
function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    productsGrid.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.shortDescription}</p>
                <div class="product-price">R$ ${product.price.toFixed(2)}</div>
                <button class="btn btn-primary" onclick="viewProduct(${product.id})">Ver mais</button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Verificar login e redirecionar para produto
function viewProduct(productId) {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
        return;
    }
    window.location.href = `produto.html?id=${productId}`;
}

// Renderizar detalhes do produto
function renderProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    const productDetail = document.getElementById('product-detail');
    const productError = document.getElementById('product-error');

    if (!productId) {
        productDetail.style.display = 'none';
        productError.style.display = 'block';
        return;
    }

    const product = products.find(p => p.id === productId);

    if (!product) {
        productDetail.style.display = 'none';
        productError.style.display = 'block';
        return;
    }

    productDetail.innerHTML = `
        <div class="product-detail-image-container">
            <img src="${product.image}" alt="${product.name}" class="product-detail-image">
        </div>
        <div class="product-detail-info">
            <h1 class="product-detail-title">${product.name}</h1>
            <p class="product-detail-description">${product.fullDescription}</p>
            <div class="product-detail-price">R$ ${product.price.toFixed(2)}</div>
            <div class="product-detail-actions">
                <button class="btn btn-primary" onclick="buyProduct('${product.mercadoLivre}')">Comprar</button>
                <a href="index.html#products" class="btn btn-secondary">Voltar para produtos</a>
            </div>
        </div>
    `;
}

// Redirecionar para compra
function buyProduct(mercadoLivreUrl) {
    window.open(mercadoLivreUrl, '_blank');
}

// Configurar formulário de login
function setupLoginForm() {
    const loginForm = document.getElementById('login-form');
    const loginMessage = document.getElementById('login-message');

    if (!loginForm) return;

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        if (!email || !password) {
            showMessage(loginMessage, 'Por favor, preencha todos os campos.', 'error');
            return;
        }

        // Simulação de login
        if (login(email, password)) {
            showMessage(loginMessage, 'Login realizado com sucesso! Redirecionando...', 'success');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showMessage(loginMessage, 'Erro ao fazer login. Tente novamente.', 'error');
        }
    });
}

// Exibir mensagem de login
function showMessage(element, message, type) {
    if (!element) return;
    
    element.textContent = message;
    element.className = `login-message ${type}`;
    element.style.display = 'block';
}

// Inicializar página
document.addEventListener('DOMContentLoaded', function() {
    // Verificar página atual e executar funções correspondentes
    if (window.location.pathname.includes('produto.html')) {
        renderProductDetail();
    } else if (window.location.pathname.includes('login.html')) {
        setupLoginForm();
    } else {
        renderProducts();
    }

    // Smooth scroll para links de navegação
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Adicionar classe active ao link de navegação atual
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPath.split('/').pop()) {
            link.classList.add('active');
        }
    });
});

// Função para debug
function debugInfo() {
    console.log('Produtos:', products);
    console.log('Logado:', isLoggedIn());
    console.log('Email:', localStorage.getItem('userEmail'));
}
