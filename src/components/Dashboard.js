import React from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "Jan", inventory: 400 },
  { name: "Feb", inventory: 300 },
  { name: "Mar", inventory: 500 },
  { name: "Apr", inventory: 700 },
  { name: "May", inventory: 600 },
  { name: "Jun", inventory: 800 },
];

export default function Dashboard() {
  return (
    <div className="space-y-8 font-inter transition-all duration-500">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
          Overview Dashboard
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Real-time performance insights 📊
        </p>
      </motion.div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Total Items", value: "1,230", color: "from-indigo-500 to-purple-500" },
          { title: "Suppliers", value: "58", color: "from-emerald-500 to-teal-500" },
          { title: "Out of Stock", value: "12", color: "from-rose-500 to-red-600" },
          { title: "Revenue", value: "Rs. 23,450", color: "from-orange-400 to-amber-500" },
        ].map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-[1px] rounded-2xl bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 shadow-lg"
          >
            <div className="bg-white dark:bg-[#1b1b2f] p-6 rounded-2xl hover:scale-[1.02] transition-transform">
              <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">{card.title}</h3>
              <p
                className={`text-2xl font-bold bg-gradient-to-r ${card.color} text-transparent bg-clip-text mt-2`}
              >
                {card.value}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Chart Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white dark:bg-[#1b1b2f] p-6 rounded-2xl shadow-lg"
      >
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          Inventory Trends 📈
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="name" stroke="#8884d8" />
            <YAxis stroke="#8884d8" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1b1b2f",
                borderRadius: "10px",
                border: "none",
                color: "#fff",
              }}
            />
            <Line
              type="monotone"
              dataKey="inventory"
              stroke="#6366f1"
              strokeWidth={3}
              dot={{ fill: "#6366f1" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Recent Items */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white dark:bg-[#1b1b2f] p-6 rounded-2xl shadow-lg"
      >
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          Recently Added Items 🧾
        </h2>
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {[
            { name: "Tractor Engine Oil", status: "In Stock", color: "text-emerald-400" },
            { name: "Fertilizer (Urea)", status: "Low Stock", color: "text-amber-400" },
            { name: "Pesticide Spray Pump", status: "Out of Stock", color: "text-rose-400" },
          ].map((item, i) => (
            <li
              key={i}
              className="py-3 flex justify-between text-gray-700 dark:text-gray-300"
            >
              <span>{item.name}</span>
              <span className={item.color}>{item.status}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
