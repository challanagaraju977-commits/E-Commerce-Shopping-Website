const BASE_URL = 'http://localhost:5000';

async function runAdminTests() {
    console.log('=== STARTING AUTOMATED ADMIN DASHBOARD TESTS ===');
    let token = '';

    try {
        // 1. Authenticate as Admin
        const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: 'admin@example.com',
                password: 'password123'
            })
        });
        const loginData = await loginRes.json();
        if (!loginData.success || !loginData.token) {
            throw new Error('Admin login failed: ' + JSON.stringify(loginData));
        }
        token = loginData.token;
        console.log('✅ Admin login passed. Token acquired.');

        // 2. Fetch Dashboard Statistics
        const statsRes = await fetch(`${BASE_URL}/api/admin/stats`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const statsData = await statsRes.json();
        if (!statsData.success || !statsData.stats) {
            throw new Error('Fetch stats failed: ' + JSON.stringify(statsData));
        }
        console.log('✅ Fetch Admin Stats passed. Stats:', statsData.stats);

        // 3. Fetch All Orders List
        const ordersRes = await fetch(`${BASE_URL}/api/admin/orders`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const orders = await ordersRes.json();
        if (!Array.isArray(orders)) {
            throw new Error('Fetch orders failed to return array: ' + JSON.stringify(orders));
        }
        console.log(`✅ Fetch Admin Orders list passed. Retrieved ${orders.length} orders.`);

        // 4. Update Order Status
        if (orders.length > 0) {
            const targetOrderId = orders[0].id;
            const statusRes = await fetch(`${BASE_URL}/api/admin/orders/${targetOrderId}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status: 'shipped' })
            });
            const statusData = await statusRes.json();
            if (!statusData.success || statusData.status !== 'shipped') {
                throw new Error('Update order status failed: ' + JSON.stringify(statusData));
            }
            console.log(`✅ Update Order Status passed for order ID ${targetOrderId}. Status set to: shipped.`);
        }

        // 5. Update Product Stock Control
        const targetProdId = 1;
        const testStockValue = 88;
        const stockRes = await fetch(`${BASE_URL}/api/admin/products/${targetProdId}/stock`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ stock: testStockValue })
        });
        const stockData = await stockRes.json();
        if (!stockData.success || stockData.stock !== testStockValue) {
            throw new Error('Update product stock failed: ' + JSON.stringify(stockData));
        }
        console.log(`✅ Update Product Stock passed for product ID ${targetProdId}. Stock set to: ${testStockValue}.`);

        // 6. Query public products catalog to verify change persisted
        const prodRes = await fetch(`${BASE_URL}/api/products/${targetProdId}`);
        const prod = await prodRes.json();
        if (prod.stock !== testStockValue) {
            throw new Error(`Persistency assertion failed: Expected stock of ${testStockValue}, but got ${prod.stock}`);
        }
        console.log(`✅ Persistency assertion verified. SQLite database reports updated product stock.`);

        console.log('=== ALL AUTOMATED ADMIN PORTAL TESTS PASSED SUCCESSFULLY! ===');
        process.exit(0);
    } catch (err) {
        console.error('❌ Admin Test failed:', err.message);
        process.exit(1);
    }
}

// Start tests
runAdminTests();
