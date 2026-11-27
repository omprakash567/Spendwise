import React, { useState } from "react";
function AddTransaction({ addTransaction }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "" || amount === "" ||
        Number(amount) <= 0) {
      alert("Please enter valid details!");
      return;
    }
    addTransaction({
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      type: type
    });
    setTitle("");
    setAmount("");
    setType("income");
    alert("Transaction added successfully!");
  };
  return (
    <div className="form-card">
      <h2>Add New Transaction</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Transaction Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}/>
        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0.01"
          step="0.01"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <button type="submit">
          Add Transaction
        </button>
      </form>
    </div>
  );
}

export default AddTransaction;