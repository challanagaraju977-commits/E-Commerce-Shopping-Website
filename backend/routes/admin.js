const express = require('express');
const router = express.Router();
const { Order, OrderItem, Product, User, sequelize } = require('../models');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');

// Apply admin checks to all routes in this file
router.use(auth);
router.use(adminAuth);

// GET /api/admin/stats - Retrieve dashboard summary data
router.get('/stats', async (req, res) => {
    try {
        const totalSalesResult = await Order.sum('total') || 0;
        const totalOrders = await Order.count();
        const totalUsers = await User.count({ where: { role: 'user' } });
        
        // Find products with stock level below 25 units
        const lowStockProducts = await Product.findAll({
            where: {
                stock: {
                    [sequelize.Sequelize.Op.lt]: 25
                }
            },
            attributes: ['id', 'name', 'sku', 'stock', 'price']
        });

        res.json({
            success: true,
            stats: {
                totalSales: totalSalesResult,
                totalOrders,
                totalUsers,
                lowStockCount: lowStockProducts.length,
                lowStockProducts
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/admin/orders - Retrieve all customer orders
router.get('/orders', async (req, res) => {
    try {
        const orders = await Order.findAll({
            include: [
                { model: OrderItem, as: 'items' },
                { model: User, as: 'user', attributes: ['firstName', 'lastName', 'email'] }
            ],
            order: [['createdAt', 'DESC']]
        });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT /api/admin/orders/:id/status - Update shipment tracking status
router.put('/orders/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
        
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ error: 'Invalid order status value.' });
        }

        const order = await Order.findByPk(req.params.id);
        if (!order) {
            return res.status(404).json({ error: 'Order not found.' });
        }

        order.status = status;
        await order.save();

        res.json({ success: true, message: 'Order status updated successfully.', status: order.status });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT /api/admin/products/:id/stock - Adjust product stock levels
router.put('/products/:id/stock', async (req, res) => {
    try {
        const { stock } = req.body;
        
        if (stock === undefined || isNaN(parseInt(stock)) || parseInt(stock) < 0) {
            return res.status(400).json({ error: 'Stock must be a non-negative integer.' });
        }

        const product = await Product.findByPk(req.params.id);
        if (!product) {
            return res.status(404).json({ error: 'Product not found.' });
        }

        product.stock = parseInt(stock);
        await product.save();

        res.json({ success: true, message: 'Product stock updated successfully.', stock: product.stock });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
