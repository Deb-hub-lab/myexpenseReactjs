import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { Transaction } from "./Dashboard";

interface CategoryPieChartProps {
  transactions: Transaction[];
}

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#FF6666",
  "#AA00FF",
];

const CategoryPieChart: React.FC<CategoryPieChartProps> = ({
  transactions,
}) => {
  // Calculate totals per category
  const categoryTotals: { [key: string]: number } = {};

  transactions.forEach((txn) => {
    const amount = Number(txn.amount) || 0; // lowercase 'amount'
    const category = txn.category || "Uncategorized"; // lowercase 'category'
    categoryTotals[category] = (categoryTotals[category] || 0) + amount;
  });

  // Convert object to array for Recharts
  const data = Object.keys(categoryTotals).map((key) => ({
    name: key,
    value: categoryTotals[key],
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          fill="#8884d8"
          label
        >
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default CategoryPieChart;
