const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { auth, authorize } = require('../middleware/auth');

// Get all categories
router.get('/', async (req, res) => {
    try {
        const categories = await db.any('SELECT * FROM categories ORDER BY name ASC');
        res.json(categories);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Create category
router.post('/', auth, authorize(['SUPER_ADMIN', 'STORE_ADMIN']), async (req, res) => {
    const { name, description } = req.body;
    try {
        const newCategory = await db.one(
            'INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING *',
            [name, description]
        );
        res.status(201).json(newCategory);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
