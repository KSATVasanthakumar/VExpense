import React, { useState, useEffect } from "react";
import ExpenseEntry from "./ExpenseEntry";
import ExpenseSummary from "./ExpenseSummary";
import ExpenseList from "./ExpenseList";

const ExpenseIndex = () => {
  const [expenses, setExpenses] = useState([]);

  //load data from storage
  useEffect(() => {
    const savedExpense = JSON.parse(localStorage.getItem("expenses")) || [];
    setExpenses(savedExpense);
  }, []);

  //store data to storage

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  return (
    <div>
      <h1>Expense Tracker</h1>
      <ExpenseEntry onAddExpense={addExpense} />
      <ExpenseSummary expenses={expenses} />
      <ExpenseList expenses={expenses} />
    </div>
  );
};

export default ExpenseIndex;
