import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const barData = [
  { name: "Jan", stock: 400 },
  { name: "Feb", stock: 300 },
  { name: "Mar", stock: 500 },
  { name: "Apr", stock: 200 },
  { name: "May", stock: 350 },
];

const pieData = [
  { name: "In Stock", value: 65 },
  { name: "Low Stock", value: 25 },
  { name: "Out of Stock", value: 10 },
];

const COLORS = ["#7c3aed", "#a78bfa", "#f87171"];

export default function Analytics() {
  return (
    <div className="p-8 glass-card rounded-2xl">
      <h2 className="text-2xl font-semibold mb-6 bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
        Analytics Overview 📊
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bar Chart */}
        <div className="bg-white/5 backdrop-blur-xl p-6 rounded-xl shadow-glow">
          <h3 className="text-lg text-gray-300 mb-4">Monthly Stock Movement</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip
                contentStyle={{
                  background: "rgba(30,30,50,0.9)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "10px",
                }}
                labelStyle={{ color: "#fff" }}
              />
              <Bar dataKey="stock" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white/5 backdrop-blur-xl p-6 rounded-xl shadow-glow flex flex-col items-center justify-center">
          <h3 className="text-lg text-gray-300 mb-4">Inventory Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
