const bcrypt = require('bcryptjs');
const { sequelize, Category, User, Product, Coupon } = require('./models');

async function seed() {
    try {
        console.log('Starting database seeding...');
        await sequelize.sync({ force: true });
        console.log('Database tables cleared and synced.');

        // 1. Seed Categories
        const categories = await Category.bulkCreate([
            { name: 'Smartphones', description: 'Mobile phones and smartphones', slug: 'smartphones' },
            { name: 'Laptops', description: 'Computers and laptops', slug: 'laptops' },
            { name: 'Tablets', description: 'Tablets and iPad devices', slug: 'tablets' },
            { name: 'Accessories', description: 'Electronics accessories', slug: 'accessories' },
            { name: 'Smart Home', description: 'Smart home devices', slug: 'smart-home' }
        ]);
        console.log(`Seeded ${categories.length} categories.`);

        // 2. Seed Coupons
        const coupons = await Coupon.bulkCreate([
            { code: 'SAVE10', description: '10% off on all products', discountType: 'percentage', discountValue: 10, minPurchase: 500 },
            { code: 'SAVE20', description: '20% off on purchases above 1000', discountType: 'percentage', discountValue: 20, minPurchase: 1000 },
            { code: 'FLAT500', description: 'Flat 500 rupees off on purchases above 2000', discountType: 'fixed', discountValue: 500, minPurchase: 2000 },
            { code: 'WELCOME50', description: 'Welcome bonus 50 rupees off', discountType: 'fixed', discountValue: 50, minPurchase: 100 }
        ]);
        console.log(`Seeded ${coupons.length} coupons.`);

        // 3. Seed Users
        const johnPassword = await bcrypt.hash('password123', 10);
        const adminPassword = await bcrypt.hash('password123', 10);

        const users = await User.bulkCreate([
            { firstName: 'John', lastName: 'Doe', email: 'john@example.com', password: johnPassword, role: 'user', phone: '9876543210' },
            { firstName: 'Admin', lastName: 'User', email: 'admin@example.com', password: adminPassword, role: 'admin', phone: '9999999999' }
        ]);
        console.log(`Seeded ${users.length} users.`);

        // 4. Seed Products
        const products = await Product.bulkCreate([
            {
                name: 'iPhone 14 Pro',
                description: 'Latest Apple smartphone with advanced camera system and A16 Bionic chip',
                brand: 'Apple',
                price: 99999,
                originalPrice: 129999,
                image: 'images/iphonex-phone.jpg',
                sku: 'IPHONE14PRO001',
                stock: 50,
                rating: 4.5,
                reviewCount: 128,
                categoryId: categories[0].id
            },
            {
                name: 'Samsung Galaxy S23',
                description: 'Samsung flagship smartphone with 200MP camera and latest Snapdragon processor',
                brand: 'Samsung',
                price: 84999,
                originalPrice: 104999,
                image: 'images/iphonex-phone.jpg',
                sku: 'SAMS23001',
                stock: 45,
                rating: 4.3,
                reviewCount: 95,
                categoryId: categories[0].id
            },
            {
                name: 'OnePlus 11',
                description: 'Premium smartphone with 120Hz display and fast charging',
                brand: 'OnePlus',
                price: 64999,
                originalPrice: 79999,
                image: 'images/iphonex-phone.jpg',
                sku: 'ONEPLUS11001',
                stock: 30,
                rating: 4.2,
                reviewCount: 67,
                categoryId: categories[0].id
            },
            {
                name: 'MacBook Pro 16',
                description: 'Powerful laptop for professionals with M2 Max chip and stunning Retina display',
                brand: 'Apple',
                price: 199999,
                originalPrice: 249999,
                image: 'images/ps4-gaming.jpg',
                sku: 'MACBOOKPRO16001',
                stock: 20,
                rating: 4.7,
                reviewCount: 52,
                categoryId: categories[1].id
            },
            {
                name: 'Dell XPS 13',
                description: 'Ultraportable laptop with stunning InfinityEdge display',
                brand: 'Dell',
                price: 89999,
                originalPrice: 119999,
                image: 'images/ps4-gaming.jpg',
                sku: 'DELLXPS13001',
                stock: 35,
                rating: 4.4,
                reviewCount: 78,
                categoryId: categories[1].id
            },
            {
                name: 'iPad Air',
                description: 'Versatile tablet with M1 chip for work and entertainment',
                brand: 'Apple',
                price: 59999,
                originalPrice: 79999,
                image: 'images/iphonex-phone.jpg',
                sku: 'IPADAIR001',
                stock: 40,
                rating: 4.6,
                reviewCount: 89,
                categoryId: categories[2].id
            },
            {
                name: 'Sony WH-1000XM5',
                description: 'Premium noise-cancelling wireless headphones',
                brand: 'Sony',
                price: 29999,
                originalPrice: 39999,
                image: 'images/ps4-gaming.jpg',
                sku: 'SONYXM5001',
                stock: 60,
                rating: 4.8,
                reviewCount: 234,
                categoryId: categories[3].id
            },
            {
                name: 'JBL Flip 6',
                description: 'Portable waterproof Bluetooth speaker',
                brand: 'JBL',
                price: 7999,
                originalPrice: 9999,
                image: 'images/ps4-gaming.jpg',
                sku: 'JBLFLIP6001',
                stock: 100,
                rating: 4.4,
                reviewCount: 156,
                categoryId: categories[3].id
            }
        ]);
        console.log(`Seeded ${products.length} products.`);
        console.log('Database seeding successfully completed.');
        process.exit(0);
    } catch (err) {
        console.error('Seeding failed:', err);
        process.exit(1);
    }
}

seed();
