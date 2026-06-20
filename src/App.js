import { useState, useEffect } from "react";
import TransactionForm from "./components/TransactionForm";
import Dashboard from "./components/Dashboard";
import Analytics from "./components/Analytics";
import "./App.css";
import ExpenseChart from "./components/ExpenseChart";



function App() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const savedTransactions =
      JSON.parse(localStorage.getItem("transactions")) || [];

    setTransactions(savedTransactions);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, transaction]);
  };
  const deleteTransaction = (indexToDelete) => {
  setTransactions(
    transactions.filter((_, index) => index !== indexToDelete)
  );
};

  return (
  <div className="App">
    <h1>Daily Expense Analytics Dashboard</h1>

    <TransactionForm addTransaction={addTransaction} />

    <Dashboard transactions={transactions} />

    <Analytics transactions={transactions} />

    <div className="card">
      <ExpenseChart transactions={transactions} />
    </div>

  </div>
);
 
}

export default App;



