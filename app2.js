/**
 * Product Details Module - index2.html
 * Fetches and displays dynamic product information from the backend API
 */

const API_BASE = window.location.protocol === 'file:' ? 'http://localhost:5000/api' : '/api';

$(document).ready(async () => {
    let currentProduct = {
        id: 'prod_unicorn',
        name: 'Giant Unicorn Plush',
        price: 99.99,
        image: 'img/product1.png'
    };

    // Parse product ID from URL query string
    const urlParams = new URLSearchParams(window.location.search);
    let productId = urlParams.get('id');

    // Load product from API
    try {
        let productUrl = `${API_BASE}/products`;
        if (productId) {
            productUrl += `/${productId}`;
        }
        
        const response = await fetch(productUrl);
        const data = await response.json();

        let apiProduct = null;
        if (Array.isArray(data)) {
            // If no ID was specified, load the first item in the catalog
            apiProduct = data[0];
        } else if (data && !data.error) {
            apiProduct = data;
        }

        if (apiProduct) {
            currentProduct = {
                id: apiProduct.id,
                name: apiProduct.name,
                price: apiProduct.price,
                image: apiProduct.image || 'images/iphonex-phone.jpg',
                description: apiProduct.description || '',
                brand: apiProduct.brand || ''
            };

            // Update UI elements
            $('#productTitle').html(`${currentProduct.name} <span class="badge badge-secondary">In Stock</span>`);
            $('#productBrand').text(`Brand: ${currentProduct.brand}`);
            $('#productPrice').text(`₹${currentProduct.price.toLocaleString()}`);
            $('#productDescription').text(currentProduct.description);

            // Update details specifications
            $('#productDetails').html(`
                <ul>
                    <li>SKU: ${apiProduct.sku || 'N/A'}</li>
                    <li>Category: ${apiProduct.category ? apiProduct.category.name : 'Electronics'}</li>
                    <li>Stock Status: ${apiProduct.stock > 0 ? `${apiProduct.stock} units available` : 'Out of stock'}</li>
                    <li>Customer Rating: ${apiProduct.rating || '4.5'} / 5.0 (${apiProduct.reviewCount || '10'} reviews)</li>
                </ul>
            `);

            // Update Carousel images
            $('.carousel-item img').attr('src', currentProduct.image);

            // Load similar products dynamically
            try {
                const allRes = await fetch(`${API_BASE}/products`);
                const allProducts = await allRes.json();
                const similarContainer = document.getElementById('similarItemsContainer');
                if (similarContainer && Array.isArray(allProducts)) {
                    const filtered = allProducts.filter(p => p.id !== currentProduct.id).slice(0, 4);
                    let similarHtml = '';
                    filtered.forEach(p => {
                        similarHtml += `
                            <div class="col-md-3 col-6 mb-3">
                                <a href="index2.html?id=${p.id}" style="text-decoration: none; color: inherit;">
                                    <div class="glass-card" style="height: 100%;">
                                        <img src="${p.image || 'images/iphonex-phone.jpg'}" alt="${p.name}" style="width: 100%; height: 140px; object-fit: contain; margin-bottom: 10px; border-radius: 8px;">
                                        <h6 style="font-weight: 700; margin-bottom: 5px; font-size: 0.95rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--text-main);">${p.name}</h6>
                                        <div style="color: var(--glow-indigo); font-weight: bold; font-size: 0.9rem;">₹${p.price.toLocaleString()}</div>
                                    </div>
                                </a>
                            </div>
                        `;
                    });
                    similarContainer.innerHTML = similarHtml;
                }
            } catch (simErr) {
                console.warn('Error loading similar products:', simErr);
            }
        }
    } catch (err) {
        console.warn('API error loading product, using fallback:', err);
    }

    // Track product view for recommendations
    if (typeof recommendations !== 'undefined') {
        recommendations.trackProductView(currentProduct.id, currentProduct);
    }

    // Hook up Add to Cart form
    $('#quantityOfUnicornsForm').off('submit').on('submit', (e) => {
        e.preventDefault();
        
        const qtySelect = document.getElementById('quantityOfUnicorns');
        const quantity = parseInt(qtySelect.value) || 1;

        if (typeof cart !== 'undefined') {
            const result = cart.addToCart(currentProduct, quantity);
            if (result.success) {
                alert(`Added ${quantity} x "${currentProduct.name}" to cart!`);
                if (typeof updateNavbar === 'function') {
                    updateNavbar();
                }
            }
        }
    });

    // Chat popover handler
    $('#chatPopover').off('click').on('click', () => {
        alert('Chat support: Our representatives are offline right now. Please check back later!');
    });
});