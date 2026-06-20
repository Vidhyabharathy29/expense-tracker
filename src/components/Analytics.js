function Analytics({ transactions }) {
  const summary = {};

  transactions.forEach((t) => {
    if (t.type === "Expense") {
      summary[t.category] =
        (summary[t.category] || 0) +
        Number(t.amount);
    }
  });

  return (
    <div>
      <h2>Category Summary</h2>

      {Object.entries(summary).map(
        ([category, amount]) => (
          <p key={category}>
            {category}: ₹{amount}
          </p>
        )
      )}
    </div>
  );
}

export default Analytics;