
import React, { createContext, useEffect, useContext, useState } from 'react';
export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {

  const [textDisable, setTextDisable] = useState(true);
  const [textDisable1, setTextDisable1] = useState(false);
  const [textDisable2, setTextDisable2] = useState(true);

  const [themeMode, setThemeMode] = useState(() => {
    const storedThemeMode = localStorage.getItem('themeMode');
    return storedThemeMode ? storedThemeMode : 'light';
  });

  const [colorBlind, setColorBlind] = useState(() => {
    const storedColorBlind = localStorage.getItem('colorBlind');
    return storedColorBlind ? storedColorBlind : 'normal';
  });

  useEffect(() => {
    localStorage.setItem('themeMode', themeMode);
  }, [themeMode]);

  useEffect(() => {
    localStorage.setItem('colorBlind', colorBlind);
  }, [colorBlind]);


  const [increment, setIncrement] = useState(0)
  const [isTextToSpeechEnabled, setIsTextToSpeechEnabled] = useState(false);

  const toggleState = () => {
    setCaaState((prevMode) => (prevMode === 'false' ? 'true' : 'false'));
  };

  const toggleTheme = () => {
    setThemeMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
    // const root = document.documentElement; 
    // if (root.classList.contains('dark')) {
    //   root.classList.remove('dark');
    //   root.classList.add('light');
    // } else {
    //   root.classList.remove('light');
    //   root.classList.add('dark');
    // }
  };
  const changeBlind = () => {
    setColorBlind((prevMode) => (prevMode === 'normal' ? 'blind' : 'normal'));
  };

  const TextIncrement = () => {
    setIncrement((prevIncrement) => prevIncrement + 1);
  };

  const TextDecrement = () => {
    setIncrement((prevIncrement) => (prevIncrement > 0 ? prevIncrement - 1 : 0));
  };

  const ResetText = () => {
    setIncrement(0);
  };

  const toggleTextToSpeech = () => {
    setIsTextToSpeechEnabled((prevValue) => !prevValue);
  };

  const setLightTheme = () => {
    if (themeMode !== 'light'){
        setThemeMode("light");
    }
  };


  const darkTheme = {
    backgroundColor: '#000',
    textColor: '#fff',
    BannerbackColor: "#121212",
    footerbackColor: "#121212"
  };

  const lightTheme = {
    backgroundColor: '#fff',
    textColor: '#000',
    BannerbackColor: "#C2E0EE",
    footerbackColor: "#000"
  };
  const normalTheme = {
    filter: "grayscale(0)"
  };

  const blindTheme = {
    filter: "grayscale(1)"
  };

  const contextValue = {
    setLightTheme,
    themeMode,
    darkTheme,
    lightTheme,
    toggleTheme,
    changeBlind,
    normalTheme,
    blindTheme,
    colorBlind,
    TextIncrement,
    increment,
    TextDecrement,
    ResetText,
    toggleTextToSpeech,
    isTextToSpeechEnabled,
    toggleState,
    textDisable,
    setTextDisable,
    textDisable1,
    setTextDisable1,
    textDisable2,
    setTextDisable2
  };

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);



