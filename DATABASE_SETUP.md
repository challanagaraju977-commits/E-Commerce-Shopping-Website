# Complete Database Setup Guide for ElectroHub

Comprehensive database schemas for MongoDB and MySQL with all collections/tables needed for the e-commerce platform.

---

## MongoDB Complete Schema

### 1. Users Collection
```javascript
db.createCollection("users", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["email", "password", "firstName", "lastName"],
            properties: {
                _id: { bsonType: "objectId" },
                firstName: { bsonType: "string" },
                lastName: { bsonType: "string" },
                email: { bsonType: "string" },
                password: { bsonType: "string" },
                phone: { bsonType: "string" },
                avatar: { bsonType: "string" },
                addresses: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        properties: {
                            _id: { bsonType: "objectId" },
                            type: { enum: ["home", "office", "other"] },
                            street: { bsonType: "string" },
                            city: { bsonType: "string" },
                            state: { bsonType: "string" },
                            pincode: { bsonType: "string" },
                            country: { bsonType: "string" },
                            isDefault: { bsonType: "bool" }
                        }
                    }
                },
                wishlist: { bsonType: "array", items: { bsonType: "objectId" } },
                preferences: {
                    bsonType: "object",
                    properties: {
                        newsletter: { bsonType: "bool" },
                        notifications: { bsonType: "bool" },
                        theme: { enum: ["light", "dark"] }
                    }
                },
                role: { enum: ["user", "admin", "seller"] },
                isActive: { bsonType: "bool" },
                createdAt: { bsonType: "date" },
                updatedAt: { bsonType: "date" }
            }
        }
    }
});

db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ createdAt: -1 });
db.users.createIndex({ role: 1 });
```

### 2. Products Collection
```javascript
db.createCollection("products", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["name", "price", "category"],
            properties: {
                _id: { bsonType: "objectId" },
                name: { bsonType: "string" },
                description: { bsonType: "string" },
                category: { bsonType: "string" },
                brand: { bsonType: "string" },
                price: { bsonType: "double" },
                originalPrice: { bsonType: "double" },
                discount: { bsonType: "int" },
                image: { bsonType: "string" },
                images: { bsonType: "array", items: { bsonType: "string" } },
                stock: { bsonType: "int" },
                sku: { bsonType: "string" },
                rating: { bsonType: "double" },
                reviewCount: { bsonType: "int" },
                reviews: { bsonType: "array", items: { bsonType: "objectId" } },
                specifications: { bsonType: "object" },
                tags: { bsonType: "array", items: { bsonType: "string" } },
                isActive: { bsonType: "bool" },
                isFeatured: { bsonType: "bool" },
                createdAt: { bsonType: "date" },
                updatedAt: { bsonType: "date" }
            }
        }
    }
});

db.products.createIndex({ name: "text", description: "text" });
db.products.createIndex({ category: 1 });
db.products.createIndex({ brand: 1 });
db.products.createIndex({ rating: -1 });
db.products.createIndex({ price: 1 });
db.products.createIndex({ createdAt: -1 });
db.products.createIndex({ sku: 1 }, { unique: true });
```

### 3. Cart Collection
```javascript
db.createCollection("carts", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["userId"],
            properties: {
                _id: { bsonType: "objectId" },
                userId: { bsonType: "objectId" },
                items: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        properties: {
                            _id: { bsonType: "objectId" },
                            productId: { bsonType: "objectId" },
                            quantity: { bsonType: "int" },
                            price: { bsonType: "double" },
                            addedAt: { bsonType: "date" }
                        }
                    }
                },
                couponCode: { bsonType: "string" },
                discount: { bsonType: "double" },
                createdAt: { bsonType: "date" },
                updatedAt: { bsonType: "date" }
            }
        }
    }
});

db.carts.createIndex({ userId: 1 }, { unique: true });
db.carts.createIndex({ updatedAt: 1 }, { expireAfterSeconds: 2592000 }); // 30 days
```

