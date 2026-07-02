const express = require('express');
const router = express.Router();
const { Product, Category } = require('../models');
const { Op } = require('sequelize');

// GET /api/products
router.get('/', async (req, res) => {
    try {
        const { q, category } = req.query;
        const whereClause = {};

        // Category filter
        if (category) {
            const cat = await Category.findOne({ where: { slug: category } });
            if (cat) {
                whereClause.categoryId = cat.id;
            } else {
                // Category not found
                return res.json([]);
            }
        }

        // Search query filter
        if (q) {
            whereClause[Op.or] = [
                { name: { [Op.like]: `%${q}%` } },
                { description: { [Op.like]: `%${q}%` } },
                { brand: { [Op.like]: `%${q}%` } }
            ];
        }

        const products = await Product.findAll({
            where: whereClause,
            include: [{ model: Category, as: 'category', attributes: ['name', 'slug'] }]
        });

        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findByPk(req.params.id, {
            include: [{ model: Category, as: 'category', attributes: ['name', 'slug'] }]
        });
        
        if (!product) {
            return res.status(404).json({ error: 'Product not found.' });
        }

        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
