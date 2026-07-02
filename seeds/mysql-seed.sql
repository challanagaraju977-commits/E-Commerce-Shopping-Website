-- ElectroHub MySQL Database Seed Script
-- Run with: mysql -u root -p electrohub < seeds/mysql-seed.sql
-- Or through a MySQL client like phpMyAdmin or MySQL Workbench

-- ===== INSERT CATEGORIES =====
INSERT INTO categories (name, description, slug, is_active) VALUES
('Smartphones', 'Mobile phones and smartphones', 'smartphones', TRUE),
('Laptops', 'Computers and laptops', 'laptops', TRUE),
('Tablets', 'Tablets and iPad devices', 'tablets', TRUE),
('Accessories', 'Electronics accessories', 'accessories', TRUE),
('Smart Home', 'Smart home devices', 'smart-home', TRUE);

-- ===== INSERT USERS =====
INSERT INTO users (first_name, last_name, email, password, phone, role, is_active) VALUES
('John', 'Doe', 'john@example.com', '$2a$10$H4wLwVHcLKKwbDnnXtGQTOqA7lXmzCnyLBEPXACtBVWKiO8uGLVZm', '9876543210', 'user', TRUE),
('Admin', 'User', 'admin@example.com', '$2a$10$H4wLwVHcLKKwbDnnXtGQTOqA7lXmzCnyLBEPXACtBVWKiO8uGLVZm', '9999999999', 'admin', TRUE),
('Sarah', 'Smith', 'sarah@example.com', '$2a$10$H4wLwVHcLKKwbDnnXtGQTOqA7lXmzCnyLBEPXACtBVWKiO8uGLVZm', '9876543211', 'user', TRUE);

-- ===== INSERT USER ADDRESSES =====
INSERT INTO user_addresses (user_id, address_type, street, city, state, pincode, country, is_default) VALUES
(1, 'home', '123 Main St', 'Delhi', 'Delhi', '110001', 'India', TRUE),
(1, 'office', '456 Business Ave', 'Gurgaon', 'Haryana', '122001', 'India', FALSE),
(3, 'home', '789 Residential Lane', 'Mumbai', 'Maharashtra', '400001', 'India', TRUE);

-- ===== INSERT USER PREFERENCES =====
INSERT INTO user_preferences (user_id, newsletter, notifications, theme, language) VALUES
(1, TRUE, TRUE, 'light', 'en'),
(2, FALSE, TRUE, 'dark', 'en'),
(3, TRUE, TRUE, 'light', 'en');

-- ===== INSERT PRODUCTS =====
INSERT INTO products (name, description, category_id, brand, price, original_price, discount_percent, image, sku, stock, rating, review_count, is_active, is_featured) VALUES
('iPhone 14 Pro', 'Latest Apple smartphone with advanced camera system and A16 Bionic chip', 1, 'Apple', 99999, 129999, 23, 'https://via.placeholder.com/500x400?text=iPhone14Pro', 'IPHONE14PRO001', 50, 4.5, 128, TRUE, TRUE),
('Samsung Galaxy S23', 'Samsung flagship smartphone with 200MP camera and latest Snapdragon processor', 1, 'Samsung', 84999, 104999, 19, 'https://via.placeholder.com/500x400?text=SamsungS23', 'SAMS23001', 45, 4.3, 95, TRUE, TRUE),
('OnePlus 11', 'Premium smartphone with 120Hz display and fast charging', 1, 'OnePlus', 64999, 79999, 19, 'https://via.placeholder.com/500x400?text=OnePlus11', 'ONEPLUS11001', 30, 4.2, 67, TRUE, FALSE),
('MacBook Pro 16', 'Powerful laptop for professionals with M2 Max chip and stunning Retina display', 2, 'Apple', 199999, 249999, 20, 'https://via.placeholder.com/500x400?text=MacBookPro16', 'MACBOOKPRO16001', 20, 4.7, 52, TRUE, TRUE),
('Dell XPS 13', 'Ultraportable laptop with stunning InfinityEdge display', 2, 'Dell', 89999, 119999, 25, 'https://via.placeholder.com/500x400?text=DellXPS13', 'DELLXPS13001', 35, 4.4, 78, TRUE, FALSE),
('iPad Air', 'Versatile tablet with M1 chip for work and entertainment', 3, 'Apple', 59999, 79999, 25, 'https://via.placeholder.com/500x400?text=iPadAir', 'IPADAIR001', 40, 4.6, 89, TRUE, FALSE),
('Samsung Galaxy Tab S8', 'Premium Android tablet with 120Hz display', 3, 'Samsung', 54999, 69999, 21, 'https://via.placeholder.com/500x400?text=GalaxyTabS8', 'GALTABS8001', 25, 4.3, 45, TRUE, FALSE),
('Sony WH-1000XM5', 'Premium noise-cancelling wireless headphones', 4, 'Sony', 29999, 39999, 25, 'https://via.placeholder.com/500x400?text=SonyHeadphones', 'SONYXM5001', 60, 4.8, 234, TRUE, FALSE),
('JBL Flip 6', 'Portable waterproof Bluetooth speaker', 4, 'JBL', 7999, 9999, 20, 'https://via.placeholder.com/500x400?text=JBLFlip6', 'JBLFLIP6001', 100, 4.4, 156, TRUE, FALSE),
('Anker USB-C Cable', 'Durable USB-C charging cable with 100W support', 4, 'Anker', 499, 799, 37, 'https://via.placeholder.com/500x400?text=AnkerCable', 'ANKERCABLE001', 200, 4.6, 312, TRUE, FALSE);

