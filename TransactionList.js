import React from "react";
function TransactionList({
  transactions,
  deleteTransaction,
  filter,
  setFilter
}) {
  const filteredTransactions =
    filter === "all"
      ? transactions
      : transactions.filter(
          (item) => item.type === filter
        );
  return (
    <div className="list-card">
      <h2>Transaction History</h2>

      <div className="filter-buttons">
        <button onClick={() => setFilter("all")}>
          All
        </button>
        <button onClick={() => setFilter("income")}>
          Income
        </button>
        <button onClick={() => setFilter("expense")}>
          Expense
        </button>
      </div>
      {filteredTransactions.length === 0 ? (
        <p className="empty">
          No transactions found!
        </p>
      ) : (
        filteredTransactions.map((item) => (
          <div className="transaction" key={item.id}>
            <div>
              <h3>{item.title}</h3>
              <span className={item.type}>
                {item.type}
              </span>
            </div>
            <div className="transaction-right">
              <h3 className={item.type}>
                {item.type === "income" ? "+" : "-"}
                ₹ {item.amount.toFixed(2)}
              </h3>
              <button
                className="delete-btn"
                onClick={() => deleteTransaction(item.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default TransactionList;