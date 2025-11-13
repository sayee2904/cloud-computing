import React, { useEffect, useState } from "react";

export default function Inventory() {
  const [items, setItems] = useState([]);

  const fetchData = async () => {
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/inventory`);
      const data = await res.json();
      setItems(data);
    } catch (error) {
      console.error("Error fetching inventory:", error);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000); // refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8 glass-card rounded-2xl">

      <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Inventory Overview 📦
      </h2>
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead>
          <tr>
            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-500">
              Item Name
            </th>
            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-500">
              Stock
            </th>
            <th className="px-4 py-2 text-left text-sm font-semibold text-gray-500">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {items.map((item) => (
            <tr key={item._id}>
              <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                {item.name}
              </td>
              <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                {item.stock}
              </td>
              <td
                className={`px-4 py-3 font-semibold ${
                  item.status === "In Stock"
                    ? "text-green-500"
                    : item.status === "Low Stock"
                    ? "text-yellow-500"
                    : "text-red-500"
                }`}
              >
                {item.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
