import React, { useState } from "react";

const ExpenseEntry = ({ onAddExpense }) => {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const expense = { description, amount: parseFloat(amount), date };
    onAddExpense(expense);
    setDescription("");
    setDate("");
    setAmount("");
  };

  return (
    <>
      <div>ExpenseEntry</div>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Description</label>
          <input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div>
          <label>Amount</label>
          <input
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div>
          <label>Date</label>
          <input
            placeholder="Date"
            value={date}
            type="date"
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <button type="submit">Add Expense</button>
      </form>
    </>
  );
};

export default ExpenseEntry;
