import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Boxes,
  Users,
  BarChart3,
  Settings as SettingsIcon,
} from "lucide-react";

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { name: "Dashboard", path: "/", icon: <LayoutDashboard size={18} /> },
    { name: "Inventory", path: "/inventory", icon: <Boxes size={18} /> },
    { name: "Suppliers", path: "/suppliers", icon: <Users size={18} /> },
    { name: "Analytics", path: "/analytics", icon: <BarChart3 size={18} /> },
    { name: "Settings", path: "/settings", icon: <SettingsIcon size={18} /> },
  ];

  return (
    <div className="w-64 sidebar-glass text-white dark:text-white flex flex-col p-6 space-y-6">
      <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
        WarehouseApp
      </h1>

      <nav className="flex flex-col space-y-2">
        {links.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-all ${
              location.pathname === link.path
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md"
                : "text-gray-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            {link.icon}
            <span className="text-sm font-medium">{link.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
