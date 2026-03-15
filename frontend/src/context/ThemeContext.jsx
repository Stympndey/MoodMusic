import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isLightMode, setIsLightMode] = useState(false);
  const [moodTheme, setMoodTheme] = useState('');

  useEffect(() => {
    const body = document.body;

    if (isLightMode) {
      body.classList.add('light-mode');
    } else {
      body.classList.remove('light-mode');
    }

    // Safely remove any existing mood classes
    const classes = Array.from(body.classList);
    classes.forEach(c => {
      if (c.startsWith('mood-')) {
        body.classList.remove(c);
      }
    });

    if (moodTheme) {
      body.classList.add(moodTheme);
    }
  }, [isLightMode, moodTheme]);

  const toggleTheme = () => setIsLightMode(!isLightMode);

  const updateMoodTheme = React.useCallback((mood) => {
    if (!mood) {
      setMoodTheme('');
      return;
    }
    const normalized = String(mood).toLowerCase().replace(/\s+/g, '-');
    setMoodTheme(`mood-${normalized}`);
  }, []);

  return (
    <ThemeContext.Provider value={{ isLightMode, toggleTheme, moodTheme, updateMoodTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