-- ===== INSERT PRODUCT SPECIFICATIONS =====
INSERT INTO product_specifications (product_id, spec_name, spec_value) VALUES
-- iPhone 14 Pro specs
(1, 'Processor', 'A16 Bionic'),
(1, 'RAM', '6GB'),
(1, 'Storage', '256GB'),
(1, 'Display', '6.1 inch Super Retina XDR'),
(1, 'Camera', '48MP Main + 12MP Ultra Wide + 12MP Telephoto'),
-- Samsung Galaxy S23 specs
(2, 'Processor', 'Snapdragon 8 Gen 2'),
(2, 'RAM', '8GB'),
(2, 'Storage', '256GB'),
(2, 'Display', '6.1 inch Dynamic AMOLED 2X'),
(2, 'Camera', '200MP Main + 50MP Ultra Wide + 10MP Telephoto');

-- ===== INSERT PRODUCT IMAGES =====
INSERT INTO product_images (product_id, image_url, alt_text, sort_order) VALUES
(1, 'https://via.placeholder.com/500x400?text=iPhone14Pro', 'iPhone 14 Pro Front View', 0),
(1, 'https://via.placeholder.com/500x400?text=iPhone14ProBack', 'iPhone 14 Pro Back View', 1),
(2, 'https://via.placeholder.com/500x400?text=SamsungS23', 'Samsung Galaxy S23 Front View', 0),
(4, 'https://via.placeholder.com/500x400?text=MacBookProOpen', 'MacBook Pro 16 Open', 0),
(4, 'https://via.placeholder.com/500x400?text=MacBookProSide', 'MacBook Pro 16 Side View', 1);

-- ===== INSERT SHOPPING CART (empty carts for new users) =====
INSERT INTO shopping_cart (user_id) VALUES (1), (3);

-- ===== INSERT CART ITEMS (sample cart items) =====
INSERT INTO cart_items (cart_id, product_id, quantity, price) VALUES
(1, 1, 1, 99999);

-- ===== INSERT WISHLISTS =====
INSERT INTO wishlists (user_id) VALUES (1), (3);

-- ===== INSERT WISHLIST ITEMS =====
INSERT INTO wishlist_items (wishlist_id, product_id, price, original_price, price_alert, alert_notified) VALUES
(1, 1, 99999, 129999, 95000, FALSE),
(1, 4, 199999, 249999, 180000, FALSE),
(2, 2, 84999, 104999, 80000, FALSE),
(2, 3, 64999, 79999, 60000, FALSE);

-- ===== INSERT PRICE HISTORY =====
INSERT INTO price_history (product_id, price, recorded_at) VALUES
(1, 129999, DATE_SUB(NOW(), INTERVAL 7 DAY)),
(1, 119999, DATE_SUB(NOW(), INTERVAL 3 DAY)),
(1, 99999, NOW()),
(2, 104999, DATE_SUB(NOW(), INTERVAL 5 DAY)),
(2, 94999, DATE_SUB(NOW(), INTERVAL 2 DAY)),
(2, 84999, NOW());

