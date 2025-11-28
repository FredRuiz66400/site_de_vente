// Products data
        const products = [
            {
                id: 1,
                name: "Montre Élégance",
                price: 249,
                category: "accessories",
                description: "Montre automatique de luxe avec cadran en nacre et bracelet en cuir véritable. Mouvement suisse précis avec réserve de marche de 42 heures. Étanche jusqu'à 50m.",
                image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=764&q=80"
            },
            {
                id: 2,
                name: "Casque Audio Pro",
                price: 179,
                category: "electronics",
                description: "Casque audio sans fil avec réduction de bruit active. Son haute fidélité avec basses profondes. Autonomie de 30 heures avec charge rapide USB-C.",
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=799&q=80"
            },
            {
                id: 3,
                name: "Chaussures Performance",
                price: 129,
                category: "fashion",
                description: "Chaussures de sport légères avec amorti haute performance. Semelle extérieure en caoutchouc durable pour une excellente traction. Confort optimal pour les longues sessions.",
                image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
            },
            {
                id: 4,
                name: "Sac à Dos Urbain",
                price: 89,
                category: "accessories",
                description: "Sac à dos élégant et fonctionnel avec compartiment pour ordinateur jusqu'à 15 pouces. Matière résistante à l'eau et multiples poches organisatrices.",
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
            },
            {
                id: 5,
                name: "Smartphone Premium",
                price: 899,
                category: "electronics",
                description: "Dernier modèle avec écran AMOLED 6.7 pouces, triple caméra 108MP, processeur ultra-rapide et batterie longue durée. Compatible 5G et charge sans fil.",
                image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=764&q=80"
            },
            {
                id: 6,
                name: "Veste en Cuir",
                price: 299,
                category: "fashion",
                description: "Veste en cuir véritable 100% mouton, doublure en soie. Coupe ajustée avec fermeture à glissière et poches latérales. Style intemporel et durable.",
                image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
            }
        ];

        // Cart functionality
        let cart = [];
        let currentProductId = null;
        let currentQuantity = 1;

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            renderProducts();
            initCarousel();
            setupEventListeners();
        });

        // Page navigation
        function showPage(pageId) {
            document.querySelectorAll('.page').forEach(page => {
                page.classList.add('hidden');
            });
            document.getElementById(`${pageId}-page`).classList.remove('hidden');
            
            if (pageId === 'products') {
                renderProducts();
                initCarousel();
            }
        }

        // Render products grid
        function renderProducts(filter = 'all') {
            const productsGrid = document.querySelector('#products-page .grid');
            productsGrid.innerHTML = '';

            const filteredProducts = filter === 'all' 
                ? products 
                : products.filter(p => p.category === filter);

            filteredProducts.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card bg-white rounded-xl overflow-hidden shadow-md fade-in';
                productCard.innerHTML = `
                    <img src="${product.image}" 
                         alt="${product.name}" 
                         class="w-full h-64 object-cover cursor-pointer" 
                         onclick="showProductModal(${product.id})">
                    <div class="p-6">
                        <h3 class="text-xl font-semibold mb-2">${product.name}</h3>
                        <p class="text-gray-600 mb-4">${product.description.substring(0, 60)}...</p>
                        <div class="flex justify-between items-center">
                            <span class="text-2xl font-bold text-purple-700">${product.price}€</span>
                            <button class="btn-primary px-4 py-2 rounded-md" onclick="addToCart(${product.id})">
                                <i class="fas fa-cart-plus mr-2"></i>Ajouter
                            </button>
                        </div>
                    </div>
                `;
                productsGrid.appendChild(productCard);
            });
        }

        // Initialize carousel
        function initCarousel() {
            const carousel = document.getElementById('carousel');
            const indicators = document.querySelector('#products-page .flex.justify-center');
            
            carousel.innerHTML = '';
            indicators.innerHTML = '';

            products.forEach((product, index) => {
                // Carousel items
                const item = document.createElement('div');
                item.className = `carousel-item h-full w-full ${index === 0 ? 'active' : ''}`;
                item.innerHTML = `
                    <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover">
                    <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                        <h3 class="text-2xl font-bold text-white">${product.name}</h3>
                        <p class="text-white">${product.price}€</p>
                        <button class="btn-primary mt-2 px-4 py-2 rounded-md" onclick="showProductModal(${product.id})">
                            Voir détails
                        </button>
                    </div>
                `;
                carousel.appendChild(item);

                // Indicators
                const indicator = document.createElement('button');
                indicator.className = `w-3 h-3 rounded-full ${index === 0 ? 'bg-purple-700' : 'bg-gray-300'}`;
                indicator.onclick = () => goToSlide(index);
                indicators.appendChild(indicator);
            });
        }

        // Carousel navigation
        let currentSlide = 0;
        const totalSlides = products.length;

        function goToSlide(index) {
            const items = document.querySelectorAll('.carousel-item');
            const indicators = document.querySelectorAll('#products-page .flex.justify-center button');
            
            items.forEach(item => item.classList.remove('active'));
            indicators.forEach(ind => ind.classList.replace('bg-purple-700', 'bg-gray-300'));
            
            items[index].classList.add('active');
            indicators[index].classList.replace('bg-gray-300', 'bg-purple-700');
            currentSlide = index;
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            goToSlide(currentSlide);
        }

        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            goToSlide(currentSlide);
        }

        // Product modal
        function showProductModal(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            currentProductId = productId;
            currentQuantity = 1;

            document.getElementById('modal-product-image').src = product.image;
            document.getElementById('modal-product-name').textContent = product.name;
            document.getElementById('modal-product-price').textContent = `${product.price}€`;
            document.getElementById('modal-product-description').textContent = product.description;
            document.getElementById('product-quantity').textContent = currentQuantity;
            
            document.getElementById('modal-add-to-cart').onclick = () => addToCart(productId, currentQuantity);
            
            document.getElementById('product-modal').classList.add('active');
        }

        // Cart functions
        function addToCart(productId, quantity = 1) {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            const existingItem = cart.find(item => item.id === productId);
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                cart.push({
                    id: productId,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: quantity
                });
            }

            updateCart();
            showNotification();
        }

        function updateCart() {
            const cartCount = document.getElementById('cart-count');
            const cartItems = document.getElementById('cart-items');
            const cartTotal = document.getElementById('cart-total');

            cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
            
            if (cart.length === 0) {
                cartItems.innerHTML = '<p class="text-gray-500 text-sm">Votre panier est vide</p>';
            } else {
                cartItems.innerHTML = cart.map(item => `
                    <div class="flex items-center py-2 border-b">
                        <img src="${item.image}" alt="${item.name}" class="w-12 h-12 object-cover rounded mr-3">
                        <div class="flex-1">
                            <h5 class="font-medium">${item.name}</h5>
                            <p class="text-sm text-gray-600">${item.quantity} x ${item.price}€</p>
                        </div>
                        <button class="text-red-500" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                `).join('');
            }

            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            cartTotal.textContent = `${total}€`;
        }

        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCart();
        }

        // Quantity controls
        function increaseQuantity() {
            currentQuantity++;
            document.getElementById('product-quantity').textContent = currentQuantity;
        }

        function decreaseQuantity() {
            if (currentQuantity > 1) {
                currentQuantity--;
                document.getElementById('product-quantity').textContent = currentQuantity;
            }
        }

        // Notification
        function showNotification() {
            const notification = document.getElementById('notification');
            notification.classList.remove('hidden');
            setTimeout(() => {
                notification.classList.add('hidden');
            }, 3000);
        }

        // Event listeners
        function setupEventListeners() {
            // Category filters
            document.querySelectorAll('.category-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const category = this.dataset.category;
                    document.querySelectorAll('.category-btn').forEach(b => {
                        if (b === this) {
                            b.classList.replace('bg-gray-200', 'bg-purple-700');
                            b.classList.add('text-white');
                        } else {
                            b.classList.replace('bg-purple-700', 'bg-gray-200');
                            b.classList.remove('text-white');
                        }
                    });
                    renderProducts(category);
                });
            });

            // Carousel controls
            document.getElementById('next-btn').addEventListener('click', nextSlide);
            document.getElementById('prev-btn').addEventListener('click', prevSlide);

            // Auto-rotate carousel
            setInterval(nextSlide, 5000);

            // Close modal
            document.getElementById('close-modal').addEventListener('click', function() {
                document.getElementById('product-modal').classList.remove('active');
            });

            // Cart dropdown
            document.getElementById('cart-btn').addEventListener('click', function() {
                document.getElementById('cart-dropdown').classList.toggle('hidden');
            });

            // Mobile menu
            document.getElementById('mobile-menu-btn').addEventListener('click', function() {
                document.getElementById('mobile-menu').classList.toggle('hidden');
            });

            // Contact form
            document.getElementById('contact-form').addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Merci pour votre message! Nous vous contacterons bientôt.');
                this.reset();
            });
        }

        // Make functions available globally
        window.showPage = showPage;
        window.showProductModal = showProductModal;
        window.addToCart = addToCart;
        window.removeFromCart = removeFromCart;
        window.increaseQuantity = increaseQuantity;
        window.decreaseQuantity = decreaseQuantity;