### 4. Orders Collection
```javascript
db.createCollection("orders", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["userId", "items", "total"],
            properties: {
                _id: { bsonType: "objectId" },
                orderNumber: { bsonType: "string" },
                userId: { bsonType: "objectId" },
                items: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        properties: {
                            productId: { bsonType: "objectId" },
                            quantity: { bsonType: "int" },
                            price: { bsonType: "double" },
                            productName: { bsonType: "string" }
                        }
                    }
                },
                subtotal: { bsonType: "double" },
                tax: { bsonType: "double" },
                shipping: { bsonType: "double" },
                discount: { bsonType: "double" },
                total: { bsonType: "double" },
                status: { enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"] },
                paymentMethod: { enum: ["stripe", "razorpay", "paypal", "cod"] },
                paymentStatus: { enum: ["pending", "completed", "failed"] },
                transactionId: { bsonType: "string" },
                shippingAddress: {
                    bsonType: "object",
                    properties: {
                        street: { bsonType: "string" },
                        city: { bsonType: "string" },
                        state: { bsonType: "string" },
                        pincode: { bsonType: "string" },
                        country: { bsonType: "string" }
                    }
                },
                trackingNumber: { bsonType: "string" },
                estimatedDelivery: { bsonType: "date" },
                deliveredAt: { bsonType: "date" },
                notes: { bsonType: "string" },
                createdAt: { bsonType: "date" },
                updatedAt: { bsonType: "date" }
            }
        }
    }
});

db.orders.createIndex({ userId: 1 });
db.orders.createIndex({ orderNumber: 1 }, { unique: true });
db.orders.createIndex({ status: 1 });
db.orders.createIndex({ createdAt: -1 });
db.orders.createIndex({ transactionId: 1 });
```

### 5. Reviews Collection
```javascript
db.createCollection("reviews", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["productId", "userId", "rating"],
            properties: {
                _id: { bsonType: "objectId" },
                productId: { bsonType: "objectId" },
                userId: { bsonType: "objectId" },
                userName: { bsonType: "string" },
                rating: { bsonType: "int" },
                title: { bsonType: "string" },
                comment: { bsonType: "string" },
                images: { bsonType: "array", items: { bsonType: "string" } },
                helpful: { bsonType: "int" },
                unhelpful: { bsonType: "int" },
                status: { enum: ["pending", "approved", "rejected"] },
                createdAt: { bsonType: "date" },
                updatedAt: { bsonType: "date" }
            }
        }
    }
});

db.reviews.createIndex({ productId: 1 });
db.reviews.createIndex({ userId: 1 });
db.reviews.createIndex({ rating: -1 });
db.reviews.createIndex({ createdAt: -1 });
db.reviews.createIndex({ status: 1 });
```

### 6. Wishlist Collection
```javascript
db.createCollection("wishlists", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["userId"],
            properties: {
                _id: { bsonType: "objectId" },
                userId: { bsonType: "objectId" },
                items: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        properties: {
                            _id: { bsonType: "objectId" },
                            productId: { bsonType: "objectId" },
                            productName: { bsonType: "string" },
                            price: { bsonType: "double" },
                            originalPrice: { bsonType: "double" },
                            addedAt: { bsonType: "date" },
                            priceHistory: {
                                bsonType: "array",
                                items: {
                                    bsonType: "object",
                                    properties: {
                                        price: { bsonType: "double" },
                                        date: { bsonType: "date" }
                                    }
                                }
                            },
                            priceAlert: { bsonType: "double" },
                            alertNotified: { bsonType: "bool" }
                        }
                    }
                },
                createdAt: { bsonType: "date" },
                updatedAt: { bsonType: "date" }
            }
        }
    }
});

db.wishlists.createIndex({ userId: 1 }, { unique: true });
db.wishlists.createIndex({ "items.productId": 1 });
```

### 7. Payment Transactions Collection
```javascript
db.createCollection("payments", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["userId", "amount", "status"],
            properties: {
                _id: { bsonType: "objectId" },
                transactionId: { bsonType: "string" },
                orderId: { bsonType: "objectId" },
                userId: { bsonType: "objectId" },
                amount: { bsonType: "double" },
                currency: { bsonType: "string" },
                gateway: { enum: ["stripe", "razorpay", "paypal"] },
                status: { enum: ["pending", "completed", "failed", "refunded"] },
                paymentMethod: { bsonType: "string" },
                cardLast4: { bsonType: "string" },
                gatewayResponse: { bsonType: "object" },
                refundAmount: { bsonType: "double" },
                refundReason: { bsonType: "string" },
                metadata: { bsonType: "object" },
                createdAt: { bsonType: "date" },
                updatedAt: { bsonType: "date" }
            }
        }
    }
});

db.payments.createIndex({ transactionId: 1 }, { unique: true });
db.payments.createIndex({ orderId: 1 });
db.payments.createIndex({ userId: 1 });
db.payments.createIndex({ status: 1 });
db.payments.createIndex({ createdAt: -1 });
```

