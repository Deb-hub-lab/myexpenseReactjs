import React, { useEffect, useState } from "react";
import CategoryPieChart from "./CategoryPieChart";
import CategoryBarChart from "./CategoryBarChart";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export interface Transaction {
  id: number;
  date: string;
  amount: number; // matches API
  category: string; // matches API
  description: string;
}

// Define the shape of our data
interface ChartData {
  name: string;
  value: number;
  [key: string]: string | number;
}

// Colors for the pie slices
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const Dashboard: React.FC = () => {
  const [data, setData] = useState<ChartData[]>([] as ChartData[]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await fetch("https://localhost:7146/api/Expenditures");
        if (!res.ok) throw new Error("Failed to fetch transactions");

        const data: Transaction[] = await res.json();
        console.log("Transactions API Response:", data); // check API response
        setTransactions(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load transactions");
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();

    // Original hardcoded data for existing charts
    setData([
      { name: "January", value: 20 },
      { name: "February", value: 35 },
      { name: "March", value: 30 },
      { name: "April", value: 60 },
    ]);
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      {/* API-based charts */}
      <h4 style={{ margin: 0, padding: 0 }}>
        Data used from API Response (Expense Category wise)
      </h4>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {/* Bar Chart */}
        <div style={{ flex: 1, minWidth: 300, height: 250 }}>
       
          {/* smaller width/height */}
          <CategoryBarChart transactions={transactions} />
        </div>

        {/* Pie Chart */}
        <div style={{ flex: 1, minWidth: 300, height: 250 }}>
       
          {/* smaller width/height */}
          <CategoryPieChart transactions={transactions} />
        </div>
      </div>

      <hr style={{ margin: 0 }} />
      <h4 style={{ margin: 0, padding: 0 }}>Data used from In-Memory</h4>

      {/* Original charts */}
      <div
        className="chart-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
          gap: "20px",
        }}
      >
        {/* Bar Chart */}
        <div
          className="chart-card"
          style={{ flex: 1, minWidth: 300, height: 250, margin: 0, padding: 0 }}
        >
          <h4 style={{ margin: 0, padding: 0 }}>Hiring Overview</h4>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis ticks={[0, 10, 20, 30, 40, 50, 60, 70]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div
          className="chart-card"
          style={{ flex: 1, minWidth: 300, height: 250, margin: 0, padding: 0 }}
        >
          <h4 style={{ margin: 0, padding: 0 }}>Hiring Trend</h4>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis ticks={[0, 10, 20, 30, 40, 50, 60, 70]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="value" stroke="#82ca9d" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Donut Chart */}
        <div className="chart-card">
          <h4>Location Distribution</h4>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                fill="#8884d8"
                label
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
