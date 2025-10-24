import React from "react";
import { useSelector } from "react-redux";
import { selectTransactionsWithRunningBalance } from "../features/transactions/transactionsSlice";
import { format } from "date-fns";

export default function TransactionsGrid() {
  const rows = useSelector(selectTransactionsWithRunningBalance);

  return (
    <div className="transactions-container">

      <div className="table-wrapper">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Credit (₹)</th>
              <th>Debit (₹)</th>
              <th>Running Balance (₹)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r._id}>
                <td>{format(new Date(r.date), "MM/dd/yyyy")}</td>
                <td>{r.description}</td>
                <td className="credit">
                  {r.type === "Credit" ? r.amount.toFixed(2) : ""}
                </td>
                <td className="debit">
                  {r.type === "Debit" ? r.amount.toFixed(2) : ""}
                </td>
                <td className="balance">{r.runningBalance.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