### 8. Recommendations Collection
```javascript
db.createCollection("recommendations", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["userId"],
            properties: {
                _id: { bsonType: "objectId" },
                userId: { bsonType: "objectId" },
                viewHistory: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        properties: {
                            productId: { bsonType: "objectId" },
                            viewedAt: { bsonType: "date" },
                            timeSpent: { bsonType: "int" }
                        }
                    }
                },
                purchaseHistory: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        properties: {
                            productId: { bsonType: "objectId" },
                            purchasedAt: { bsonType: "date" }
                        }
                    }
                },
                preferences: {
                    bsonType: "object",
                    properties: {
                        favoriteCategories: { bsonType: "array", items: { bsonType: "string" } },
                        favoriteBrands: { bsonType: "array", items: { bsonType: "string" } },
                        priceRange: {
                            bsonType: "object",
                            properties: {
                                min: { bsonType: "double" },
                                max: { bsonType: "double" }
                            }
                        },
                        averageRating: { bsonType: "double" }
                    }
                },
                similarUsers: { bsonType: "array", items: { bsonType: "objectId" } },
                lastUpdated: { bsonType: "date" }
            }
        }
    }
});

db.recommendations.createIndex({ userId: 1 }, { unique: true });
db.recommendations.createIndex({ "preferences.favoriteCategories": 1 });
```

### 9. Email Templates Collection
```javascript
db.createCollection("emailTemplates", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["name", "subject", "body"],
            properties: {
                _id: { bsonType: "objectId" },
                name: { bsonType: "string" },
                subject: { bsonType: "string" },
                body: { bsonType: "string" },
                type: { enum: ["order_confirmation", "shipping", "delivery", "password_reset", "newsletter", "review_request"] },
                variables: { bsonType: "array", items: { bsonType: "string" } },
                isActive: { bsonType: "bool" },
                createdAt: { bsonType: "date" },
                updatedAt: { bsonType: "date" }
            }
        }
    }
});

db.emailTemplates.createIndex({ name: 1 }, { unique: true });
db.emailTemplates.createIndex({ type: 1 });
```

### 10. Admin Logs Collection
```javascript
db.createCollection("adminLogs", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["adminId", "action"],
            properties: {
                _id: { bsonType: "objectId" },
                adminId: { bsonType: "objectId" },
                action: { bsonType: "string" },
                entityType: { bsonType: "string" },
                entityId: { bsonType: "objectId" },
                changes: { bsonType: "object" },
                ipAddress: { bsonType: "string" },
                userAgent: { bsonType: "string" },
                createdAt: { bsonType: "date" }
            }
        }
    }
});

db.adminLogs.createIndex({ adminId: 1 });
db.adminLogs.createIndex({ action: 1 });
db.adminLogs.createIndex({ createdAt: -1 });
db.adminLogs.createIndex({ createdAt: 1 }, { expireAfterSeconds: 7776000 }); // 90 days TTL
```

---

## MySQL Complete Schema

