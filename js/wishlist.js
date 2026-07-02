/**
 * Wishlist Module
 * Handles wishlist operations and price tracking
 */

class WishlistService {
    constructor() {
        this.wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        this.priceTracker = JSON.parse(localStorage.getItem('priceTracker')) || {};
    }
    
    /**
     * Add product to wishlist
     * @param {Object} product - Product object
     */
    addToWishlist(product) {
        if(!this.isInWishlist(product.id)) {
            this.wishlist.push({
                ...product,
                addedAt: new Date(),
                originalPrice: product.price
            });
            this.save();
            this.notifyUser('Added to wishlist');
            return { success: true };
        }
        return { success: false, message: 'Already in wishlist' };
    }
    
    /**
     * Remove product from wishlist
     * @param {string} productId
     */
    removeFromWishlist(productId) {
        this.wishlist = this.wishlist.filter(item => item.id !== productId);
        this.save();
        this.notifyUser('Removed from wishlist');
        return { success: true };
    }
    
    /**
     * Check if product is in wishlist
     * @param {string} productId
     * @returns {boolean}
     */
    isInWishlist(productId) {
        return this.wishlist.some(item => item.id === productId);
    }
    
    /**
     * Get all wishlist items
     * @returns {Array}
     */
    getWishlist() {
        return this.wishlist;
    }
    
    /**
     * Get wishlist count
     * @returns {number}
     */
    getWishlistCount() {
        return this.wishlist.length;
    }
    
    /**
     * Move item to cart
     * @param {string} productId
     */
    moveToCart(productId) {
        const product = this.wishlist.find(item => item.id === productId);
        if(product) {
            // TODO: Call cart.addToCart(product)
            this.removeFromWishlist(productId);
            this.notifyUser('Moved to cart');
            return { success: true };
        }
        return { success: false };
    }
    
    /**
     * Clear entire wishlist
     */
    clearWishlist() {
        this.wishlist = [];
        this.save();
        this.notifyUser('Wishlist cleared');
        return { success: true };
    }
    
    /**
     * Track price changes
     * @param {string} productId
     * @param {number} currentPrice
     */
    trackPriceChange(productId, currentPrice) {
        const item = this.wishlist.find(p => p.id === productId);
        if(item) {
            if(!this.priceTracker[productId]) {
                this.priceTracker[productId] = {
                    originalPrice: item.originalPrice,
                    prices: [{ price: currentPrice, date: new Date() }]
                };
            } else {
                this.priceTracker[productId].prices.push({
                    price: currentPrice,
                    date: new Date()
                });
            }
            localStorage.setItem('priceTracker', JSON.stringify(this.priceTracker));
            
            // Check for price drop
            if(currentPrice < item.originalPrice) {
                this.notifyPriceDrop(item, item.originalPrice, currentPrice);
            }
        }
    }
    
    /**
     * Get price history for a product
     * @param {string} productId
     * @returns {Object}
     */
    getPriceHistory(productId) {
        return this.priceTracker[productId] || null;
    }
    
    /**
     * Get items with price drops
     * @returns {Array}
     */
    getPriceDropItems() {
        return this.wishlist.filter(item => {
            const history = this.getPriceHistory(item.id);
            return history && history.originalPrice > item.price;
        });
    }
    
