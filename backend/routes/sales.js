const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { auth } = require('../middleware/auth');

// Create a new sale
router.post('/', auth, async (req, res) => {
    const { customer_id, items, payment_method, total_amount, tax_amount, discount_amount } = req.body;
    const staff_id = req.user.id;

    try {
        await db.tx(async t => {
            // 1. Create Sale record
            const sale = await t.one(
                `INSERT INTO sales (customer_id, total_amount, tax_amount, discount_amount, payment_method, staff_id) 
                VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
                [customer_id, total_amount, tax_amount, discount_amount || 0, payment_method, staff_id]
            );

            for (const item of items) {
                // 2. Create Sale Item
                await t.none(
                    `INSERT INTO sale_items (sale_id, product_id, quantity, unit_price, gst_percent) 
                    VALUES ($1, $2, $3, $4, $5)`,
                    [sale.id, item.product_id, item.quantity, item.unit_price, item.gst_percent]
                );

                // 3. Deduct Stock
                const product = await t.one('UPDATE products SET quantity = quantity - $1 WHERE id = $2 RETURNING name, quantity', [item.quantity, item.product_id]);

                // 4. Log Stock Change
                await t.none(
                    `INSERT INTO stock_logs (product_id, change_type, quantity, reference_id, note) 
                    VALUES ($1, 'SALE', $2, $3, $4)`,
                    [item.product_id, -item.quantity, sale.id, `Sale #${sale.id.substring(0, 8)}`]
                );

                // 5. Check Low Stock (Simulation for now, in real app this could trigger an email/notification)
                if (product.quantity < 10) {
                    console.log(`ALERT: Low stock for ${product.name}. Current: ${product.quantity}`);
                }
            }

            // 6. Update Customer Loyalty (if customer exists)
            if (customer_id) {
                const points = Math.floor(total_amount / 100); // 1 point per 100 Rs
                await t.none('UPDATE customers SET loyalty_points = loyalty_points + $1 WHERE id = $2', [points, customer_id]);
            }

            return sale;
        });

        res.status(201).json({ message: 'Sale completed successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get sales history
router.get('/', auth, async (req, res) => {
    try {
        const sales = await db.any(
            `SELECT s.*, c.name as customer_name, u.name as staff_name 
            FROM sales s 
            LEFT JOIN customers c ON s.customer_id = c.id 
            LEFT JOIN users u ON s.staff_id = u.id 
            ORDER BY s.created_at DESC`
        );
        res.json(sales);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
