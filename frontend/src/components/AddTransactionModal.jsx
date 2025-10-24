import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTransaction } from '../features/transactions/transactionsSlice';

export default function AddTransactionModal({ onClose }) {
  const dispatch = useDispatch();
  const [type, setType] = useState('Credit');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState(null);

  const handleSave = async () => {
    setError(null);

    if (!amount || Number(amount) <= 0) return setError('Enter a valid amount');
    if (!description.trim()) return setError('Description is required');

    try {
      await dispatch(
        addTransaction({
          type,
          amount: Number(amount),
          description,
          date: new Date().toISOString(),
        })
      ).unwrap();

      onClose(); // Close modal after successful save
    } catch (err) {
      setError(err.message || 'Failed to save');
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>New Transaction</h3>

        <label>Type</label>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="Credit">Credit</option>
          <option value="Debit">Debit</option>
        </select>

        <label>Amount</label>
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          type="number"
          min="0"
          placeholder="Enter amount"
        />

        <label>Description</label>
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter description"
        />

        {error && <div className="error">{error}</div>}

        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button className="primary" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
