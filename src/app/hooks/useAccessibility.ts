import { useState, useEffect } from 'react';

export function useAccessibility() {
  const [highContrast, setHighContrastState] = useState(() => {
    const saved = localStorage.getItem('highContrast');
    return saved === 'true';
  });

  const [fontSize, setFontSizeState] = useState(() => {
    const saved = localStorage.getItem('fontSize');
    return saved ? Number(saved) : 16;
  });

  const [reducedMotion, setReducedMotionState] = useState(() => {
    const saved = localStorage.getItem('reducedMotion');
    return saved === 'true';
  });

  useEffect(() => {
    const root = document.documentElement;

    if (highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }

    localStorage.setItem('highContrast', String(highContrast));
  }, [highContrast]);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
    localStorage.setItem('fontSize', String(fontSize));
  }, [fontSize]);

  useEffect(() => {
    const root = document.documentElement;

    if (reducedMotion) {
      root.classList.add('reduce-motion');
    } else {
      root.classList.remove('reduce-motion');
    }

    localStorage.setItem('reducedMotion', String(reducedMotion));
  }, [reducedMotion]);

  return {
    highContrast,
    setHighContrast: setHighContrastState,
    fontSize,
    setFontSize: setFontSizeState,
    reducedMotion,
    setReducedMotion: setReducedMotionState,
  };
}
