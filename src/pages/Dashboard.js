import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

export default function Dashboard() {
  // Demo data for the chart
  const data = [
    { name: "Jan", stock: 120 },
    { name: "Feb", stock: 98 },
    { name: "Mar", stock: 150 },
    { name: "Apr", stock: 80 },
    { name: "May", stock: 170 },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-blue-500 text-white rounded-2xl p-5 shadow-md">
          <h2 className="text-lg">Total Inventory</h2>
          <p className="text-3xl font-semibold mt-2">1,240</p>
        </div>

        <div className="bg-green-500 text-white rounded-2xl p-5 shadow-md">
          <h2 className="text-lg">Suppliers</h2>
          <p className="text-3xl font-semibold mt-2">32</p>
        </div>

        <div className="bg-yellow-500 text-white rounded-2xl p-5 shadow-md">
          <h2 className="text-lg">Low Stock Items</h2>
          <p className="text-3xl font-semibold mt-2">14</p>
        </div>

        <div className="bg-red-500 text-white rounded-2xl p-5 shadow-md">
          <h2 className="text-lg">Pending Orders</h2>
          <p className="text-3xl font-semibold mt-2">8</p>
        </div>
      </div>

      {/* Chart section */}
      <div className="bg-white rounded-2xl shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Monthly Stock Overview</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="stock" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Low stock list */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Low Stock Alerts</h2>
        <ul className="space-y-2">
          <li className="flex justify-between border-b pb-2">
            <span>Product A</span>
            <span className="text-red-500">5 left</span>
          </li>
          <li className="flex justify-between border-b pb-2">
            <span>Product B</span>
            <span className="text-red-500">2 left</span>
          </li>
          <li className="flex justify-between border-b pb-2">
            <span>Product C</span>
            <span className="text-red-500">8 left</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
