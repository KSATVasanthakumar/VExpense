import React from "react";

const ExpenseList = ({ expenses }) => {
  return (
    <div>
      <h2>Expense List</h2>
      <ul>
        {expenses.length > 0 ? (
          expenses.map((item, index) => (
            <li key={index}>
              {item.description} - {item.amount.toFixed(2)} on {item.date}
            </li>
          ))
        ) : (
          <>
            {" "}
            <p>No Expense Added</p>
          </>
        )}
      </ul>
    </div>
  );
};

export default ExpenseList;
