const express = require('express');
const router = express.Router();
const { Order, OrderItem, Product, Coupon, sequelize } = require('../models');
const auth = require('../middleware/auth');

// POST /api/orders - Create Order
router.post('/', auth, async (req, res) => {
    const transaction = await sequelize.transaction();
    try {
        const { items, shippingAddress, paymentMethod, couponCode } = req.body;
        
        if (!items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ error: 'Cart items are required.' });
        }

        let subtotal = 0;
        const itemsToCreate = [];

        // Fetch products and calculate subtotal
        for (const item of items) {
            const product = await Product.findByPk(item.productId);
            if (!product) {
                await transaction.rollback();
                return res.status(400).json({ error: `Product with ID ${item.productId} not found.` });
            }
            if (product.stock < item.quantity) {
                await transaction.rollback();
                return res.status(400).json({ error: `Insufficient stock for product "${product.name}". Only ${product.stock} left.` });
            }

            subtotal += product.price * item.quantity;
            itemsToCreate.push({
                productId: product.id,
                quantity: item.quantity,
                price: product.price,
                productName: product.name,
                productInstance: product // save temporarily to update stock
            });
        }

        // Calculate discount
        let discount = 0;
        if (couponCode) {
            const coupon = await Coupon.findOne({ where: { code: couponCode, isActive: true } });
            if (coupon) {
                if (coupon.discountType === 'percentage') {
                    discount = (subtotal * coupon.discountValue) / 100;
                } else if (coupon.discountType === 'fixed') {
                    discount = coupon.discountValue;
                }
                // Cap discount at subtotal
                if (discount > subtotal) discount = subtotal;
            }
        }

        // Calculate GST Tax (18%) and Shipping
        const tax = Math.round(subtotal * 0.18);
        const shipping = subtotal > 500 ? 0 : 50;
        const total = subtotal + tax + shipping - discount;

        // Generate Order Number
        const orderNumber = 'ORD-' + Math.floor(Math.random() * 900000 + 100000);

        // Create Order record
        const order = await Order.create({
            orderNumber,
            userId: req.user.id,
            subtotal,
            tax,
            shipping,
            discount,
            total,
            status: 'confirmed', // immediately confirm mock order
            paymentMethod: paymentMethod || 'cod',
            shippingAddress: JSON.stringify(shippingAddress || '123 E-Commerce Way')
        }, { transaction });

        // Create OrderItems and reduce product stock
        for (const item of itemsToCreate) {
            await OrderItem.create({
                orderId: order.id,
                productId: item.productId,
                quantity: item.quantity,
                price: item.price,
                productName: item.productName
            }, { transaction });

            // Reduce stock count
            const product = item.productInstance;
            product.stock -= item.quantity;
            await product.save({ transaction });
        }

        await transaction.commit();
        
        // Respond with complete order data
        res.status(201).json({
            success: true,
            order: {
                id: order.id,
                orderNumber: order.orderNumber,
                total: order.total,
                status: order.status,
                createdAt: order.createdAt
            }
        });
    } catch (err) {
        await transaction.rollback();
        res.status(500).json({ error: err.message });
    }
});

// GET /api/orders - List user orders
router.get('/', auth, async (req, res) => {
    try {
        const orders = await Order.findAll({
            where: { userId: req.user.id },
            include: [{ model: OrderItem, as: 'items' }],
            order: [['createdAt', 'DESC']]
        });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
