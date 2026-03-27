document.addEventListener('DOMContentLoaded', () => {
    
    // Core Elements
    const productGrid = document.getElementById('product-grid');
    const categoryBtns = document.querySelectorAll('.filter-btn');
    const brandSelect = document.getElementById('brand-select');
    const cartCountEl = document.querySelector('.cart-count');
    
    // Modal & Sidebar Elements
    const overlay = document.getElementById('overlay');
    const cartSidebar = document.getElementById('cart-sidebar');
    const openCartBtn = document.getElementById('open-cart-btn');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPriceEl = document.getElementById('cart-total-price');

    // Dynamic Product Modal
    const productModal = document.getElementById('product-modal');
    const modalBody = document.getElementById('modal-body');

    // Mobile Menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // State
    let currentCategory = 'All';
    let currentBrand = 'All';
    let cart = []; // Array of { product, qty }

    // 1. Initialize Brand Filter
    const uniqueBrands = [...new Set(products.map(p => p.brand))].sort();
    uniqueBrands.forEach(brand => {
        const option = document.createElement('option');
        option.value = brand;
        option.textContent = brand;
        brandSelect.appendChild(option);
    });

    // 2. Render Function
    const renderProducts = () => {
        const filteredProducts = products.filter(p => {
            const matchCategory = currentCategory === 'All' || p.category === currentCategory;
            const matchBrand = currentBrand === 'All' || p.brand === currentBrand;
            return matchCategory && matchBrand;
        });

        productGrid.innerHTML = '';
        
        if (filteredProducts.length === 0) {
            productGrid.innerHTML = `<p style="color: var(--text-secondary); grid-column: 1/-1; text-align:center; padding: 4rem; font-size: 1.1rem;">Nema proizvoda koji odgovaraju odabranim filterima.</p>`;
            return;
        }

        filteredProducts.forEach(prod => {
            const card = document.createElement('article');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-badge">${prod.category === 'Perfume' ? 'Parfem' : 'Šminka'}</div>
                <div class="product-image-container cursor-pointer" data-id="${prod.id}">
                    <img src="${prod.image}" alt="${prod.brand} ${prod.name}" class="product-image" onerror="handleImageError(event)" loading="lazy">
                </div>
                <div class="product-info">
                    <span class="product-brand">${prod.brand}</span>
                    <h3 class="product-title cursor-pointer" data-id="${prod.id}">${prod.name}</h3>
                    <div class="product-footer" style="margin-top: 1rem;">
                        <span class="product-price">${prod.price.toFixed(2)} €</span>
                        <div style="display:flex; align-items:center;">
                            <input type="number" min="1" value="1" id="qty-grid-${prod.id}" style="width: 45px; background: rgba(255,255,255,0.05); color: #fff; border: 1px solid rgba(255,255,255,0.1); border-radius: 4px; padding: 0.2rem 0.2rem 0.2rem 0.5rem; margin-right: 0.5rem; outline: none;">
                            <button class="add-to-cart" aria-label="Dodaj u košaricu" data-id="${prod.id}">
                                <i class="fa-solid fa-cart-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
            productGrid.appendChild(card);
        });

        attachCardListeners();
    };

    // 3. Setup Detail Page (Product Modal) Clicks & Add to Cart
    const attachCardListeners = () => {
        document.querySelectorAll('.product-image-container, .product-title').forEach(target => {
            target.addEventListener('click', function() {
                openProductDetails(parseInt(this.getAttribute('data-id')));
            });
        });

        document.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', function() {
                const prodId = parseInt(this.getAttribute('data-id'));
                const qtyInput = document.getElementById(`qty-grid-${prodId}`);
                const qty = parseInt(qtyInput.value) || 1;
                
                addToCart(prodId, qty);

                // Visual button feedback
                const origIcon = this.innerHTML;
                this.innerHTML = '<i class="fa-solid fa-check" style="color:#00F0FF;"></i>';
                this.style.boxShadow = '0 0 15px rgba(0, 240, 255, 0.4)';
                
                setTimeout(() => {
                    this.innerHTML = origIcon;
                    this.style.boxShadow = 'none';
                    qtyInput.value = 1; // reset input
                }, 1000);
            });
        });
    };

    // 4. Cart State Management
    const addToCart = (productId, quantity) => {
        const product = products.find(p => p.id === productId);
        if(!product) return;
        
        const existingItem = cart.find(item => item.product.id === productId);
        if (existingItem) {
            existingItem.qty += quantity;
        } else {
            cart.push({ product: product, qty: quantity });
        }
        updateCartUI();
    };

    const removeFromCart = (index) => {
        cart.splice(index, 1);
        updateCartUI();
    };

    const updateCartUI = () => {
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        cartCountEl.textContent = totalItems;
        
        if(cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="color: var(--text-secondary); text-align:center; margin-top: 2.5rem; font-size: 1.05rem;">Vaša košarica je trenutno prazna.</p>';
            cartTotalPriceEl.textContent = '0.00 €';
            return;
        }

        cartItemsContainer.innerHTML = '';
        let total = 0;

        cart.forEach((item, index) => {
            total += item.product.price * item.qty;
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            itemEl.innerHTML = `
                <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img" onerror="handleImageError(event)">
                <div class="cart-item-info">
                    <div class="cart-item-brand">${item.product.brand}</div>
                    <div class="cart-item-title">${item.product.name}</div>
                    <div class="cart-item-price">${item.qty} x ${item.product.price.toFixed(2)} €</div>
                </div>
                <button class="remove-item-btn" aria-label="Ukloni proizvod" data-index="${index}">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        cartItemsContainer.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                removeFromCart(parseInt(this.getAttribute('data-index')));
            });
        });

        cartTotalPriceEl.textContent = `${total.toFixed(2)} €`;
    };

    // 5. Open Product Details View
    const openProductDetails = (productId) => {
        const product = products.find(p => p.id === productId);
        if(!product) return;

        modalBody.innerHTML = `
            <div class="modal-img-container">
                <img src="${product.image}" alt="${product.name}" class="modal-img" onerror="handleImageError(event)">
            </div>
            <div class="modal-info">
                <span class="product-brand" style="color:#fff; font-weight:700;">${product.brand}</span>
                <h2 class="product-title" style="font-size: 2.4rem; margin-bottom: 1rem;">${product.name}</h2>
                <div class="product-badge" style="position:relative; top:0; left:0; display:inline-block; margin-bottom: 2.5rem;">${product.category === 'Perfume' ? 'Parfem' : 'Šminka'}</div>
                
                <p class="product-desc">${product.description}</p>
                
                <div style="display:flex; justify-content:space-between; align-items:center; border-top: 1px solid var(--glass-border); padding-top: 2.5rem;">
                    <span style="font-size: 2rem; font-weight:600; color: #fff;">${product.price.toFixed(2)} €</span>
                    <div style="display:flex; align-items:center;">
                        <input type="number" min="1" value="1" id="modal-qty-${product.id}" style="width: 55px; height: 45px; background: rgba(255,255,255,0.05); color: #fff; border: 1px solid rgba(255,255,255,0.1); border-radius: 4px; padding-left: 0.8rem; margin-right: 1rem; font-size: 1.1rem; outline: none;">
                        <button class="btn btn-primary" id="modal-add-to-cart" data-id="${product.id}">
                            <i class="fa-solid fa-cart-shopping" style="margin-right: 0.5rem;"></i> Dodaj
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('modal-add-to-cart').addEventListener('click', function() {
            const qtyInput = document.getElementById(`modal-qty-${product.id}`);
            const qty = parseInt(qtyInput.value) || 1;
            
            addToCart(product.id, qty);
            
            this.innerHTML = '<i class="fa-solid fa-check"></i> Dodano';
            setTimeout(() => {
                this.innerHTML = '<i class="fa-solid fa-cart-shopping" style="margin-right: 0.5rem;"></i> Dodaj';
                qtyInput.value = 1;
            }, 1000);
        });

        overlay.classList.add('active');
        productModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    // 6. Generic Overlay & Modal closing logic
    const closeAllModals = () => {
        overlay.classList.remove('active');
        cartSidebar.classList.remove('open');
        document.querySelectorAll('.modal').forEach(m => m.classList.remove('open'));
        document.body.style.overflow = '';
        
        // Also close mobile nav if it's open when overlay is clicked
        if(navLinks && window.innerWidth <= 768) {
            navLinks.classList.remove('active');
        }
    };

    document.querySelectorAll('.close-modal-action').forEach(btn => {
        btn.addEventListener('click', closeAllModals);
    });
    overlay.addEventListener('click', closeAllModals);

    openCartBtn.addEventListener('click', () => {
        overlay.classList.add('active');
        cartSidebar.classList.add('open');
        document.body.style.overflow = 'hidden';
    });

    document.querySelectorAll('.info-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close mobile menu if it's open
            if(window.innerWidth <= 768) {
                navLinks.classList.remove('active');
            }

            const targetModalId = this.getAttribute('data-target');
            const modalEl = document.getElementById(targetModalId);
            if(modalEl) {
                overlay.classList.add('active');
                modalEl.classList.add('open');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // 7. Category & Brand Filter Interactions
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.dataset.category;
            renderProducts();
        });
    });

    brandSelect.addEventListener('change', (e) => {
        currentBrand = e.target.value;
        renderProducts();
    });

    // Smooth scroll for in-page anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            if(window.innerWidth <= 768) {
                navLinks.classList.remove('active');
            }
            document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Initial Rendering Call
    renderProducts();
    updateCartUI(); 
});