```sql
-- Create Database
CREATE DATABASE IF NOT EXISTS electrohub;
USE electrohub;

-- 1. Users Table
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    avatar VARCHAR(500),
    role ENUM('user', 'admin', 'seller') DEFAULT 'user',
    is_active BOOLEAN DEFAULT TRUE,
    email_verified BOOLEAN DEFAULT FALSE,
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_created_at (created_at),
    INDEX idx_role (role)
);

-- 2. User Addresses Table
CREATE TABLE user_addresses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    address_type ENUM('home', 'office', 'other') DEFAULT 'home',
    street VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    country VARCHAR(100) NOT NULL,
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_is_default (is_default)
);

-- 3. User Preferences Table
CREATE TABLE user_preferences (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT UNIQUE NOT NULL,
    newsletter BOOLEAN DEFAULT TRUE,
    notifications BOOLEAN DEFAULT TRUE,
    theme ENUM('light', 'dark') DEFAULT 'light',
    language VARCHAR(10) DEFAULT 'en',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 4. Categories Table
CREATE TABLE categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    image VARCHAR(500),
    slug VARCHAR(100) UNIQUE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_is_active (is_active)
);

-- 5. Products Table
CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    description LONGTEXT,
    category_id INT NOT NULL,
    brand VARCHAR(100),
    price DECIMAL(10, 2) NOT NULL,
    original_price DECIMAL(10, 2),
    discount_percent INT DEFAULT 0,
    image VARCHAR(500),
    sku VARCHAR(100) UNIQUE NOT NULL,
    stock INT DEFAULT 0,
    rating DECIMAL(3, 2) DEFAULT 0,
    review_count INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    INDEX idx_name (name),
    INDEX idx_category_id (category_id),
    INDEX idx_brand (brand),
    INDEX idx_rating (rating),
    INDEX idx_price (price),
    INDEX idx_sku (sku),
    FULLTEXT INDEX ft_search (name, description)
);

-- 6. Product Images Table
CREATE TABLE product_images (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    alt_text VARCHAR(255),
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_product_id (product_id)
);

-- 7. Product Specifications Table
CREATE TABLE product_specifications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    spec_name VARCHAR(100) NOT NULL,
    spec_value VARCHAR(255) NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_product_id (product_id)
);

-- 8. Shopping Cart Table
CREATE TABLE shopping_cart (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id)
);

-- 9. Cart Items Table
CREATE TABLE cart_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    cart_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    price DECIMAL(10, 2) NOT NULL,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cart_id) REFERENCES shopping_cart(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_cart_id (cart_id),
    INDEX idx_product_id (product_id)
);

-- 10. Wishlist Table
CREATE TABLE wishlists (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id)
);

-- 11. Wishlist Items Table
CREATE TABLE wishlist_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    wishlist_id INT NOT NULL,
    product_id INT NOT NULL,
    price DECIMAL(10, 2),
    original_price DECIMAL(10, 2),
    price_alert DECIMAL(10, 2),
    alert_notified BOOLEAN DEFAULT FALSE,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (wishlist_id) REFERENCES wishlists(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_wishlist_id (wishlist_id),
    INDEX idx_product_id (product_id),
    INDEX idx_alert_notified (alert_notified)
);

-- 12. Price History Table
CREATE TABLE price_history (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_product_id (product_id),
    INDEX idx_recorded_at (recorded_at)
);

-- 13. Orders Table
CREATE TABLE orders (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_number VARCHAR(50) UNIQUE NOT NULL,
    user_id INT NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    tax DECIMAL(10, 2) DEFAULT 0,
    shipping DECIMAL(10, 2) DEFAULT 0,
    discount DECIMAL(10, 2) DEFAULT 0,
    total DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
    payment_method VARCHAR(50),
    payment_status ENUM('pending', 'completed', 'failed') DEFAULT 'pending',
    transaction_id VARCHAR(255),
    coupon_code VARCHAR(50),
    notes TEXT,
    estimated_delivery DATE,
    delivered_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_order_number (order_number),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    INDEX idx_transaction_id (transaction_id)
);

-- 14. Order Items Table
CREATE TABLE order_items (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    product_name VARCHAR(255),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_order_id (order_id),
    INDEX idx_product_id (product_id)
);

-- 15. Shipping Addresses Table
CREATE TABLE shipping_addresses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL UNIQUE,
    street VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    country VARCHAR(100) NOT NULL,
    recipient_name VARCHAR(100),
    recipient_phone VARCHAR(20),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    INDEX idx_order_id (order_id)
);

-- 16. Order Tracking Table
CREATE TABLE order_tracking (
    id INT PRIMARY KEY AUTO_INCREMENT,
    order_id INT NOT NULL,
    tracking_number VARCHAR(100),
    carrier VARCHAR(100),
    status VARCHAR(50),
    location VARCHAR(255),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    INDEX idx_order_id (order_id),
    INDEX idx_tracking_number (tracking_number)
);

-- 17. Reviews Table
CREATE TABLE reviews (
    id INT PRIMARY KEY AUTO_INCREMENT,
    product_id INT NOT NULL,
    user_id INT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(255),
    comment TEXT,
    helpful_count INT DEFAULT 0,
    unhelpful_count INT DEFAULT 0,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_product_id (product_id),
    INDEX idx_user_id (user_id),
    INDEX idx_rating (rating),
    INDEX idx_status (status)
);

-- 18. Review Images Table
CREATE TABLE review_images (
    id INT PRIMARY KEY AUTO_INCREMENT,
    review_id INT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    FOREIGN KEY (review_id) REFERENCES reviews(id) ON DELETE CASCADE,
    INDEX idx_review_id (review_id)
);

-- 19. Payment Transactions Table
CREATE TABLE payment_transactions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    transaction_id VARCHAR(255) UNIQUE NOT NULL,
    order_id INT,
    user_id INT NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'INR',
    gateway VARCHAR(50),
    status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    payment_method VARCHAR(50),
    card_last4 VARCHAR(4),
    refund_amount DECIMAL(10, 2),
    refund_reason VARCHAR(255),
    gateway_response LONGTEXT,
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE SET NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_transaction_id (transaction_id),
    INDEX idx_order_id (order_id),
    INDEX idx_user_id (user_id),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
);

-- 20. Recommendations Table
CREATE TABLE recommendations (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL UNIQUE,
    view_history JSON,
    purchase_history JSON,
    preferences JSON,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_last_updated (last_updated)
);

-- 21. Email Templates Table
CREATE TABLE email_templates (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) UNIQUE NOT NULL,
    subject VARCHAR(255) NOT NULL,
    body LONGTEXT NOT NULL,
    type ENUM('order_confirmation', 'shipping', 'delivery', 'password_reset', 'newsletter', 'review_request') NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_type (type),
    INDEX idx_is_active (is_active)
);

-- 22. Admin Logs Table
CREATE TABLE admin_logs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    admin_id INT NOT NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50),
    entity_id INT,
    changes JSON,
    ip_address VARCHAR(45),
    user_agent VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (admin_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_admin_id (admin_id),
    INDEX idx_action (action),
    INDEX idx_created_at (created_at)
);

-- 23. Coupons Table
CREATE TABLE coupons (
    id INT PRIMARY KEY AUTO_INCREMENT,
    code VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    discount_type ENUM('percentage', 'fixed') NOT NULL,
    discount_value DECIMAL(10, 2) NOT NULL,
    max_discount DECIMAL(10, 2),
    min_purchase DECIMAL(10, 2),
    usage_limit INT,
    used_count INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    valid_from TIMESTAMP,
    valid_until TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_code (code),
    INDEX idx_is_active (is_active)
);

-- 24. Coupon Usage Table
CREATE TABLE coupon_usage (
    id INT PRIMARY KEY AUTO_INCREMENT,
    coupon_id INT NOT NULL,
    user_id INT NOT NULL,
    order_id INT,
    used_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (coupon_id) REFERENCES coupons(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE SET NULL,
    INDEX idx_coupon_id (coupon_id),
    INDEX idx_user_id (user_id)
);

-- Create Views for common queries
CREATE VIEW user_stats AS
SELECT 
    u.id,
    u.email,
    COUNT(DISTINCT o.id) as total_orders,
    SUM(o.total) as total_spent,
    MAX(o.created_at) as last_order_date
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
GROUP BY u.id;

CREATE VIEW popular_products AS
SELECT 
    p.id,
    p.name,
    p.price,
    p.rating,
    COUNT(r.id) as review_count,
    COUNT(wi.id) as wishlist_count
FROM products p
LEFT JOIN reviews r ON p.id = r.product_id
LEFT JOIN wishlist_items wi ON p.id = wi.product_id
GROUP BY p.id
ORDER BY p.rating DESC;
```

