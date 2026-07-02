/**
 * Navbar Synchronization Module
 * Automatically handles cart/wishlist badges and updates login/profile links.
 */

document.addEventListener('DOMContentLoaded', () => {
    updateNavbar();
});

function updateNavbar() {
    const userLoggedIn = auth.isAuthenticated();
    const currentUser = auth.getCurrentUser();
    const cartCount = cart.getCartCount();
    const wishlistCount = wishlist.getWishlistCount();

    // 1. Update `#menu-items` (index, wishlist, profile, etc.)
    const menuItems = document.getElementById('menu-items');
    if (menuItems) {
        let html = `
            <li><a href="index.html">Home</a></li>
            <li><a href="index2.html">Products</a></li>
            <li><a href="about.html">About</a></li>
            <li><a href="contact.html">Contact</a></li>
        `;
        if (userLoggedIn) {
            html += `
                <li><a href="wishlist.html">Wishlist <span class="badge badge-secondary" style="font-size: 10px; padding: 2px 5px;">${wishlistCount}</span></a></li>
                <li><a href="profile.html">Profile</a></li>
            `;
            if (currentUser && currentUser.role === 'admin') {
                html += `<li><a href="admin.html" style="color: #818cf8; font-weight: 700;"><i class="fa fa-dashboard"></i> Admin</a></li>`;
            }
            html += `
                <li><a href="#" id="logoutBtn">Logout</a></li>
            `;
        } else {
            html += `
                <li><a href="login.html">Login</a></li>
                <li><a href="register.html">Register</a></li>
            `;
        }
        menuItems.innerHTML = html;

        // Bind logout action
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if (confirm('Are you sure you want to logout?')) {
                    auth.logout();
                    alert('Logged out successfully!');
                    window.location.href = 'index.html';
                }
            });
        }
    }

    // 2. Update index2.html Bootstrap navbar
    const signUpLink = document.querySelector('.signUpButton');
    if (signUpLink) {
        if (userLoggedIn) {
            signUpLink.innerHTML = `<i class="fas fa-user"></i> Profile (${currentUser.name || currentUser.email})`;
            signUpLink.setAttribute('href', 'profile.html');
            signUpLink.removeAttribute('data-toggle');
            signUpLink.removeAttribute('data-target');

            const navList = signUpLink.closest('.navbar-nav');
            if (navList && currentUser && currentUser.role === 'admin' && !document.getElementById('navAdminItem')) {
                const adminLi = document.createElement('li');
                adminLi.className = 'nav-item';
                adminLi.id = 'navAdminItem';
                adminLi.innerHTML = `<a class="nav-link" href="admin.html" style="color: #818cf8; font-weight: bold;"><i class="fas fa-chart-line"></i> Admin Portal</a>`;
                navList.insertBefore(adminLi, signUpLink.parentElement);
            }

            if (navList && !document.getElementById('navLogoutItem')) {
                const logoutLi = document.createElement('li');
                logoutLi.className = 'nav-item';
                logoutLi.id = 'navLogoutItem';
                logoutLi.innerHTML = `<a class="nav-link" href="#" id="logoutBtn2"><i class="fas fa-sign-out-alt"></i> Logout</a>`;
                navList.insertBefore(logoutLi, signUpLink.parentElement.nextSibling);

                document.getElementById('logoutBtn2').addEventListener('click', (e) => {
                    e.preventDefault();
                    if (confirm('Are you sure you want to logout?')) {
                        auth.logout();
                        alert('Logged out successfully!');
                        window.location.href = 'index.html';
                    }
                });
            }
        } else {
            signUpLink.innerHTML = `<i class="fas fa-user"></i> Sign In / Register`;
            signUpLink.setAttribute('href', 'login.html');
            signUpLink.removeAttribute('data-toggle');
            signUpLink.removeAttribute('data-target');
        }
    }

    // 3. Update Cart Image wrapper link & badge
    const cartImg = document.querySelector('.cart-img');
    if (cartImg) {
        const parent = cartImg.parentElement;
        if (parent && parent.tagName !== 'A') {
            const link = document.createElement('a');
            link.href = 'checkout.html';
            link.style.position = 'relative';
            link.style.display = 'inline-block';

            parent.insertBefore(link, cartImg);
            link.appendChild(cartImg);

            const badge = document.createElement('span');
            badge.className = 'badge badge-warning cart-badge';
            badge.style.position = 'absolute';
            badge.style.top = '-5px';
            badge.style.right = '-5px';
            badge.style.fontSize = '10px';
            badge.style.padding = '3px 6px';
            badge.style.borderRadius = '50%';
            badge.textContent = cartCount;
            link.appendChild(badge);
        } else if (parent && parent.tagName === 'A') {
            parent.href = 'checkout.html';
            let badge = parent.querySelector('.cart-badge');
            if (!badge) {
                badge = document.createElement('span');
                badge.className = 'badge badge-warning cart-badge';
                badge.style.position = 'absolute';
                badge.style.top = '-5px';
                badge.style.right = '-5px';
                badge.style.fontSize = '10px';
                badge.style.padding = '3px 6px';
                badge.style.borderRadius = '50%';
                parent.appendChild(badge);
            }
            badge.textContent = cartCount;
        }
    }

    // 4. Update index2.html cart Items badge
    const cartItems = document.getElementById('cartItems');
    if (cartItems) {
        cartItems.textContent = cartCount;
        const cartLink = cartItems.closest('a');
        if (cartLink) {
            cartLink.href = 'checkout.html';
        }
    }
}
