import React from "react";
function Summary({ income, expense }) {
  return (
    <div className="summary">
      <div className="income-card">
        <h3>Total Income</h3>
        <h2>+ ₹ {income.toFixed(2)}</h2>
      </div>
      <div className="expense-card">
        <h3>Total Expense</h3>
        <h2>- ₹ {expense.toFixed(2)}</h2>
      </div>
    </div>
  );
}

export default Summary;