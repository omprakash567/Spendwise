import React, { useEffect, useState } from "react";
import Login from "./Login";
import "./App.css";
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Income");
  const [filter, setFilter] = useState("All");
  const handleLogin = (email) => {
    if(!email ||!email.trim()){
      alert("Please enter a valid emial")
    }
    const user = email.trim().toLowerCase();
    const savedData = localStorage.getItem("spendwise_" + user);
    try {
      setTransactions(savedData ? JSON.parse(savedData) : []);
    } catch {
      setTransactions([]);
    }
    setUserEmail(user);
    setIsLoggedIn(true);
  };
  useEffect(() => {
    if (isLoggedIn && userEmail) {
      localStorage.setItem(
        "spendwise_" + userEmail,
        JSON.stringify(transactions)
      );
    }
  }, [transactions, userEmail, isLoggedIn]);
  const addTransaction = (e) => {
    e.preventDefault();
    if (!name.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter valid transaction details!");
      return;
    }
    const newTransaction = {
      id: Date.now(),
      name: name.trim(),
      amount: Number(amount),
      type: type
    };
    setTransactions((previous) => [
      newTransaction,
      ...previous
    ]);
    setName("");
    setAmount("");
    setType("Income");
  };
  const deleteTransaction = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?"
    );
    if (confirmDelete) {
      setTransactions((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }
  };
  const income = transactions
    .filter((item) => item.type === "Income")
    .reduce((total, item) => total + item.amount, 0);
  const expenses = transactions
    .filter((item) => item.type === "Expense")
    .reduce((total, item) => total + item.amount, 0);
  const balance = income - expenses;
  const filteredTransactions = transactions.filter((item) => {
    if (filter === "All") return true;
    return item.type === filter;
  });
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail("");
    setTransactions([]);
    setFilter("All");
  };
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }
  return (
    <div className="app">
      <header className="top-header">
        <div className="brand">
          <span className="brand-icon">₹</span>
          <h2>SpendWise</h2>
        </div>
        <div className="user-section">
          <span className="user-email">{userEmail}</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>
      <main className="dashboard">
        <div className="welcome-section">
          <div>
            <h1>Dashboard</h1>
            <p>Manage your money and track your spending.</p>
          </div>
          <span className="welcome-icon">💰</span>
        </div>
        <section className="summary-cards">
          <div className="summary-card balance-card">
            <p>Total Balance</p>
            <h2>₹{balance.toLocaleString("en-IN")}</h2>
            <span>Your available balance</span>
          </div>

          <div className="summary-card income-card">
            <p>Total Income</p>
            <h2>₹{income.toLocaleString("en-IN")}</h2>
            <span>Money received</span>
          </div>
          <div className="summary-card expense-card">
            <p>Total Expenses</p>
            <h2>₹{expenses.toLocaleString("en-IN")}</h2>
            <span>Money spent</span>
          </div>
        </section>
        <section className="content-card">
          <h2>Add Transaction</h2>
          <p className="section-description">
            Enter your income or expense details.
          </p>

          <form className="transaction-form" onSubmit={addTransaction}>
            <div className="form-group">
              <label>Transaction Name</label>
              <input
                type="text"
                placeholder="Example: Salary, Shopping"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Amount (₹)</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}/>
            </div>

            <div className="form-group">
              <label>Transaction Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="Income">Income</option>
                <option value="Expense">Expense</option>
              </select>
            </div>

            <button type="submit" className="add-btn">
              + Add Transaction
            </button>
          </form>
        </section>
        <section className="content-card history-card">
          <div className="history-heading">
            <div>
              <h2>Transaction History</h2>
              <p className="section-description">
                View and manage your transactions.
              </p>
            </div>

            <select
              className="filter-select"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Income">Income</option>
              <option value="Expense">Expenses</option>
            </select>
          </div>

          {filteredTransactions.length === 0 ? (
            <div className="empty-state">
              <div>📋</div>
              <h3>No transactions found</h3>
              <p>Add your first transaction to get started.</p>
            </div>
          ) : (
            <div className="transaction-list">
              {filteredTransactions.map((item) => (
                <div className="transaction-item" key={item.id}>
                  <div className="transaction-info">
                    <div
                      className={
                        item.type === "Income"
                          ? "transaction-icon income-icon"
                          : "transaction-icon expense-icon"
                      }
                    >
                      {item.type === "Income" ? "↙" : "↗"}
                    </div>

                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.type}</p>
                    </div>
                  </div>

                  <div className="transaction-actions">
                    <strong
                      className={
                        item.type === "Income"
                          ? "income-text"
                          : "expense-text"
                      }
                    >
                      {item.type === "Income" ? "+" : "-"}₹
                      {item.amount.toLocaleString("en-IN")}
                    </strong>

                    <button
                      className="delete-btn"
                      onClick={() => deleteTransaction(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <footer className="footer">
          <p>© 2026 SpendWise. Manage your money wisely.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;