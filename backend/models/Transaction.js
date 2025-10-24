const mongoose = require('mongoose');


const TransactionSchema = new mongoose.Schema({
type: {
type: String,
enum: ['Credit', 'Debit'],
required: true
},
amount: { type: Number, required: true },
description: { type: String, required: true },
date: { type: Date, required: true, default: Date.now }
}, { timestamps: true });


module.exports = mongoose.model('Transaction', TransactionSchema);