import React from "react";

export default function Suppliers() {
  const suppliers = [
    { id: 1, name: "AgriWorld Pvt Ltd", location: "Pune", contact: "agriworld@gmail.com" },
    { id: 2, name: "FarmFresh India", location: "Nagpur", contact: "farmfresh@gmail.com" },
    { id: 3, name: "AgroMart", location: "Nashik", contact: "agromart@gmail.com" },
    { id: 4, name: "GreenGrow", location: "Kolhapur", contact: "greengrow@gmail.com" },
  ];

  return (
    <div className="p-8 glass-card rounded-2xl">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">Suppliers Directory 🏢</h2>
      <table className="min-w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="py-3 px-4 text-gray-500 font-medium">Name</th>
            <th className="py-3 px-4 text-gray-500 font-medium">Location</th>
            <th className="py-3 px-4 text-gray-500 font-medium">Contact</th>
          </tr>
        </thead>
        <tbody>
          {suppliers.map((supplier) => (
            <tr key={supplier.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
              <td className="py-3 px-4 font-medium text-gray-800">{supplier.name}</td>
              <td className="py-3 px-4">{supplier.location}</td>
              <td className="py-3 px-4 text-blue-600 underline">{supplier.contact}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