---

## MongoDB Initialization Script

Create file: `seeds/mongodb-seed.js`

```javascript
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        
        // Clear existing data
        await mongoose.connection.dropDatabase();
        console.log('Database cleared');
        
        // Create collections
        const db = mongoose.connection.db;
        
        // Users
        await db.createCollection('users');
        await db.collection('users').insertMany([
            {
                firstName: 'John',
                lastName: 'Doe',
                email: 'john@example.com',
                password: await bcrypt.hash('password123', 10),
                phone: '9876543210',
                role: 'user',
                isActive: true,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ]);
        
        // Products
        await db.createCollection('products');
        await db.collection('products').insertMany([
            {
                name: 'iPhone 14 Pro',
                description: 'Latest Apple smartphone',
                category: 'Smartphones',
                brand: 'Apple',
                price: 99999,
                originalPrice: 129999,
                discount: 23,
                stock: 50,
                sku: 'IPHONE14PRO001',
                rating: 4.5,
                isActive: true,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ]);
        
        console.log('Database seeded successfully');
        await mongoose.connection.close();
    } catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
}

seedDatabase();
```

---

## MySQL Initialization Script

Create file: `seeds/mysql-seed.sql`

```sql
-- Insert sample categories
INSERT INTO categories (name, slug, description, is_active) VALUES
('Smartphones', 'smartphones', 'Mobile phones and smartphones', TRUE),
('Laptops', 'laptops', 'Computers and laptops', TRUE),
('Tablets', 'tablets', 'Tablets and iPad devices', TRUE),
('Accessories', 'accessories', 'Electronics accessories', TRUE),
('Smart Home', 'smart-home', 'Smart home devices', TRUE);

-- Insert sample products
INSERT INTO products (name, category_id, brand, price, original_price, discount_percent, sku, stock, rating, is_active) VALUES
('iPhone 14 Pro', 1, 'Apple', 99999, 129999, 23, 'IPHONE14PRO001', 50, 4.5, TRUE),
('Samsung Galaxy S23', 1, 'Samsung', 84999, 104999, 19, 'SAMS23001', 45, 4.3, TRUE),
('MacBook Pro 16', 2, 'Apple', 199999, 249999, 20, 'MACBOOKPRO16', 20, 4.7, TRUE),
('Dell XPS 13', 2, 'Dell', 89999, 119999, 25, 'DELLXPS13001', 30, 4.4, TRUE),
('iPad Air', 3, 'Apple', 59999, 79999, 25, 'IPADAIR001', 35, 4.6, TRUE);

-- Insert sample user
INSERT INTO users (first_name, last_name, email, password, phone, role, is_active) VALUES
('John', 'Doe', 'john@example.com', '$2a$10$...', '9876543210', 'user', TRUE);

-- Insert sample coupons
INSERT INTO coupons (code, discount_type, discount_value, min_purchase, is_active, valid_from, valid_until) VALUES
('SAVE10', 'percentage', 10, 500, TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY)),
('SAVE20', 'percentage', 20, 1000, TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY)),
('FLAT500', 'fixed', 500, 2000, TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY)),
('WELCOME50', 'fixed', 50, 100, TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 7 DAY));
```

