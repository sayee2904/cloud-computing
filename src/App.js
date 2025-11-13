import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Inventory from "./components/Inventory";
import Suppliers from "./components/Suppliers";
import Analytics from "./components/Analytics";
import Settings from "./components/Settings";
import "@fontsource/inter";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    // Remember theme across reloads
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <Router>
      <div
        className={`flex h-screen transition-colors duration-500 ${
          darkMode ? "bg-[#0e0e12]" : "bg-gray-50"
        }`}
      >
        <Sidebar />
        <div className="flex-1 flex flex-col">
          {/* ✅ pass darkMode + setDarkMode */}
          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
          <main className="flex-1 p-6 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/suppliers" element={<Suppliers />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
