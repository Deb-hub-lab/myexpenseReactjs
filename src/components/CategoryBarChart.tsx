import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Transaction } from "./Dashboard";

interface Props {
  transactions: Transaction[];
}

const CategoryBarChart: React.FC<Props> = ({ transactions }) => {
  // Group transactions by category
  const categoryTotals: { [key: string]: number } = {};

  transactions.forEach((txn) => {
    const amount = Number(txn.amount) || 0;
    const category = txn.category || "Unknown";
    categoryTotals[category] = (categoryTotals[category] || 0) + amount;
  });

  const data: { name: string; value: number }[] = Object.keys(
    categoryTotals
  ).map((key) => ({
    name: key,
    value: categoryTotals[key],
  }));

  if (data.length === 0) return <p>No transactions to display</p>;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis ticks={[0, 200, 400, 600, 800, 1000, 1200]} />
        <Tooltip />
        <Legend />
        <Bar dataKey="value" fill="#82ca9d" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CategoryBarChart;
