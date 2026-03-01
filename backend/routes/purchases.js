const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { auth, authorize } = require('../middleware/auth');

// Create a new purchase (Stock In)
router.post('/', auth, authorize(['SUPER_ADMIN', 'STORE_ADMIN']), async (req, res) => {
    const { supplier_id, invoice_number, items, total_amount, tax_amount } = req.body;

    try {
        await db.tx(async t => {
            const purchase = await t.one(
                `INSERT INTO purchases (supplier_id, invoice_number, total_amount, tax_amount) 
                VALUES ($1, $2, $3, $4) RETURNING id`,
                [supplier_id, invoice_number, total_amount, tax_amount]
            );

            for (const item of items) {
                await t.none(
                    `INSERT INTO purchase_items (purchase_id, product_id, quantity, unit_price, gst_percent) 
                    VALUES ($1, $2, $3, $4, $5)`,
                    [purchase.id, item.product_id, item.quantity, item.unit_price, item.gst_percent]
                );

                // Update stock and update purchase price if changed
                await t.none(
                    'UPDATE products SET quantity = quantity + $1, purchase_price = $2 WHERE id = $3',
                    [item.quantity, item.unit_price, item.product_id]
                );

                await t.none(
                    `INSERT INTO stock_logs (product_id, change_type, quantity, reference_id, note) 
                    VALUES ($1, 'PURCHASE', $2, $3, $4)`,
                    [item.product_id, item.quantity, purchase.id, `Purchase Invoice: ${invoice_number}`]
                );
            }

            return purchase;
        });

        res.status(201).json({ message: 'Purchase recorded and stock updated' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
