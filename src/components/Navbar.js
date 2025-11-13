import { Sun, Moon } from "lucide-react";

export default function Navbar({ darkMode, setDarkMode }) {
  return (
    <div
      className={`h-16 flex items-center justify-between px-6 transition-all duration-500 navbar-light ${
        darkMode
          ? "backdrop-blur-md bg-gradient-to-r from-[#1e1b4b]/80 to-[#111827]/80 border-white/10"
          : "bg-white border-gray-200 shadow-md"
      }`}
    >
      {/* Title */}
      <h1
        className={`text-xl font-semibold ${
          darkMode
            ? "bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent"
            : "text-gray-800"
        }`}
      >
        Dashboard
      </h1>

      {/* Right side controls */}
      <div className="flex items-center space-x-4">
        {/* 🌗 Theme Toggle Button */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`p-2 rounded-full border transition-all duration-300 ${
            darkMode
              ? "bg-white/10 border-white/20 hover:bg-white/20"
              : "bg-gray-50 border-gray-300 hover:bg-gray-200"
          }`}
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {darkMode ? (
            <Sun size={18} className="text-yellow-400" />
          ) : (
            <Moon size={18} className="text-gray-600" />
          )}
        </button>

        {/* 👋 Welcome Message */}
        <span
          className={`font-medium ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          Welcome, Sayee 👋
        </span>

        {/* 🧑‍💻 Avatar */}
        <img
          src="https://avatars.githubusercontent.com/u/9919?v=4"
          alt="User"
          className={`w-8 h-8 rounded-full border object-cover ${
            darkMode ? "border-white/20" : "border-gray-300"
          }`}
        />
      </div>
    </div>
  );
}