-- ===== INSERT ORDERS =====
INSERT INTO orders (order_number, user_id, subtotal, tax, shipping, discount, total, status, payment_method, payment_status, transaction_id, coupon_code, estimated_delivery, delivered_at) VALUES
('ORD-2024-001', 1, 99999, 17999, 0, 0, 117998, 'delivered', 'stripe', 'completed', 'txn_stripe_001', NULL, DATE_ADD(NOW(), INTERVAL 5 DAY), DATE_SUB(NOW(), INTERVAL 10 DAY)),
('ORD-2024-002', 3, 84999, 15299, 50, 0, 100348, 'shipped', 'razorpay', 'completed', 'txn_razorpay_001', NULL, DATE_ADD(NOW(), INTERVAL 3 DAY), NULL);

-- ===== INSERT ORDER ITEMS =====
INSERT INTO order_items (order_id, product_id, quantity, price, product_name) VALUES
(1, 1, 1, 99999, 'iPhone 14 Pro'),
(2, 2, 1, 84999, 'Samsung Galaxy S23');

-- ===== INSERT SHIPPING ADDRESSES =====
INSERT INTO shipping_addresses (order_id, street, city, state, pincode, country, recipient_name, recipient_phone) VALUES
(1, '123 Main St', 'Delhi', 'Delhi', '110001', 'India', 'John Doe', '9876543210'),
(2, '789 Residential Lane', 'Mumbai', 'Maharashtra', '400001', 'India', 'Sarah Smith', '9876543211');

-- ===== INSERT ORDER TRACKING =====
INSERT INTO order_tracking (order_id, tracking_number, carrier, status, location) VALUES
(1, 'TRACK123456', 'FedEx', 'delivered', 'Delivered at Delhi'),
(2, 'TRACK123457', 'DTDC', 'in_transit', 'In transit to Mumbai');

-- ===== INSERT REVIEWS =====
INSERT INTO reviews (product_id, user_id, rating, title, comment, helpful_count, unhelpful_count, status) VALUES
(1, 1, 5, 'Excellent smartphone!', 'Great camera, fast processor, and beautiful display. Highly recommend!', 25, 2, 'approved'),
(2, 3, 4, 'Good value for money', 'Great performance and camera quality. Battery life could be better.', 18, 3, 'approved'),
(4, 1, 5, 'Best laptop for creators', 'Amazing performance for video editing and 3D work. Worth every penny!', 42, 1, 'approved'),
(8, 3, 5, 'Premium sound quality', 'Active noise cancellation works perfectly. Battery lasts long.', 56, 4, 'approved');

-- ===== INSERT REVIEW IMAGES =====
INSERT INTO review_images (review_id, image_url) VALUES
(1, 'https://via.placeholder.com/300x300?text=Review+Image+1'),
(2, 'https://via.placeholder.com/300x300?text=Review+Image+2');

-- ===== INSERT PAYMENT TRANSACTIONS =====
INSERT INTO payment_transactions (transaction_id, order_id, user_id, amount, currency, gateway, status, payment_method, card_last4) VALUES
('txn_stripe_001', 1, 1, 117998, 'INR', 'stripe', 'completed', 'card', '4242'),
('txn_razorpay_001', 2, 3, 100348, 'INR', 'razorpay', 'completed', 'card', '5433'),
('txn_stripe_002', NULL, 1, 29999, 'INR', 'stripe', 'completed', 'card', '4242');

-- ===== INSERT RECOMMENDATIONS =====
INSERT INTO recommendations (user_id, view_history, purchase_history, preferences, last_updated) VALUES
(1, 
    JSON_ARRAY(
        JSON_OBJECT('productId', 1, 'viewedAt', NOW(), 'timeSpent', 120),
        JSON_OBJECT('productId', 4, 'viewedAt', DATE_SUB(NOW(), INTERVAL 1 DAY), 'timeSpent', 300)
    ),
    JSON_ARRAY(
        JSON_OBJECT('productId', 1, 'purchasedAt', DATE_SUB(NOW(), INTERVAL 10 DAY))
    ),
    JSON_OBJECT(
        'favoriteCategories', JSON_ARRAY('Smartphones', 'Laptops'),
        'favoriteBrands', JSON_ARRAY('Apple', 'Samsung'),
        'priceRange', JSON_OBJECT('min', 10000, 'max', 200000),
        'averageRating', 4.5
    ),
    NOW()),