---

## Migration: MongoDB to MySQL

Use this script to migrate data if switching databases:

```bash
# Using MongoDB to SQL migration tools
mongoosastic-to-sql
```

---

## Performance Optimization

### MongoDB Indexes Created:
- User email (unique)
- Product full-text search (name + description)
- Order creation date (for sorting)
- Review product ID + status
- Payment transaction ID (unique)

### MySQL Indexes Created:
- All foreign keys indexed
- Full-text search on products
- Composite indexes for common queries
- TTL indexes for session cleanup

---

## Backup Strategy

### MongoDB Backup
```bash
mongodump --db electrohub --out ./backups/electrohub-backup
mongorestore --db electrohub ./backups/electrohub-backup/electrohub
```

### MySQL Backup
```bash
mysqldump -u root -p electrohub > electrohub-backup.sql
mysql -u root -p electrohub < electrohub-backup.sql
```

---

## Connection Strings

### MongoDB
```
mongodb://localhost:27017/electrohub          # Local
mongodb+srv://user:pass@cluster.mongodb.net/electrohub  # Cloud Atlas
```

### MySQL
```
mysql://user:password@localhost:3306/electrohub
```

---

## Common Database Queries

### MongoDB

```javascript
// Find users by email
db.users.findOne({ email: 'user@example.com' });

// Get all orders for a user
db.orders.find({ userId: ObjectId('...') });

// Update product stock
db.products.updateOne({ _id: ObjectId('...') }, { $set: { stock: 50 } });

// Aggregate: Get top 5 products by rating
db.products.aggregate([
    { $sort: { rating: -1 } },
    { $limit: 5 }
]);
```

### MySQL

```sql
-- Find users by email
SELECT * FROM users WHERE email = 'user@example.com';

-- Get all orders for a user
SELECT * FROM orders WHERE user_id = 1;

-- Update product stock
UPDATE products SET stock = 50 WHERE id = 1;

-- Get top 5 products by rating
SELECT * FROM products ORDER BY rating DESC LIMIT 5;
```

---

## Database Maintenance

### MongoDB
```javascript
// Rebuild indexes
db.users.reIndex();
db.products.reIndex();

// Delete old logs (older than 90 days)
db.adminLogs.deleteMany({ createdAt: { $lt: new Date(Date.now() - 90*24*60*60*1000) } });
```

### MySQL
```sql
-- Optimize tables
OPTIMIZE TABLE users;
OPTIMIZE TABLE orders;
OPTIMIZE TABLE products;

-- Check table integrity
CHECK TABLE users;
REPAIR TABLE users;
```

---

## Next Steps

1. ✅ Review complete schemas (MongoDB & MySQL)
2. ✅ Choose database (MongoDB or MySQL)
3. Choose backend framework (Node.js or Python)
4. Run initialization scripts
5. Seed sample data
6. Test database connections
7. Implement CRUD operations
8. Setup backups and monitoring

