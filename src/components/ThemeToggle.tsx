'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme>('system');
  const [mounted, setMounted] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme') as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      // Start transition
      setIsTransitioning(true);

      // Add transition class for smooth theme switching
      root.style.setProperty('--theme-transition-duration', '300ms');

      if (theme === 'dark') {
        root.classList.add('dark');
        root.classList.remove('light');
      } else if (theme === 'light') {
        root.classList.remove('dark');
        root.classList.add('light');
      } else {
        // System theme
        const systemTheme = mediaQuery.matches ? 'dark' : 'light';
        if (systemTheme === 'dark') {
          root.classList.add('dark');
          root.classList.remove('light');
        } else {
          root.classList.remove('dark');
          root.classList.add('light');
        }
      }

      // End transition after animation completes
      setTimeout(() => {
        setIsTransitioning(false);
        root.style.removeProperty('--theme-transition-duration');
      }, 300);
    };

    const handleSystemThemeChange = () => {
      if (theme === 'system') {
        applyTheme();
      }
    };

    // Apply theme initially
    applyTheme();

    // Listen for system theme changes
    mediaQuery.addEventListener('change', handleSystemThemeChange);

    localStorage.setItem('theme', theme);

    // Cleanup listener
    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange);
    };
  }, [theme, mounted]);

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
    } else if (theme === 'dark') {
      setTheme('system');
    } else {
      setTheme('light');
    }
  };

  if (!mounted) {
    return (
      <button className="theme-toggle-button">
        <div className="theme-toggle-icon-placeholder" />
      </button>
    );
  }

  const getIcon = () => {
    switch (theme) {
      case 'light':
        return (
          <svg
            className="theme-toggle-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        );
      case 'dark':
        return (
          <svg
            className="theme-toggle-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </svg>
        );
      case 'system':
        return (
          <svg
            className="theme-toggle-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        );
    }
  };

  const getThemeLabel = () => {
    switch (theme) {
      case 'light':
        return 'Switch to dark theme';
      case 'dark':
        return 'Switch to system theme';
      case 'system':
        return 'Switch to light theme';
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className={`theme-toggle-button ${isTransitioning ? 'transitioning' : ''}`}
      title={getThemeLabel()}
      aria-label={getThemeLabel()}
    >
      <span className="theme-toggle-icon-wrapper">
        {getIcon()}
      </span>
      <span className="theme-toggle-indicator" data-theme={theme} />
    </button>
  );
};

export default ThemeToggle;