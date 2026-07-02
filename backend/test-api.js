const BASE_URL = 'http://localhost:5000';

async function runTests() {
    console.log('=== STARTING AUTOMATED API TESTS ===');
    let token = '';

    try {
        // 1. Health Check
        const healthRes = await fetch(`${BASE_URL}/health`);
        const healthData = await healthRes.json();
        console.log('✅ Health Check passed:', healthData);

        // 2. Fetch seeded products list
        const productsRes = await fetch(`${BASE_URL}/api/products`);
        const products = await productsRes.json();
        console.log(`✅ Products list passed. Loaded ${products.length} products.`);
        if (products.length !== 8) {
            throw new Error(`Expected 8 products, but got ${products.length}`);
        }

        // 3. User Login (seeded user)
        const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'john@example.com',
                password: 'password123'
            })
        });
        const loginData = await loginRes.json();
        if (!loginData.success || !loginData.token) {
            throw new Error('Login failed: ' + JSON.stringify(loginData));
        }
        token = loginData.token;
        console.log('✅ Login passed. Token acquired.');

        // 4. Fetch User Profile (authenticated route)
        const profileRes = await fetch(`${BASE_URL}/api/auth/profile`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const profileData = await profileRes.json();
        console.log('✅ Profile route passed. Logged in user:', profileData.user.name);

        // 5. Create new Order (authenticated route)
        const orderRes = await fetch(`${BASE_URL}/api/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                items: [
                    { productId: products[0].id, quantity: 1 },
                    { productId: products[1].id, quantity: 2 }
                ],
                shippingAddress: {
                    street: '123 E-Commerce Way',
                    city: 'New Delhi',
                    pincode: '110001',
                    country: 'India'
                },
                paymentMethod: 'cod',
                couponCode: 'SAVE20'
            })
        });
        const orderData = await orderRes.json();
        if (!orderData.success || !orderData.order) {
            throw new Error('Order creation failed: ' + JSON.stringify(orderData));
        }
        console.log('✅ Order Creation passed. Order ID:', orderData.order.orderNumber);

        // 6. Fetch Orders History (authenticated route)
        const historyRes = await fetch(`${BASE_URL}/api/orders`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const historyData = await historyRes.json();
        console.log(`✅ Orders history passed. User has ${historyData.length} orders.`);
        if (historyData.length === 0) {
            throw new Error('Expected at least 1 order in user history.');
        }

        console.log('=== ALL AUTOMATED API TESTS PASSED SUCCESSFULLY! ===');
        process.exit(0);
    } catch (err) {
        console.error('❌ API Test failed:', err.message);
        process.exit(1);
    }
}

// Delay test launch slightly to allow server boot up
setTimeout(runTests, 2000);
