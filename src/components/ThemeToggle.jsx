import React, { useEffect } from 'react';
import { SunIcon, MoonIcon } from './Icons';

const ThemeToggle = () => {
  // Initialize theme based on prefers-color-scheme or default to dark
  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme');
    if (!current) {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    }
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    const newTheme = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
  };

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  return (
    <button
      className="theme-toggle btn btn-secondary"
      onClick={toggleTheme}
      aria-label="Toggle light/dark theme"
    >
      {isDark ? <SunIcon size={20} /> : <MoonIcon size={20} />}
    </button>
  );
};

export default ThemeToggle;
