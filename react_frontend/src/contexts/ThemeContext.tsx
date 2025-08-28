import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Theme = 'light' | 'dark' | 'auto';
export type AccentColor = 'indigo' | 'emerald' | 'blue' | 'amber' | 'pink' | 'violet';
export type FontSize = 'small' | 'medium' | 'large';
export type SidebarMode = 'expanded' | 'collapsed';

interface ThemeSettings {
  theme: Theme;
  accentColor: AccentColor;
  compactMode: boolean;
  highContrast: boolean;
  reducedMotion: boolean;
  fontSize: FontSize;
  sidebarMode: SidebarMode;
}

interface ThemeContextType {
  settings: ThemeSettings;
  updateSettings: (newSettings: Partial<ThemeSettings>) => void;
  resetToDefaults: () => void;
  isDarkMode: boolean;
}

const defaultSettings: ThemeSettings = {
  theme: 'light',
  accentColor: 'indigo',
  compactMode: false,
  highContrast: false,
  reducedMotion: false,
  fontSize: 'medium',
  sidebarMode: 'expanded'
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<ThemeSettings>(() => {
    const saved = localStorage.getItem('bundlpay-theme-settings');
    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
  });

  const [isDarkMode, setIsDarkMode] = useState(false);

  // Determine if dark mode should be active
  useEffect(() => {
    const updateDarkMode = () => {
      if (settings.theme === 'dark') {
        setIsDarkMode(true);
      } else if (settings.theme === 'light') {
        setIsDarkMode(false);
      } else {
        // Auto mode - follow system preference
        setIsDarkMode(window.matchMedia('(prefers-color-scheme: dark)').matches);
      }
    };

    updateDarkMode();

    if (settings.theme === 'auto') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      mediaQuery.addEventListener('change', updateDarkMode);
      return () => mediaQuery.removeEventListener('change', updateDarkMode);
    }
  }, [settings.theme]);

  // Apply theme classes to document
  useEffect(() => {
    const root = document.documentElement;
    
    // Remove all theme classes
    root.classList.remove('dark', 'compact', 'high-contrast', 'reduced-motion', 'font-small', 'font-large', 'sidebar-collapsed');
    
    // Apply current theme classes
    if (isDarkMode) root.classList.add('dark');
    if (settings.compactMode) root.classList.add('compact');
    if (settings.highContrast) root.classList.add('high-contrast');
    if (settings.reducedMotion) root.classList.add('reduced-motion');
    if (settings.fontSize === 'small') root.classList.add('font-small');
    if (settings.fontSize === 'large') root.classList.add('font-large');
    if (settings.sidebarMode === 'collapsed') root.classList.add('sidebar-collapsed');
    
    // Set accent color CSS variables
    const accentColors = {
      indigo: { primary: '99 102 241', secondary: '147 51 234' },
      emerald: { primary: '16 185 129', secondary: '20 184 166' },
      blue: { primary: '59 130 246', secondary: '6 182 212' },
      amber: { primary: '245 158 11', secondary: '249 115 22' },
      pink: { primary: '236 72 153', secondary: '244 63 94' },
      violet: { primary: '139 92 246', secondary: '147 51 234' }
    };
    
    const colors = accentColors[settings.accentColor];
    root.style.setProperty('--accent-primary', colors.primary);
    root.style.setProperty('--accent-secondary', colors.secondary);
  }, [isDarkMode, settings]);

  // Save settings to localStorage
  useEffect(() => {
    localStorage.setItem('bundlpay-theme-settings', JSON.stringify(settings));
  }, [settings]);

  const updateSettings = (newSettings: Partial<ThemeSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const resetToDefaults = () => {
    setSettings(defaultSettings);
    localStorage.removeItem('bundlpay-theme-settings');
  };

  return (
    <ThemeContext.Provider value={{ settings, updateSettings, resetToDefaults, isDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}