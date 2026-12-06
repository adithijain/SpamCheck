import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react';

export type ThemeMode = 'light' | 'dark';

export type AppColors = {
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  primary: string;
  primarySoft: string;
  success: string;
  warning: string;
  danger: string;
};

const palettes: Record<ThemeMode, AppColors> = {
  light: {
    background: '#F6F7FB',
    surface: '#FFFFFF',
    surfaceAlt: '#EEF1FA',
    text: '#171A2B',
    muted: '#747B91',
    border: '#E7EAF2',
    primary: '#4056D6',
    primarySoft: '#E9EDFF',
    success: '#167653',
    warning: '#AE610C',
    danger: '#C54151',
  },
  dark: {
    background: '#111422',
    surface: '#1A1F30',
    surfaceAlt: '#242A3F',
    text: '#F4F5FA',
    muted: '#A1A8BC',
    border: '#2D3449',
    primary: '#8391FF',
    primarySoft: '#282F53',
    success: '#62C59B',
    warning: '#F4B263',
    danger: '#F1848E',
  },
};

type AppThemeValue = {
  mode: ThemeMode;
  colors: AppColors;
  setMode: (mode: ThemeMode) => void;
};

const AppThemeContext = createContext<AppThemeValue | null>(null);

export function AppThemeProvider({ children }: PropsWithChildren) {
  const [mode, setMode] = useState<ThemeMode>('light');
  const value = useMemo(() => ({ mode, colors: palettes[mode], setMode }), [mode]);

  return <AppThemeContext.Provider value={value}>{children}</AppThemeContext.Provider>;
}

export function useAppTheme() {
  const context = useContext(AppThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within AppThemeProvider');
  }
  return context;
}
