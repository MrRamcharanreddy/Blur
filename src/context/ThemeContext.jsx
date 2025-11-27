import React, { createContext, useContext, useState, useEffect } from 'react';
import { isMidnightMode } from '../utils/timeChecker';

const ThemeContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  // 'default' (system/time based) or 'midnight' (manual override)
  const [themeOverride, setThemeOverride] = useState(() => {
    return localStorage.getItem('echo_theme_override') || 'default';
  });

  const [isMidnight, setIsMidnight] = useState(isMidnightMode());

  useEffect(() => {
    // Check time every minute
    const interval = setInterval(() => {
      setIsMidnight(isMidnightMode());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const toggleMidnightOverride = () => {
    setThemeOverride(prev => {
      const newTheme = prev === 'default' ? 'midnight' : 'default';
      localStorage.setItem('echo_theme_override', newTheme);
      return newTheme;
    });
  };

  // Effective theme is midnight if time is right OR manual override is on
  const effectiveIsMidnight = isMidnight || themeOverride === 'midnight';

  useEffect(() => {
    if (effectiveIsMidnight) {
      document.documentElement.classList.add('midnight-theme');
    } else {
      document.documentElement.classList.remove('midnight-theme');
    }
  }, [effectiveIsMidnight]);

  return (
    <ThemeContext.Provider
      value={{
        isMidnight: effectiveIsMidnight,
        toggleMidnightOverride,
        manualOverride: themeOverride === 'midnight',
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
