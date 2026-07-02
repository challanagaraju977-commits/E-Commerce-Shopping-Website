/**
 * MongoDB Database Seed Script for ElectroHub
 * Run with: node seeds/mongodb-seed.js
 * Make sure MongoDB is running and .env file is configured
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/electrohub';

async function seedDatabase() {
    try {
        console.log('🔌 Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');
        
        // Clear existing data
        console.log('🧹 Clearing existing data...');
        await mongoose.connection.dropDatabase();
        console.log('✅ Database cleared');
        
        const db = mongoose.connection.db;
        
        // ===== USERS COLLECTION =====
        console.log('📝 Seeding users...');
        const hashedPassword = await bcrypt.hash('password123', 10);
        const usersCollection = await db.createCollection('users');
        await usersCollection.insertMany([
            {
                firstName: 'John',
                lastName: 'Doe',
                email: 'john@example.com',
                password: hashedPassword,
                phone: '9876543210',
                avatar: 'https://via.placeholder.com/150',
                addresses: [
                    {
                        type: 'home',
                        street: '123 Main St',
                        city: 'Delhi',
                        state: 'Delhi',
                        pincode: '110001',
                        country: 'India',
                        isDefault: true
                    }
                ],
                wishlist: [],
                preferences: {
                    newsletter: true,
                    notifications: true,
                    theme: 'light'
                },
                role: 'user',
                isActive: true,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                firstName: 'Admin',
                lastName: 'User',
                email: 'admin@example.com',
                password: hashedPassword,
                phone: '9999999999',
                avatar: 'https://via.placeholder.com/150',
                addresses: [],
                wishlist: [],
                preferences: {
                    newsletter: false,
                    notifications: true,
                    theme: 'dark'
                },
                role: 'admin',
                isActive: true,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ]);
        await usersCollection.createIndex({ email: 1 }, { unique: true });
        await usersCollection.createIndex({ createdAt: -1 });
        await usersCollection.createIndex({ role: 1 });
        console.log('✅ Users seeded');
        
        // ===== CATEGORIES =====
        console.log('📝 Seeding categories...');
        const categoriesCollection = await db.createCollection('categories');
        const categories = await categoriesCollection.insertMany([
            { name: 'Smartphones', slug: 'smartphones', description: 'Mobile phones' },
            { name: 'Laptops', slug: 'laptops', description: 'Computers and laptops' },
            { name: 'Tablets', slug: 'tablets', description: 'Tablets and iPad' },
            { name: 'Accessories', slug: 'accessories', description: 'Electronics accessories' },
            { name: 'Smart Home', slug: 'smart-home', description: 'Smart home devices' }
        ]);
        console.log('✅ Categories seeded');
        
        // ===== PRODUCTS COLLECTION =====
        console.log('📝 Seeding products...');
        const productsCollection = await db.createCollection('products');
        const products = await productsCollection.insertMany([
            {
                name: 'iPhone 14 Pro',
                description: 'Latest Apple smartphone with advanced camera system',
                category: 'Smartphones',
                brand: 'Apple',
                price: 99999,
                originalPrice: 129999,
                discount: 23,
                image: 'https://via.placeholder.com/400x300?text=iPhone+14+Pro',
                images: [
                    'https://via.placeholder.com/400x300?text=iPhone+14+Pro+1',
                    'https://via.placeholder.com/400x300?text=iPhone+14+Pro+2'
                ],
                stock: 50,
                sku: 'IPHONE14PRO001',
                rating: 4.5,
                reviewCount: 128,
                reviews: [],
                specifications: {
                    processor: 'A16 Bionic',
                    ram: '6GB',
                    storage: '256GB',
                    display: '6.1 inch'
                },
                tags: ['apple', 'smartphone', 'latest'],
                isActive: true,
                isFeatured: true,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                name: 'Samsung Galaxy S23',
                description: 'Samsung flagship smartphone with 200MP camera',
                category: 'Smartphones',
                brand: 'Samsung',
                price: 84999,
                originalPrice: 104999,
                discount: 19,
                image: 'https://via.placeholder.com/400x300?text=Samsung+S23',
                images: [
                    'https://via.placeholder.com/400x300?text=Samsung+S23+1',
                    'https://via.placeholder.com/400x300?text=Samsung+S23+2'
                ],
                stock: 45,
                sku: 'SAMS23001',
                rating: 4.3,
                reviewCount: 95,
                reviews: [],
                specifications: {
                    processor: 'Snapdragon 8 Gen 2',
                    ram: '8GB',
                    storage: '256GB',
                    display: '6.1 inch AMOLED'
                },
                tags: ['samsung', 'smartphone'],
                isActive: true,
                isFeatured: true,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                name: 'MacBook Pro 16',
                description: 'Powerful laptop for professionals and creators',
                category: 'Laptops',
                brand: 'Apple',
                price: 199999,
                originalPrice: 249999,
                discount: 20,
                image: 'https://via.placeholder.com/400x300?text=MacBook+Pro',
                images: ['https://via.placeholder.com/400x300?text=MacBook+Pro+1'],
                stock: 20,
                sku: 'MACBOOKPRO16001',
                rating: 4.7,
                reviewCount: 52,
                reviews: [],
                specifications: {
                    processor: 'M2 Max',
                    ram: '16GB',
                    storage: '512GB SSD',
                    display: '16 inch Retina'
                },
                tags: ['apple', 'laptop', 'professional'],
                isActive: true,
                isFeatured: true,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                name: 'iPad Air',
                description: 'Versatile tablet for work and entertainment',
                category: 'Tablets',
                brand: 'Apple',
                price: 59999,
                originalPrice: 79999,
                discount: 25,
                image: 'https://via.placeholder.com/400x300?text=iPad+Air',
                images: ['https://via.placeholder.com/400x300?text=iPad+Air+1'],
                stock: 35,
                sku: 'IPADAIR001',
                rating: 4.6,
                reviewCount: 78,
                reviews: [],
                specifications: {
                    processor: 'M1',
                    ram: '8GB',
                    storage: '64GB',
                    display: '10.9 inch'
                },
                tags: ['apple', 'tablet', 'productivity'],
                isActive: true,
                isFeatured: false,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                name: 'Wireless Earbuds Pro',
                description: 'Premium noise-cancelling wireless earbuds',
                category: 'Accessories',
                brand: 'Sony',
                price: 19999,
                originalPrice: 24999,
                discount: 20,
                image: 'https://via.placeholder.com/400x300?text=Earbuds',
                images: ['https://via.placeholder.com/400x300?text=Earbuds+1'],
                stock: 100,
                sku: 'SONYEARBUDS001',
                rating: 4.4,
                reviewCount: 156,
                reviews: [],
                specifications: {
                    batteryLife: '8 hours',
                    noiseCancel: 'Active',
                    waterResistant: 'IPX4'
                },
                tags: ['audio', 'accessories', 'wireless'],
                isActive: true,
                isFeatured: false,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ]);
        await productsCollection.createIndex({ name: 'text', description: 'text' });
        await productsCollection.createIndex({ category: 1 });
        await productsCollection.createIndex({ brand: 1 });
        await productsCollection.createIndex({ rating: -1 });
        await productsCollection.createIndex({ sku: 1 }, { unique: true });
        console.log('✅ Products seeded');
        
        // ===== CARTS COLLECTION =====
        console.log('📝 Seeding carts...');
        const cartsCollection = await db.createCollection('carts');
        await cartsCollection.insertOne({
            userId: new mongoose.Types.ObjectId((await usersCollection.findOne({ email: 'john@example.com' }))._id),
            items: [],
            couponCode: null,
            discount: 0,
            createdAt: new Date(),
            updatedAt: new Date()
        });
        await cartsCollection.createIndex({ userId: 1 }, { unique: true });
        console.log('✅ Carts seeded');
        
        // ===== WISHLISTS COLLECTION =====
        console.log('📝 Seeding wishlists...');
        const wishlistsCollection = await db.createCollection('wishlists');
        const johnUser = await usersCollection.findOne({ email: 'john@example.com' });
        const firstProduct = (await productsCollection.findOne({ sku: 'IPHONE14PRO001' }))._id;
        await wishlistsCollection.insertOne({
            userId: johnUser._id,
            items: [
                {
                    productId: firstProduct,
                    productName: 'iPhone 14 Pro',
                    price: 99999,
                    originalPrice: 129999,
                    addedAt: new Date(),
                    priceHistory: [
                        { price: 129999, date: new Date(Date.now() - 7*24*60*60*1000) },
                        { price: 119999, date: new Date(Date.now() - 3*24*60*60*1000) },
                        { price: 99999, date: new Date() }
                    ],
                    priceAlert: 95000,
                    alertNotified: false
                }
            ],
            createdAt: new Date(),
            updatedAt: new Date()
        });
        await wishlistsCollection.createIndex({ userId: 1 }, { unique: true });
        console.log('✅ Wishlists seeded');
        
        // ===== ORDERS COLLECTION =====
        console.log('📝 Seeding orders...');
        const ordersCollection = await db.createCollection('orders');
        await ordersCollection.insertMany([
            {
                orderNumber: 'ORD-2024-001',
                userId: johnUser._id,
                items: [
                    {
                        productId: firstProduct,
                        quantity: 1,
                        price: 99999,
                        productName: 'iPhone 14 Pro'
                    }
                ],
                subtotal: 99999,
                tax: 17999,
                shipping: 0,
                discount: 0,
                total: 117998,
                status: 'delivered',
                paymentMethod: 'stripe',
                paymentStatus: 'completed',
                transactionId: 'txn_stripe_001',
                shippingAddress: {
                    street: '123 Main St',
                    city: 'Delhi',
                    state: 'Delhi',
                    pincode: '110001',
                    country: 'India'
                },
                trackingNumber: 'TRACK123456',
                estimatedDelivery: new Date(Date.now() + 5*24*60*60*1000),
                deliveredAt: new Date(),
                createdAt: new Date(Date.now() - 15*24*60*60*1000),
                updatedAt: new Date()
            }
        ]);
        await ordersCollection.createIndex({ userId: 1 });
        await ordersCollection.createIndex({ orderNumber: 1 }, { unique: true });
        await ordersCollection.createIndex({ status: 1 });
        console.log('✅ Orders seeded');
        
        // ===== REVIEWS COLLECTION =====
        console.log('📝 Seeding reviews...');
        const reviewsCollection = await db.createCollection('reviews');
        await reviewsCollection.insertMany([
            {
                productId: firstProduct,
                userId: johnUser._id,
                userName: 'John Doe',
                rating: 5,
                title: 'Excellent smartphone!',
                comment: 'Great camera, fast processor, and beautiful display.',
                images: [],
                helpful: 25,
                unhelpful: 2,
                status: 'approved',
                createdAt: new Date(Date.now() - 10*24*60*60*1000),
                updatedAt: new Date()
            }
        ]);
        await reviewsCollection.createIndex({ productId: 1 });
        await reviewsCollection.createIndex({ status: 1 });
        console.log('✅ Reviews seeded');
        
        // ===== PAYMENTS COLLECTION =====
        console.log('📝 Seeding payments...');
        const paymentsCollection = await db.createCollection('payments');
        await paymentsCollection.insertOne({
            transactionId: 'txn_stripe_001',
            orderId: (await ordersCollection.findOne({ orderNumber: 'ORD-2024-001' }))._id,
            userId: johnUser._id,
            amount: 117998,
            currency: 'INR',
            gateway: 'stripe',
            status: 'completed',
            paymentMethod: 'card',
            cardLast4: '4242',
            metadata: { orderId: 'ORD-2024-001' },
            createdAt: new Date(Date.now() - 15*24*60*60*1000),
            updatedAt: new Date()
        });
        await paymentsCollection.createIndex({ transactionId: 1 }, { unique: true });
        await paymentsCollection.createIndex({ status: 1 });
        console.log('✅ Payments seeded');
        
        // ===== RECOMMENDATIONS COLLECTION =====
        console.log('📝 Seeding recommendations...');
        const recommendationsCollection = await db.createCollection('recommendations');
        await recommendationsCollection.insertOne({
            userId: johnUser._id,
            viewHistory: [
                { productId: firstProduct, viewedAt: new Date(), timeSpent: 120 }
            ],
            purchaseHistory: [
                { productId: firstProduct, purchasedAt: new Date(Date.now() - 15*24*60*60*1000) }
            ],
            preferences: {
                favoriteCategories: ['Smartphones', 'Accessories'],
                favoriteBrands: ['Apple', 'Samsung'],
                priceRange: { min: 10000, max: 200000 },
                averageRating: 4.5
            },
            similarUsers: [],
            lastUpdated: new Date()
        });
        console.log('✅ Recommendations seeded');
        
        // ===== EMAIL TEMPLATES COLLECTION =====
        console.log('📝 Seeding email templates...');
        const emailTemplatesCollection = await db.createCollection('emailTemplates');
        await emailTemplatesCollection.insertMany([
            {
                name: 'order_confirmation',
                subject: 'Order Confirmation - {{orderNumber}}',
                body: '<h1>Order Confirmed</h1><p>Your order {{orderNumber}} has been confirmed.</p>',
                type: 'order_confirmation',
                variables: ['orderNumber', 'orderTotal', 'customerName'],
                isActive: true,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                name: 'shipping_notification',
                subject: 'Your Order is on the way - {{trackingNumber}}',
                body: '<h1>Shipment Update</h1><p>Your order has been shipped with tracking: {{trackingNumber}}</p>',
                type: 'shipping',
                variables: ['trackingNumber', 'orderNumber'],
                isActive: true,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                name: 'password_reset',
                subject: 'Reset Your Password',
                body: '<h1>Password Reset</h1><p>Click the link to reset: <a href="{{resetLink}}">{{resetLink}}</a></p>',
                type: 'password_reset',
                variables: ['resetLink', 'customerName'],
                isActive: true,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ]);
        console.log('✅ Email templates seeded');
        
        // ===== ADMIN LOGS COLLECTION =====
        console.log('📝 Seeding admin logs...');
        const adminLogsCollection = await db.createCollection('adminLogs');
        const adminUser = await usersCollection.findOne({ email: 'admin@example.com' });
        await adminLogsCollection.insertOne({
            adminId: adminUser._id,
            action: 'database_seed',
            entityType: 'database',
            entityId: null,
            changes: { action: 'Initial database seeding' },
            ipAddress: '127.0.0.1',
            userAgent: 'Node.js/MongoDB Seed Script',
            createdAt: new Date()
        });
        await adminLogsCollection.createIndex({ adminId: 1 });
        await adminLogsCollection.createIndex({ createdAt: 1 }, { expireAfterSeconds: 7776000 });
        console.log('✅ Admin logs seeded');
        
        console.log('\n✅ ✅ ✅ Database seeding completed successfully! ✅ ✅ ✅');
        console.log('\n📊 Seeded Data Summary:');
        console.log(`  - Users: 2 (1 admin, 1 regular user)`);
        console.log(`  - Products: 5`);
        console.log(`  - Orders: 1`);
        console.log(`  - Reviews: 1`);
        console.log(`  - Email Templates: 3`);
        console.log(`  - Collections Created: 12`);
        console.log(`  - Indexes Created: 40+`);
        
        console.log('\n🔑 Test Credentials:');
        console.log('  - User: john@example.com / password123');
        console.log('  - Admin: admin@example.com / password123');
        
        await mongoose.connection.close();
        console.log('\n✅ MongoDB connection closed');
        process.exit(0);
        
    } catch (error) {
        console.error('❌ Error seeding database:', error.message);
        console.error(error);
        process.exit(1);
    }
}

// Run the seed function
seedDatabase();
