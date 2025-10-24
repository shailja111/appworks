import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { loadTransactions } from "./features/transactions/transactionsSlice";
import TransactionsGrid from "./components/TransactionsGrid";
import AddTransactionModal from "./components/AddTransactionModal";
import "./App.css";

export default function App() {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    dispatch(loadTransactions());
  }, [dispatch]);

  return (
    <div className="container">
      <header >
        <h1>Office Transactions</h1>
        <button className="add-btn" onClick={() => setOpen(true)}>
          + Add Transaction
        </button>
      </header>

      <TransactionsGrid />

      {open && <AddTransactionModal onClose={() => setOpen(false)} />}
    </div>
  );
}