(3,
    JSON_ARRAY(
        JSON_OBJECT('productId', 2, 'viewedAt', NOW(), 'timeSpent', 180),
        JSON_OBJECT('productId', 3, 'viewedAt', DATE_SUB(NOW(), INTERVAL 2 DAY), 'timeSpent', 90)
    ),
    JSON_ARRAY(
        JSON_OBJECT('productId', 2, 'purchasedAt', DATE_SUB(NOW(), INTERVAL 3 DAY))
    ),
    JSON_OBJECT(
        'favoriteCategories', JSON_ARRAY('Smartphones', 'Tablets'),
        'favoriteBrands', JSON_ARRAY('Samsung', 'Apple'),
        'priceRange', JSON_OBJECT('min', 5000, 'max', 150000),
        'averageRating', 4.3
    ),
    NOW());

-- ===== INSERT COUPONS =====
INSERT INTO coupons (code, description, discount_type, discount_value, min_purchase, usage_limit, is_active, valid_from, valid_until) VALUES
('SAVE10', '10% off on all products', 'percentage', 10, 500, 1000, TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY)),
('SAVE20', '20% off on purchases above 1000', 'percentage', 20, 1000, 500, TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY)),
('FLAT500', 'Flat 500 rupees off on purchases above 2000', 'fixed', 500, 2000, 300, TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY)),
('WELCOME50', 'Welcome bonus 50 rupees off', 'fixed', 50, 100, 200, TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 7 DAY)),
('TECH15', '15% off on tech products', 'percentage', 15, 5000, 150, TRUE, NOW(), DATE_ADD(NOW(), INTERVAL 15 DAY));

-- ===== INSERT COUPON USAGE =====
INSERT INTO coupon_usage (coupon_id, user_id, order_id) VALUES
(1, 1, NULL);

-- ===== INSERT EMAIL TEMPLATES =====
INSERT INTO email_templates (name, subject, body, type, is_active) VALUES
('order_confirmation', 'Order Confirmation - {{orderNumber}}', 
    '<h1>Thank you for your order!</h1><p>Your order {{orderNumber}} has been confirmed.</p><p>Total: ₹{{orderTotal}}</p>', 
    'order_confirmation', TRUE),
('shipping_notification', 'Your order is on the way - {{trackingNumber}}',
    '<h1>Shipment Update</h1><p>Your order has been shipped with tracking number: {{trackingNumber}}</p><p><a href="https://track.example.com/{{trackingNumber}}">Track Your Package</a></p>',
    'shipping', TRUE),
('delivery_notification', 'Your order has been delivered!',
    '<h1>Delivery Confirmation</h1><p>Your order {{orderNumber}} has been delivered successfully.</p>',
    'delivery', TRUE),
('password_reset', 'Reset Your Password',
    '<h1>Password Reset Request</h1><p>Click the link below to reset your password:</p><p><a href="{{resetLink}}">Reset Password</a></p><p>This link expires in 24 hours.</p>',
    'password_reset', TRUE),
('review_request', 'Share your feedback on {{productName}}',
    '<h1>How was your purchase?</h1><p>We would love to hear your feedback on {{productName}}</p><p><a href="{{reviewLink}}">Write a Review</a></p>',
    'review_request', TRUE);

-- ===== INSERT ADMIN LOGS =====
INSERT INTO admin_logs (admin_id, action, entity_type, changes) VALUES
(2, 'database_seed', 'database', JSON_OBJECT('action', 'Initial database seeding', 'recordsCreated', 30)),
(2, 'product_create', 'product', JSON_OBJECT('productName', 'iPhone 14 Pro', 'price', 99999)),
(2, 'order_status_update', 'order', JSON_OBJECT('orderId', 1, 'oldStatus', 'pending', 'newStatus', 'delivered'));

-- ===== DISPLAY SUMMARY =====
SELECT 'Database Seeding Complete!' as Status;
SELECT COUNT(*) as UserCount FROM users;
SELECT COUNT(*) as ProductCount FROM products;
SELECT COUNT(*) as OrderCount FROM orders;
SELECT COUNT(*) as ReviewCount FROM reviews;
SELECT COUNT(*) as CouponCount FROM coupons;

-- Display test credentials
SELECT '====== TEST CREDENTIALS ======' as Info;
SELECT 'Email: john@example.com' as User1;
SELECT 'Password: password123' as User1Pass;
SELECT 'Email: admin@example.com' as Admin;
SELECT 'Password: password123' as AdminPass;
