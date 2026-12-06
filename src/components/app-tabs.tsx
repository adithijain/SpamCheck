import { Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';

import { useAppLanguage } from '@/context/app-language';
import { useAppTheme } from '@/context/app-theme';

export default function AppTabs() {
  const { colors } = useAppTheme();
  const { t, isRightToLeft } = useAppLanguage();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          height: 66,
          paddingTop: 7,
          paddingBottom: 8,
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          direction: isRightToLeft ? 'rtl' : 'ltr',
        },
        tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: t('Home'),
          tabBarIcon: ({ color, size }) => (
            <SymbolView
              name={{ ios: 'house.fill', android: 'home', web: 'home' }}
              tintColor={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="check"
        options={{
          title: t('Check'),
          tabBarIcon: ({ color, size }) => (
            <SymbolView
              name={{ ios: 'text.magnifyingglass', android: 'search', web: 'search' }}
              tintColor={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: t('Scams'),
          tabBarIcon: ({ color, size }) => (
            <SymbolView
              name={{ ios: 'shield.lefthalf.filled', android: 'security', web: 'security' }}
              tintColor={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="watch"
        options={{
          title: t('Watch'),
          tabBarIcon: ({ color, size }) => (
            <SymbolView
              name={{ ios: 'newspaper.fill', android: 'article', web: 'article' }}
              tintColor={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="help"
        options={{
          title: t('Help'),
          tabBarIcon: ({ color, size }) => (
            <SymbolView
              name={{ ios: 'phone.and.waveform.fill', android: 'support_agent', web: 'support_agent' }}
              tintColor={color}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen name="history" options={{ href: null }} />
      <Tabs.Screen
        name="settings"
        options={{
          title: t('Settings'),
          tabBarIcon: ({ color, size }) => (
            <SymbolView
              name={{ ios: 'slider.horizontal.3', android: 'settings', web: 'settings' }}
              tintColor={color}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}
