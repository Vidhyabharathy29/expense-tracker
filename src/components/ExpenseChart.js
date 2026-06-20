import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell
} from "recharts";

function ExpenseChart({ transactions }) {
  const expenseData = {};

  transactions.forEach((t) => {
    if (t.type === "Expense") {
      expenseData[t.category] =
        (expenseData[t.category] || 0) + Number(t.amount);
    }
  });

  const data = Object.keys(expenseData).map((category) => ({
    category,
    amount: expenseData[category],
  }));

  return (
  <div>
    <h2>Expense Analysis Chart</h2>

    <BarChart width={500} height={300} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="category" />
      <YAxis />
      <Tooltip />

      <Bar dataKey="amount">
        {data.map((entry, index) => (
          <Cell
            key={`cell-${index}`}
            fill={
              ["#3498db", "#e74c3c", "#2ecc71", "#f39c12", "#9b59b6"][index % 5]
            }
          />
        ))}
      </Bar>
    </BarChart>
  </div>
);
}
export default ExpenseChart;