import React, { useState } from "react";

const Settings = () => {
  const [email, setEmail] = useState("sayee.papade23@vit.edu");
  const [theme, setTheme] = useState("light");

  return (
    <div className="p-8 glass-card rounded-2xl">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">Settings ⚙️</h2>

      <div className="space-y-6">
        {/* Profile Info */}
        <div>
          <h3 className="text-lg font-medium text-gray-700 mb-2">Profile Info</h3>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Theme Preference */}
        <div>
          <h3 className="text-lg font-medium text-gray-700 mb-2">Theme Preference</h3>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 w-full focus:ring-2 focus:ring-indigo-500"
          >
            <option value="light">Light 🌞</option>
            <option value="dark">Dark 🌙</option>
          </select>
        </div>

        <button className="bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-6 rounded-lg shadow">
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default Settings;
