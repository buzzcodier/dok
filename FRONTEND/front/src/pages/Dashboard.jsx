import { useEffect, useState } from "react";
import api from "../api/axios";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]); // Store category names

  useEffect(() => {
    // Fetch both at the same time
    Promise.all([
      api.get("transactions/"),
      api.get("categories/")
    ])
      .then(([transRes, catRes]) => {
        setTransactions(transRes.data);
        setCategories(catRes.data);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  // 1. Create a Lookup Map for Category Names
  // Turns [{id: 1, name: 'Food'}, ...] into { 1: 'Food' }
  const categoryMap = {};
  categories.forEach(cat => {
    categoryMap[cat.id] = cat.name;
  });

  // 2. Calculations
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

  const balance = income - expenses;

  // 3. Group Expenses by Category Name
  const expenseData = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      // Get the ID from the transaction
      const catId = t.Category || t.category; 
      // Look up the name using our map, fallback to "Other"
      const catName = categoryMap[catId] || "Other";
      
      expenseData[catName] = (expenseData[catName] || 0) + parseFloat(t.amount || 0);
    });

  const chartData = Object.keys(expenseData).map((name) => ({
    name: name,
    amount: expenseData[name],
  }));

  // Expanded color palette (10 colors)
  const COLORS = [
    "#22c55e", "#ef4444", "#3b82f6", "#f59e0b", "#a855f7",
    "#06b6d4", "#ec4899", "#8b5cf6", "#10b981", "#f97316"
  ];

  return (
    <div className="p-6  w-full space-y-6  bg-yellow-300 ">
      <h2 className="text-2xl font-bold text-gray-800">Financial Overview</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Total Income</h3>
          <p className="text-3xl font-bold text-green-600">Ksh {income.toLocaleString()}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Total Expenses</h3>
          <p className="text-3xl font-bold text-red-600">Ksh {expenses.toLocaleString()}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Current Balance</h3>
          <p className="text-3xl font-bold text-blue-600">Ksh {balance.toLocaleString()}</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <h3 className="mb-6 text-lg font-semibold text-gray-700">Expense Distribution</h3>
        <div className="h-96 w-full"> 
          {chartData.length === 0 ? (
            <div className="flex items-center justify-center h-full text-gray-400">
              No transactions found.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="amount"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60} // Turned it into a Donut Chart for better looks
                  outerRadius={120}
                  paddingAngle={5}
                  label
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   formatter={(value) => `Ksh ${value.toLocaleString()}`}
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}