# Quick Start Guide - ElectroHub New Features

Get started with implementing the new e-commerce features in 5 minutes!

---

## What's New?

### ✅ **Already Implemented (Frontend)**

1. **login.html** - User login page
   - Email/password login
   - Social login buttons (Google, Facebook)
   - Forgot password link

2. **wishlist.html** - Wishlist management
   - Add/remove items from wishlist
   - Price tracking
   - Price drop alerts
   - Share wishlist feature

3. **profile.html** - User profile dashboard
   - Edit profile
   - View orders
   - Manage addresses
   - View reviews
   - Account settings

4. **JavaScript Modules** (in `js/` folder)
   - `auth.js` - Authentication logic
   - `cart.js` - Shopping cart management
   - `wishlist.js` - Wishlist operations
   - `payment.js` - Payment processing
   - `recommendations.js` - AI recommendations

---

## Quick Setup (5 Minutes)

### Step 1: Include JavaScript Files

Add these to your HTML pages:

```html
<!-- Include all feature modules -->
<script src="js/auth.js"></script>
<script src="js/cart.js"></script>
<script src="js/wishlist.js"></script>
<script src="js/payment.js"></script>
<script src="js/recommendations.js"></script>
```

### Step 2: Login Feature

Link the login page in navigation:

```html
<nav>
    <ul>
        <li><a href="login.html">Login</a></li>
        <li><a href="register.html">Register</a></li>
        <li><a href="profile.html">Profile</a></li>
    </ul>
</nav>
```

### Step 3: Add Wishlist to Products

Add heart button to product cards:

```html
<div class="product-card">
    <img src="product.jpg" alt="product">
    <h3>Product Name</h3>
    <p>₹999</p>
    <button onclick="addToWishlist(productData)">
        <i class="fa fa-heart"></i> Add to Wishlist
    </button>
</div>

<script>
function addToWishlist(product) {
    const result = wishlist.addToWishlist(product);
    if(result.success) {
        alert('Added to wishlist!');
    }
}
</script>
```

### Step 4: Update Cart

Update existing cart code:

```javascript
// Add to cart
function addToCart(product, qty = 1) {
    const result = cart.addToCart(product, qty);
    document.getElementById('cartCount').innerText = cart.getCartCount();
}

// Show cart total
function updateCartDisplay() {
    const total = cart.getGrandTotal();
    document.getElementById('cartTotal').innerText = '₹' + total;
}
```

---

## Features Overview

### 1. **Authentication (auth.js)**

```javascript
// Register new user
auth.register({
    email: 'user@email.com',
    password: 'Password123!',
    name: 'John Doe'
});

// Login
auth.login('user@email.com', 'Password123!');

// Check if logged in
if(auth.isAuthenticated()) {
    console.log('User:', auth.getCurrentUser());
}

// Logout
auth.logout();
```

### 2. **Shopping Cart (cart.js)**

```javascript
// Add item
cart.addToCart({id: '1', name: 'iPhone', price: 50000}, 1);

// Apply coupon
cart.applyCoupon('SAVE10');  // 10% off
cart.applyCoupon('SAVE20');  // 20% off
cart.applyCoupon('FLAT500'); // ₹500 off

// Get total
const total = cart.getGrandTotal();
const subtotal = cart.getSubtotal();
const discount = cart.getTotalDiscount();
```

**Available Coupons:**
- SAVE10 - 10% off
- SAVE20 - 20% off  
- FLAT500 - ₹500 off
- WELCOME50 - ₹50 off

### 3. **Wishlist (wishlist.js)**

```javascript
// Add to wishlist
wishlist.addToWishlist(productData);

// Remove from wishlist
wishlist.removeFromWishlist('product_id');

// Check if in wishlist
if(wishlist.isInWishlist('product_id')) {
    console.log('Already in wishlist');
}

// Get all items
const items = wishlist.getWishlist();

// Get analytics
const stats = wishlist.getAnalytics();
console.log(stats.totalValue); // Total wishlist value
console.log(stats.priceDropCount); // Items with price drops

// Setup price alert
wishlist.setPriceAlert('product_id', 40000); // Alert when price ≤ ₹40000
```

### 4. **Payments (payment.js)**

```javascript
// Razorpay (Recommended for India)
const options = await payment.initiateRazorpayPayment(99999, orderData);
// Opens Razorpay modal

// Stripe
const intent = await payment.initiateStripePayment(99999, orderData);
// Returns client secret for frontend processing

// PayPal
const order = await payment.initiatePayPalPayment(99999, orderData);

// Refund
payment.refundPayment('txn_id', 50000, 'User requested refund');

// EMI Options
const emiPlans = payment.getEMIOptions(100000);
// [{months: 3, monthlyAmount: 33333, interest: 0}, ...]
```

### 5. **AI Recommendations (recommendations.js)**

```javascript
// Track when user views a product
recommendations.trackProductView('prod_123', productData);

// Get personalized recommendations
const recs = recommendations.getPersonalizedRecommendations(10);

// Get "Frequently Bought Together"
const related = recommendations.getFrequentlyBoughtTogether('prod_123', 3);

// Get user profile for analytics
const profile = recommendations.getUserProfile();
console.log(profile.favoriteCategories);
console.log(profile.priceRange);

// Get trending products
const trending = recommendations.getTrendingProducts(5);
```