    /**
     * Sort wishlist
     * @param {string} sortBy - 'price-high', 'price-low', 'newest', 'rating'
     */
    sortWishlist(sortBy) {
        switch(sortBy) {
            case 'price-high':
                this.wishlist.sort((a, b) => b.price - a.price);
                break;
            case 'price-low':
                this.wishlist.sort((a, b) => a.price - b.price);
                break;
            case 'newest':
                this.wishlist.sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt));
                break;
            case 'rating':
                this.wishlist.sort((a, b) => b.rating - a.rating);
                break;
        }
        return this.wishlist;
    }
    
    /**
     * Share wishlist as link
     * @returns {string}
     */
    shareWishlist() {
        const wishlistData = btoa(JSON.stringify(this.wishlist));
        const url = `${window.location.origin}?wishlist=${wishlistData}`;
        return url;
    }
    
    /**
     * Export wishlist as PDF (TODO: implement)
     * @returns {Blob}
     */
    exportAsPDF() {
        // TODO: Implement PDF export using jsPDF
        console.log('PDF export feature coming soon');
    }
    
    /**
     * Import shared wishlist
     * @param {string} wishlistData - Base64 encoded wishlist
     */
    importWishlist(wishlistData) {
        try {
            const imported = JSON.parse(atob(wishlistData));
            this.wishlist = [...this.wishlist, ...imported];
            this.save();
            return { success: true, count: imported.length };
        } catch(error) {
            return { success: false, error: error.message };
        }
    }
    
    /**
     * Get wishlist analytics
     * @returns {Object}
     */
    getAnalytics() {
        const prices = this.wishlist.map(item => item.price);
        return {
            totalItems: this.wishlist.length,
            totalValue: prices.reduce((a, b) => a + b, 0),
            averagePrice: prices.length > 0 ? prices.reduce((a, b) => a + b, 0) / prices.length : 0,
            minPrice: Math.min(...prices),
            maxPrice: Math.max(...prices),
            priceDropCount: this.getPriceDropItems().length
        };
    }
    
    /**
     * Setup price alerts
     * @param {string} productId
     * @param {number} targetPrice
     */
    setPriceAlert(productId, targetPrice) {
        const alerts = JSON.parse(localStorage.getItem('priceAlerts')) || {};
        if(!alerts[productId]) {
            alerts[productId] = [];
        }
        alerts[productId].push({
            targetPrice: targetPrice,
            createdAt: new Date(),
            notified: false
        });
        localStorage.setItem('priceAlerts', JSON.stringify(alerts));
        return { success: true };
    }
    
    /**
     * Check and trigger price alerts
     */
    checkPriceAlerts() {
        const alerts = JSON.parse(localStorage.getItem('priceAlerts')) || {};
        
        Object.keys(alerts).forEach(productId => {
            const item = this.wishlist.find(p => p.id === productId);
            if(item) {
                alerts[productId].forEach(alert => {
                    if(item.price <= alert.targetPrice && !alert.notified) {
                        this.notifyPriceAlert(item, alert.targetPrice);
                        alert.notified = true;
                    }
                });
            }
        });
        
        localStorage.setItem('priceAlerts', JSON.stringify(alerts));
    }
    
    /**
     * Save wishlist to storage
     */
    save() {
        localStorage.setItem('wishlist', JSON.stringify(this.wishlist));
    }
    
    /**
     * Notify user (TODO: integrate with notification system)
     * @param {string} message
     */
    notifyUser(message) {
        console.log('Notification:', message);
        // TODO: Show toast notification
    }
    
    /**
     * Notify about price drop
     * @param {Object} product
     * @param {number} oldPrice
     * @param {number} newPrice
     */
    notifyPriceDrop(product, oldPrice, newPrice) {
        const message = `${product.name} price dropped from ₹${oldPrice} to ₹${newPrice}!`;
        console.log('Price Drop Alert:', message);
        // TODO: Send email/push notification
    }
    
    /**
     * Notify about price alert trigger
     * @param {Object} product
     * @param {number} targetPrice
     */
    notifyPriceAlert(product, targetPrice) {
        const message = `${product.name} is now ₹${targetPrice}!`;
        console.log('Price Alert:', message);
        // TODO: Send email/push notification
    }
    
    /**
     * Sync wishlist with backend (TODO)
     */
    async syncWithBackend() {
        if(!auth.isAuthenticated()) return;
        
        try {
            // TODO: Call backend API
            // const response = await fetch('/api/users/wishlist', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //         'Authorization': `Bearer ${auth.token}`
            //     },
            //     body: JSON.stringify(this.wishlist)
            // });
            
            return { success: true };
        } catch(error) {
            return { success: false, error: error.message };
        }
    }
}

// Create global wishlist instance
const wishlist = new WishlistService();
