const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');


// Create transaction
router.post('/', async (req, res) => {
try {
const { type, amount, description, date } = req.body;
if (!type || !amount || !description) return res.status(400).json({ message: 'Missing required fields' });


const t = new Transaction({ type, amount, description, date: date ? new Date(date) : new Date() });
await t.save();
res.status(201).json(t);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
});


// Get all transactions
router.get('/', async (req, res) => {
try {
const transactions = await Transaction.find().sort({ date: 1, createdAt: 1 }); // ascending by date for later balance calc
res.json(transactions);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
});


module.exports = router;