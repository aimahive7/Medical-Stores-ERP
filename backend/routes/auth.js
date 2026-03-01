const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const { auth } = require('../middleware/auth');

// Register User
router.post('/register', async (req, res) => {
    const { name, mobile, email, password, role } = req.body;

    try {
        // Check if user already exists
        const userExists = await db.oneOrNone('SELECT * FROM users WHERE mobile = $1', [mobile]);
        if (userExists) {
            return res.status(400).json({ message: 'User already exists with this mobile number' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const newUser = await db.one(
            'INSERT INTO users (name, mobile, email, password, role) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, mobile, role',
            [name, mobile, email, hashedPassword, role || 'CUSTOMER']
        );

        // Generate JWT
        const token = jwt.sign(
            { id: newUser.id, role: newUser.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(201).json({ token, user: newUser });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Login User
router.post('/login', async (req, res) => {
    const { mobile, password } = req.body;

    try {
        const user = await db.oneOrNone('SELECT * FROM users WHERE mobile = $1', [mobile]);
        if (!user) {
            return res.status(400).json({ message: 'Invalid Credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid Credentials' });
        }

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            token,
            user: {
                id: user.id,
                name: user.name,
                mobile: user.mobile,
                role: user.role
            }
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get current user
router.get('/me', auth, async (req, res) => {
    try {
        const user = await db.one('SELECT id, name, mobile, email, role, created_at FROM users WHERE id = $1', [req.user.id]);
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
