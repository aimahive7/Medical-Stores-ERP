const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { auth, authorize } = require('../middleware/auth');

// Get all products with search and pagination
router.get('/', async (req, res) => {
    const { search, category, limit = 50, offset = 0 } = req.query;

    try {
        let query = 'SELECT p.*, c.name as category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id';
        const params = [];

        if (search) {
            query += ' WHERE p.name ILIKE $1 OR p.barcode = $2';
            params.push(`%${search}%`, search);
        }

        if (category) {
            query += search ? ' AND p.category_id = $' + (params.length + 1) : ' WHERE p.category_id = $1';
            params.push(category);
        }

        query += ' ORDER BY p.name ASC LIMIT $' + (params.length + 1) + ' OFFSET $' + (params.length + 2);
        params.push(limit, offset);

        const products = await db.any(query, params);
        res.json(products);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get product by barcode
router.get('/barcode/:barcode', async (req, res) => {
    try {
        const product = await db.oneOrNone('SELECT p.*, c.name as category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.barcode = $1', [req.params.barcode]);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Create product (Admin/Store Admin only)
router.post('/', auth, authorize(['SUPER_ADMIN', 'STORE_ADMIN']), async (req, res) => {
    const { name, category_id, hsn_code, batch_number, expiry_date, purchase_price, selling_price, gst_percent, quantity, supplier_id, barcode, rack_location } = req.body;

    try {
        const newProduct = await db.one(
            `INSERT INTO products 
            (name, category_id, hsn_code, batch_number, expiry_date, purchase_price, selling_price, gst_percent, quantity, supplier_id, barcode, rack_location) 
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) 
            RETURNING *`,
            [name, category_id, hsn_code, batch_number, expiry_date, purchase_price, selling_price, gst_percent, quantity || 0, supplier_id, barcode, rack_location]
        );

        // Initial Stock Log
        if (quantity > 0) {
            await db.none(
                'INSERT INTO stock_logs (product_id, change_type, quantity, note) VALUES ($1, $2, $3, $4)',
                [newProduct.id, 'ADJUSTMENT', quantity, 'Initial stock entry']
            );
        }

        res.status(201).json(newProduct);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Update product
router.put('/:id', auth, authorize(['SUPER_ADMIN', 'STORE_ADMIN']), async (req, res) => {
    const { name, category_id, hsn_code, batch_number, expiry_date, purchase_price, selling_price, gst_percent, supplier_id, barcode, rack_location } = req.body;

    try {
        const updatedProduct = await db.oneOrNone(
            `UPDATE products SET 
            name = $1, category_id = $2, hsn_code = $3, batch_number = $4, expiry_date = $5, 
            purchase_price = $6, selling_price = $7, gst_percent = $8, supplier_id = $9, 
            barcode = $10, rack_location = $11, updated_at = CURRENT_TIMESTAMP 
            WHERE id = $12 RETURNING *`,
            [name, category_id, hsn_code, batch_number, expiry_date, purchase_price, selling_price, gst_percent, supplier_id, barcode, rack_location, req.params.id]
        );

        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json(updatedProduct);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
