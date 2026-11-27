import { useState, useEffect } from 'react';

export function useTheme() {
  const [theme] = useState('dark');

  useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  }, []);

  const toggleTheme = () => {
    // Disable toggling for a locked pitch-black aesthetic
  };

  return { theme, toggleTheme };
}
