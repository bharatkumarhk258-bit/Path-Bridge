/**
 * useTheme.js
 *
 * Detects system preference, reads localStorage, and applies
 * [data-theme="dark"|"light"] to <html> without flash.
 *
 * Usage:
 *   const { theme, toggleTheme, isDark } = useTheme();
 */
import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'pathbridge_theme';
const DARK  = 'dark';
const LIGHT = 'light';

function getInitialTheme() {
  // 1. User's saved preference wins
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === DARK || saved === LIGHT) return saved;
  } catch { /* localStorage blocked */ }

  // 2. Fall back to OS preference
  if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return DARK;

  // 3. Default to dark (brand identity)
  return DARK;
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.colorScheme = theme;
  try { localStorage.setItem(STORAGE_KEY, theme); } catch { /* ignore */ }
}

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    // Run immediately so there is no FOIC (flash of incorrect color)
    const t = getInitialTheme();
    if (typeof document !== 'undefined') applyTheme(t);
    return t;
  });

  // Keep in sync if OS preference changes while app is open
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      // Only follow OS change if user has NOT set a manual preference
      if (!localStorage.getItem(STORAGE_KEY)) {
        const next = e.matches ? DARK : LIGHT;
        applyTheme(next);
        setTheme(next);
      }
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const next = prev === DARK ? LIGHT : DARK;
      applyTheme(next);
      return next;
    });
  }, []);

  return { theme, toggleTheme, isDark: theme === DARK };
}

