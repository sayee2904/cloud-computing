import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="flex items-center gap-2 px-3 py-2 rounded-full 
                 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-100 
                 transition-all duration-300 shadow-md hover:shadow-lg"
    >
      {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
      <span className="text-sm font-medium">{theme === 'light' ? 'Dark' : 'Light'}</span>
    </motion.button>
  );
};

export default ThemeToggle;