---

## File Structure After Update

```
Ecommerce-Website-main/
├── index.html .......................... Home page
├── index2.html ......................... Products page
├── login.html .......................... Login page (NEW)
├── register.html ....................... Register page
├── wishlist.html ....................... Wishlist page (NEW)
├── profile.html ........................ User profile (NEW)
├── checkout.html ....................... Checkout page (already exists)
│
├── js/
│   ├── auth.js ......................... Authentication (NEW)
│   ├── cart.js ......................... Cart management (NEW)
│   ├── wishlist.js ..................... Wishlist operations (NEW)
│   ├── payment.js ...................... Payment processing (NEW)
│   ├── recommendations.js .............. AI recommendations (NEW)
│   ├── main.js ......................... Original JS
│   └── app2.js ......................... Original JS
│
├── README.md ........................... Updated with all features
├── BACKEND_SETUP.md .................... Backend setup guide (NEW)
├── FEATURES_GUIDE.md ................... Feature implementation guide (NEW)
└── [other files unchanged]
```

---

## How to Navigate Features

### For Users:
1. **Register** → login.html
2. **Browse** → index2.html
3. **Add to Cart** → Uses cart.js
4. **Add to Wishlist** → wishlist.html
5. **Checkout** → checkout.html (with payment.js)
6. **View Profile** → profile.html

### For Developers:
1. **Auth logic** → Read `js/auth.js`
2. **Cart logic** → Read `js/cart.js`
3. **Feature guide** → Read `FEATURES_GUIDE.md`
4. **Backend setup** → Read `BACKEND_SETUP.md`

---

## Testing the Features

### Test Login
1. Open `login.html`
2. Register a new account (auto-saved in localStorage)
3. Login with credentials
4. Verify redirects to home page

### Test Wishlist
1. Go to Products page
2. Click "Add to Wishlist" on any product
3. Open `wishlist.html`
4. See wishlist items

### Test Cart & Payment
1. Add items to cart
2. Apply coupon code
3. View checkout page
4. Select payment method (demo mode)

### Test Profile
1. Login first
2. Open `profile.html`
3. View orders, addresses, reviews
4. Edit profile information

---

## Local Storage Data

The app stores data in browser localStorage:

```
localStorage keys:
- authToken .................... JWT token
- currentUser .................. Logged in user data
- cart ......................... Cart items
- wishlist ..................... Wishlist items
- browsingHistory .............. Product views
- purchaseHistory .............. Purchase history
- priceTracker ................. Price history
- discounts .................... Applied coupons
- transactions ................. Payment history
```

**To clear all data:**
```javascript
// In browser console
Object.keys(localStorage).forEach(key => localStorage.removeItem(key));
```

---

## Next Steps

### For Testing:
1. ✅ Test all new pages in browser
2. ✅ Test localStorage functionality
3. ✅ Verify coupon codes work
4. ✅ Check payment gateway integration (demo)

### For Development:
1. 🔧 Setup backend server (see BACKEND_SETUP.md)
2. 🔧 Connect to real database
3. 🔧 Integrate payment gateways
4. 🔧 Setup email notifications
5. 🔧 Deploy to production

### For Production:
1. 🚀 Set up SSL/HTTPS
2. 🚀 Configure environment variables
3. 🚀 Setup monitoring & logging
4. 🚀 Create backup system
5. 🚀 Setup CI/CD pipeline

---

## Common Tasks

### Add a New Product
```javascript
// Frontend - mock data
const newProduct = {
    id: 'prod_new',
    name: 'New Product',
    price: 25000,
    category: 'electronics',
    rating: 4.5,
    image: 'images/product.jpg'
};

// In production, call backend API
// POST /api/products (requires admin auth)
```

### Update User Profile
```javascript
const result = await auth.updateProfile({
    firstName: 'Updated',
    phone: '+91 98765 43210'
});
```

### Check Cart Total
```javascript
console.log('Subtotal: ₹' + cart.getSubtotal());
console.log('Discount: ₹' + cart.getTotalDiscount());
console.log('Tax: ₹' + cart.calculateTax());
console.log('Shipping: ₹' + cart.calculateShipping());
console.log('Total: ₹' + cart.getGrandTotal());
```

---

## Troubleshooting

### Issue: Features not working
**Solution:** Check browser console for errors, ensure all JS files are included

### Issue: Data not persisting
**Solution:** Check if localStorage is enabled, clear cache

### Issue: Login not working
**Solution:** Register first, check email in localStorage under 'users'

### Issue: Cart total not updating
**Solution:** Call `cart.save()` after modifications

---

## Performance Notes

- All data stored in browser localStorage (max 5-10MB)
- For production, use backend database
- Implement pagination for large datasets
- Use lazy loading for images
- Cache API responses

---

## Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers

---

## Useful Links

- **HTML/CSS/JS Tutorial**: https://www.w3schools.com
- **Bootstrap Docs**: https://getbootstrap.com
- **Font Awesome Icons**: https://fontawesome.com
- **LocalStorage API**: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

---

## Get Help

- Check `README.md` for project overview
- Read `FEATURES_GUIDE.md` for detailed implementation
- Read `BACKEND_SETUP.md` for backend setup
- Review the JavaScript files for code documentation

---

**Happy Coding! 🚀**

