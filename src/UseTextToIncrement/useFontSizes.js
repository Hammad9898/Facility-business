// src/hooks/useFontSizes.js

import { useEffect } from 'react';
import { useTheme } from '../context/theme';
// Custom hook to update font sizes
const useFontSizes = () => {
  const { increment } = useTheme(); // Get increment value from your theme context

  useEffect(() => {
    // Define base font sizes and update according to increment value
    const fontSizes = {
      '--welcome-heading': `${47 + increment}px`,
      '--heading1-font': `${34 + increment}px`,
      '--heading2-font': `${30 + increment}px`,
      '--heading3-font': `${26 + increment}px`,
      '--heading4-font': `${22 + increment}px`,
      '--heading5-font': `${20 + increment}px`,
      '--heading6-font': `${18 + increment}px`,
      '--p-font': `${16 + increment}px`,
      '--span-font': `${14 + increment}px`,
      '--small-font': `${12 + increment}px`,
    };

    // Apply updated font sizes to the document root (or specific elements)
    Object.keys(fontSizes).forEach((key) => {
      document.documentElement.style.setProperty(key, fontSizes[key]);

    });
  }, [increment]); // Re-run when increment changes
};

export default useFontSizes;
