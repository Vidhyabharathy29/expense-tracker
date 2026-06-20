import React, { useState } from "react";

function TransactionForm({ addTransaction }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Expense");
  const [category, setCategory] = useState("");

  const handleSubmit = () => {
    if (!title || !amount || !category) {
      alert("Please fill all fields");
      return;
    }

    const transaction = {
      title,
      amount,
      type,
      category,
    };

    addTransaction(transaction);

    setTitle("");
    setAmount("");
    setCategory("");
  };

  return (
    <div>
      <h2>Add Transaction</h2>

      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br /><br />

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option>Income</option>
        <option>Expense</option>
      </select>

      <br /><br />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Add Transaction
      </button>
    </div>
  );
}

export default TransactionForm;