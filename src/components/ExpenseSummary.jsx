import React from "react";

const ExpenseSummary = ({ expenses }) => {
  console.log("expense", expenses);
  const total = expenses.reduce((acc, expense) => acc + expense.amount, 0);

  return (
    <>
      <h2>Expense Total Amount</h2>
      <p>{total.toFixed(2)}</p>
    </>
  );
};

export default ExpenseSummary;
