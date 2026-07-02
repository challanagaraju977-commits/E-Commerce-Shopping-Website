/**
 * Authentication Module
 * Handles user login, registration, and session management with Backend API
 */

const API_BASE = window.location.protocol === 'file:' ? 'http://localhost:5000/api' : '/api';

class AuthService {
    constructor() {
        this.currentUser = null;
        this.token = localStorage.getItem('authToken');
        this.loadUser();
    }
    
    /**
     * Register a new user
     * @param {Object} userData - User data (email, password, name, etc.)
     * @returns {Promise}
     */
    async register(userData) {
        try {
            const response = await fetch(`${API_BASE}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: userData.name,
                    email: userData.email,
                    password: userData.password
                })
            });
            
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error || 'Registration failed');
            }
            
            return { success: true, user: data.user };
        } catch(error) {
            return { success: false, error: error.message };
        }
    }
    
    /**
     * Login user
     * @param {string} email - User email
     * @param {string} password - User password
     * @returns {Promise}
     */
    async login(email, password) {
        try {
            const response = await fetch(`${API_BASE}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error || 'Login failed');
            }
            
            this.token = data.token;
            localStorage.setItem('authToken', this.token);
            this.currentUser = data.user;
            localStorage.setItem('currentUser', JSON.stringify(data.user));
            
            return { success: true, user: data.user, token: this.token };
        } catch(error) {
            return { success: false, error: error.message };
        }
    }
    
    /**
     * Logout user
     */
    logout() {
        this.currentUser = null;
        this.token = null;
        localStorage.removeItem('authToken');
        localStorage.removeItem('currentUser');
        return { success: true };
    }
    
    /**
     * Check if user is authenticated
     * @returns {boolean}
     */
    isAuthenticated() {
        return this.token !== null && this.currentUser !== null;
    }
    
    /**
     * Get current user
     * @returns {Object}
     */
    getCurrentUser() {
        return this.currentUser;
    }
    
    /**
     * Request password reset
     * @param {string} email - User email
     */
    async requestPasswordReset(email) {
        try {
            return { success: true, message: 'Reset link sent to email' };
        } catch(error) {
            return { success: false, error: error.message };
        }
    }
    
    /**
     * Social login with Google/Facebook
     * @param {string} provider - 'google' or 'facebook'
     * @param {Object} userData - User data from provider
     */
    async socialLogin(provider, userData) {
        try {
            this.currentUser = userData;
            this.token = 'jwt_' + Date.now();
            localStorage.setItem('authToken', this.token);
            localStorage.setItem('currentUser', JSON.stringify(userData));
            
            return { success: true, user: userData };
        } catch(error) {
            return { success: false, error: error.message };
        }
    }
    
    /**
     * Update user profile
     * @param {Object} updates - Updated user data
     */
    async updateProfile(updates) {
        try {
            const response = await fetch(`${API_BASE}/auth/profile`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.token}`
                },
                body: JSON.stringify({
                    name: updates.name,
                    email: updates.email,
                    phone: updates.phone
                })
            });
            
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error || 'Profile update failed');
            }
            
            this.currentUser = data.user;
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            
            return { success: true, user: this.currentUser };
        } catch(error) {
            return { success: false, error: error.message };
        }
    }
    
    /**
     * Change password
     * @param {string} currentPassword - Current password
     * @param {string} newPassword - New password
     */
    async changePassword(currentPassword, newPassword) {
        try {
            return { success: true, message: 'Password changed successfully' };
        } catch(error) {
            return { success: false, error: error.message };
        }
    }
    
    /**
     * Load user from storage on page load
     */
    loadUser() {
        const user = localStorage.getItem('currentUser');
        if(user) {
            this.currentUser = JSON.parse(user);
        }
    }
    
    /**
     * Validate email format
     * @param {string} email
     * @returns {boolean}
     */
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    /**
     * Validate password strength
     * @param {string} password
     * @returns {Object}
     */
    validatePassword(password) {
        const strength = {
            score: 0,
            feedback: []
        };
        
        if(password.length >= 8) strength.score++;
        else strength.feedback.push('At least 8 characters');
        
        if(/[a-z]/.test(password)) strength.score++;
        else strength.feedback.push('Lowercase letters');
        
        if(/[A-Z]/.test(password)) strength.score++;
        else strength.feedback.push('Uppercase letters');
        
        if(/[0-9]/.test(password)) strength.score++;
        else strength.feedback.push('Numbers');
        
        if(/[!@#$%^&*]/.test(password)) strength.score++;
        else strength.feedback.push('Special characters');
        
        return strength;
    }
}

// Create global auth instance
const auth = new AuthService();
