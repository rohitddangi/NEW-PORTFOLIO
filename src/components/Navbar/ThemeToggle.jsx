import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext.jsx';
import { Sun, Moon } from 'lucide-react';
import './Navbar.css';

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  const [isPulled, setIsPulled] = useState(false);

  const handlePull = () => {
    setIsPulled(true);
    toggleTheme();
    setTimeout(() => setIsPulled(false), 300);
  };

  return (
    <div className="rope-wrapper" onClick={handlePull} title="Pull to toggle theme">
      <motion.div
        className="rope-string"
        animate={{ height: isPulled ? 55 : 35 }}
        transition={{ type: "spring", stiffness: 300, damping: 10 }}
      >
        <div className="rope-line"></div>
        <motion.div
          className="rope-handle"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          animate={{ rotate: isPulled ? 0 : 0 }}
        >
          {isDark ? <Moon size={14} color="white" /> : <Sun size={14} color="white" />}
        </motion.div>
      </motion.div>
    </div>
  );
}
