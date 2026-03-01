const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { auth } = require('../middleware/auth');

// Get all customers
router.get('/', auth, async (req, res) => {
    try {
        const customers = await db.any('SELECT * FROM customers ORDER BY name ASC');
        res.json(customers);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Add customer
router.post('/', auth, async (req, res) => {
    const { name, mobile } = req.body;
    try {
        const existing = await db.oneOrNone('SELECT * FROM customers WHERE mobile = $1', [mobile]);
        if (existing) return res.json(existing);

        const newCustomer = await db.one(
            'INSERT INTO customers (name, mobile) VALUES ($1, $2) RETURNING *',
            [name, mobile]
        );
        res.status(201).json(newCustomer);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get customer history
router.get('/:id/history', auth, async (req, res) => {
    try {
        const history = await db.any(
            'SELECT * FROM sales WHERE customer_id = $1 ORDER BY created_at DESC',
            [req.params.id]
        );
        res.json(history);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
