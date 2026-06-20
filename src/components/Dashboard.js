function Dashboard({ transactions }) {
  const income = transactions
    .filter((t) => t.type === "Income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const expense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = income - expense;

  return (
    <div>
      <h2>Dashboard Summary</h2>

      <p>Total Income: ₹{income}</p>
      <p>Total Expense: ₹{expense}</p>
      <p>Balance: ₹{balance}</p>
    </div>
  );
}

export default Dashboard;
