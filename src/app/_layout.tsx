import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import AppTabs from '@/components/app-tabs';
import { AppLanguageProvider } from '@/context/app-language';
import { AppThemeProvider, useAppTheme } from '@/context/app-theme';
import { ScanHistoryProvider } from '@/context/scan-history';

function AppNavigation() {
  const { mode } = useAppTheme();

  return (
    <ThemeProvider value={mode === 'dark' ? DarkTheme : DefaultTheme}>
      <ScanHistoryProvider>
        <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
        <AppTabs />
      </ScanHistoryProvider>
    </ThemeProvider>
  );
}

export default function TabLayout() {
  return (
    <AppThemeProvider>
      <AppLanguageProvider>
        <AppNavigation />
      </AppLanguageProvider>
    </AppThemeProvider>
  );
}
