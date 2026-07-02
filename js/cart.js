/**
 * Shopping Cart Module
 * Handles cart operations, discounts, and checkout
 */

class CartService {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cart')) || [];
        this.discounts = JSON.parse(localStorage.getItem('discounts')) || [];
    }
    
    /**
     * Add product to cart
     * @param {Object} product - Product object
     * @param {number} quantity - Quantity to add
     */
    addToCart(product, quantity = 1) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if(existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                ...product,
                quantity: quantity,
                addedAt: new Date()
            });
        }
        
        this.save();
        this.notifyUser(`Added ${quantity} x ${product.name} to cart`);
        return { success: true, cartCount: this.items.length };
    }
    
    /**
     * Remove product from cart
     * @param {string} productId
     */
    removeFromCart(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
        return { success: true };
    }
    
    /**
     * Update product quantity
     * @param {string} productId
     * @param {number} quantity
     */
    updateQuantity(productId, quantity) {
        const item = this.items.find(i => i.id === productId);
        if(item) {
            if(quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                item.quantity = quantity;
                this.save();
            }
            return { success: true };
        }
        return { success: false };
    }
    
    /**
     * Get all cart items
     * @returns {Array}
     */
    getCartItems() {
        return this.items;
    }
    
    /**
     * Get cart count
     * @returns {number}
     */
    getCartCount() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }
    
    /**
     * Calculate subtotal
     * @returns {number}
     */
    getSubtotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
    
    /**
     * Calculate total discount
     * @returns {number}
     */
    getTotalDiscount() {
        let discount = 0;
        
        this.discounts.forEach(coupon => {
            if(coupon.type === 'percentage') {
                discount += this.getSubtotal() * (coupon.value / 100);
            } else if(coupon.type === 'fixed') {
                discount += coupon.value;
            }
        });
        
        return Math.min(discount, this.getSubtotal()); // Discount can't exceed subtotal
    }
    
    /**
     * Calculate taxes (18% GST in India)
     * @returns {number}
     */
    calculateTax() {
        const subtotal = this.getSubtotal() - this.getTotalDiscount();
        return subtotal * 0.18; // 18% GST
    }
    
    /**
     * Calculate shipping
     * @param {Object} shippingAddress
     * @returns {number}
     */
    calculateShipping(shippingAddress) {
        const subtotal = this.getSubtotal() - this.getTotalDiscount();
        
        // Free shipping above ₹500
        if(subtotal >= 500) {
            return 0;
        }
        
        // Standard shipping ₹50
        return 50;
    }
    
    /**
     * Get grand total
     * @param {Object} shippingAddress - Optional shipping address
     * @returns {number}
     */
    getGrandTotal(shippingAddress = null) {
        const subtotal = this.getSubtotal();
        const discount = this.getTotalDiscount();
        const tax = this.calculateTax();
        const shipping = shippingAddress ? this.calculateShipping(shippingAddress) : 0;
        
        return subtotal - discount + tax + shipping;
    }
    
    /**
     * Apply coupon/discount code
     * @param {string} couponCode
     */
    applyCoupon(couponCode) {
        // TODO: Call backend to validate coupon
        const validCoupons = {
            'SAVE10': { type: 'percentage', value: 10, description: '10% off' },
            'SAVE20': { type: 'percentage', value: 20, description: '20% off' },
            'FLAT500': { type: 'fixed', value: 500, description: '₹500 off' },
            'WELCOME50': { type: 'fixed', value: 50, description: '₹50 off' }
        };
        
        if(validCoupons[couponCode]) {
            // Check if coupon already applied
            if(!this.discounts.find(d => d.code === couponCode)) {
                this.discounts.push({
                    code: couponCode,
                    ...validCoupons[couponCode],
                    appliedAt: new Date()
                });
                localStorage.setItem('discounts', JSON.stringify(this.discounts));
                return { success: true, message: `Coupon applied! ${validCoupons[couponCode].description}` };
            }
            return { success: false, message: 'Coupon already applied' };
        }
        
        return { success: false, message: 'Invalid coupon code' };
    }
    
    /**
     * Remove coupon
     * @param {string} couponCode
     */
    removeCoupon(couponCode) {
        this.discounts = this.discounts.filter(d => d.code !== couponCode);
        localStorage.setItem('discounts', JSON.stringify(this.discounts));
        return { success: true };
    }
    
    /**
     * Get available discounts
     * @returns {Array}
     */
    getDiscounts() {
        return this.discounts;
    }
    
    /**
     * Clear cart
     */
    clearCart() {
        this.items = [];
        this.discounts = [];
        this.save();
        localStorage.removeItem('discounts');
        return { success: true };
    }
    
    /**
     * Check inventory
     * @returns {Array} Out of stock items
     */
    checkInventory() {
        // TODO: Call backend to check actual inventory
        return [];
    }
    
    /**
     * Prepare order data for checkout
     * @param {Object} shippingAddress
     * @param {Object} billingAddress
     */
    prepareOrder(shippingAddress, billingAddress) {
        return {
            items: this.items,
            subtotal: this.getSubtotal(),
            discount: this.getTotalDiscount(),
            tax: this.calculateTax(),
            shipping: this.calculateShipping(shippingAddress),
            total: this.getGrandTotal(shippingAddress),
            discounts: this.discounts,
            shippingAddress: shippingAddress,
            billingAddress: billingAddress,
            createdAt: new Date()
        };
    }
    
    /**
     * Estimate delivery date
     * @param {Object} shippingAddress
     * @returns {Date}
     */
    estimateDelivery(shippingAddress) {
        // TODO: Calculate based on shipping method and location
        const today = new Date();
        const deliveryDate = new Date(today.setDate(today.getDate() + 5)); // 5 days by default
        return deliveryDate;
    }
    
    /**
     * Get recommended products based on cart
     * @returns {Array}
     */
    getRecommendations() {
        // TODO: Call recommendations.js to get AI recommendations
        return [];
    }
    
    /**
     * Save cart to storage
     */
    save() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }
    
    /**
     * Notify user
     * @param {string} message
     */
    notifyUser(message) {
        console.log('Cart Notification:', message);
        // TODO: Show toast notification
    }
    
    /**
     * Save abandoned cart (for recovery email)
     */
    saveAbandonedCart() {
        if(this.items.length > 0) {
            localStorage.setItem('abandonedCart', JSON.stringify({
                items: this.items,
                discounts: this.discounts,
                savedAt: new Date()
            }));
        }
    }
    
    /**
     * Recover abandoned cart
     */
    recoverCart() {
        const abandoned = localStorage.getItem('abandonedCart');
        if(abandoned) {
            const data = JSON.parse(abandoned);
            this.items = data.items;
            this.discounts = data.discounts;
            this.save();
            localStorage.removeItem('abandonedCart');
            return { success: true };
        }
        return { success: false };
    }
    
    /**
     * Export cart as JSON
     */
    exportCart() {
        const data = {
            items: this.items,
            discounts: this.discounts,
            exportedAt: new Date()
        };
        return JSON.stringify(data, null, 2);
    }
    
    /**
     * Sync cart with backend
     */
    async syncWithBackend() {
        if(!auth.isAuthenticated()) return;
        
        try {
            // TODO: Call backend API
            // const response = await fetch('/api/cart/sync', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //         'Authorization': `Bearer ${auth.token}`
            //     },
            //     body: JSON.stringify(this.items)
            // });
            
            return { success: true };
        } catch(error) {
            return { success: false, error: error.message };
        }
    }
}

// Create global cart instance
const cart = new CartService();
