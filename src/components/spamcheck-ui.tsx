import type { PropsWithChildren, ReactNode } from 'react';
import { useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppLanguage } from '@/context/app-language';
import { useAppTheme } from '@/context/app-theme';
import type { RiskLevel } from '@/utils/message-analysis';

export function Page({ children }: PropsWithChildren) {
  const { colors } = useAppTheme();
  const { isRightToLeft } = useAppLanguage();

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={{ flex: 1, backgroundColor: colors.background, direction: isRightToLeft ? 'rtl' : 'ltr' }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[styles.pageContent, { direction: isRightToLeft ? 'rtl' : 'ltr' }]}
        style={{ backgroundColor: colors.background, direction: isRightToLeft ? 'rtl' : 'ltr' }}>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function BrandMark({ size = 38 }: { size?: number }) {
  return (
    <View
      style={[
        styles.brandMark,
        { width: size, height: size, borderRadius: size * 0.28 },
      ]}>
      <Text style={{ color: '#FFFFFF', fontSize: size * 0.57, fontWeight: '800', lineHeight: size * 0.72 }}>
        S
      </Text>
    </View>
  );
}

export function BrandHeader({ showThemeToggle = false }: { showThemeToggle?: boolean }) {
  const { colors, mode, setMode } = useAppTheme();
  const { t } = useAppLanguage();
  const router = useRouter();

  return (
    <View style={styles.brandHeader}>
      <BrandMark />
      <View style={styles.brandNameBlock}>
        <Text style={[styles.brandName, { color: colors.text }]}>SpamCheck</Text>
        <View style={[styles.brandUnderline, { backgroundColor: colors.primary }]} />
      </View>
      <View style={{ flex: 1 }} />
      {showThemeToggle && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t(mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode')}
          onPress={() => setMode(mode === 'dark' ? 'light' : 'dark')}
          style={({ pressed }) => [
            styles.headerIconButton,
            { backgroundColor: colors.surface, borderColor: colors.border },
            pressed && { opacity: 0.7 },
          ]}>
          <SymbolView
            name={{
              ios: mode === 'dark' ? 'sun.max.fill' : 'moon.stars.fill',
              android: mode === 'dark' ? 'light_mode' : 'dark_mode',
              web: mode === 'dark' ? 'light_mode' : 'dark_mode',
            }}
            tintColor={colors.primary}
            size={18}
          />
        </Pressable>
      )}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('Open settings')}
        onPress={() => router.push('/settings')}
        style={({ pressed }) => [
          styles.headerIconButton,
          { backgroundColor: colors.surface, borderColor: colors.border },
          pressed && { opacity: 0.7 },
        ]}>
        <SymbolView
          name={{ ios: 'gearshape.fill', android: 'settings', web: 'settings' }}
          tintColor={colors.text}
          size={18}
        />
      </Pressable>
    </View>
  );
}

export function PageHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.heading}>
      <Text style={[styles.eyebrow, { color: colors.primary }]}>{eyebrow}</Text>
      <Text style={[styles.pageTitle, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: colors.muted }]}>{subtitle}</Text>
    </View>
  );
}

export function SectionHeading({ title, action }: { title: string; action?: ReactNode }) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.sectionHeading}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>
      {action}
    </View>
  );
}

export function Card({
  children,
  style,
}: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }, style]}>
      {children}
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  disabled = false,
  variant = 'primary',
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'light';
}) {
  const { colors } = useAppTheme();
  const isLight = variant === 'light';
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.primaryButton,
        {
          backgroundColor: isLight ? '#FFFFFF' : colors.primary,
          opacity: disabled ? 0.48 : pressed ? 0.86 : 1,
        },
      ]}>
      <Text style={[styles.primaryButtonText, isLight && { color: colors.primary }]}>{label}</Text>
    </Pressable>
  );
}

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  const { colors } = useAppTheme();
  const { t } = useAppLanguage();
  const color = risk === 'High risk' ? colors.danger : risk === 'Be cautious' ? colors.warning : colors.success;
  return (
    <View style={[styles.riskBadge, { backgroundColor: `${color}1A` }]}>
      <View style={[styles.riskDot, { backgroundColor: color }]} />
      <Text style={[styles.riskText, { color }]}>{t(risk)}</Text>
    </View>
  );
}

export function TextLink({ label, onPress }: { label: string; onPress: () => void }) {
  const { colors } = useAppTheme();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} hitSlop={8}>
      <Text style={[styles.textLink, { color: colors.primary }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pageContent: {
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 28,
    gap: 22,
  },
  brandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 3,
  },
  brandMark: {
    backgroundColor: '#4056D6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  brandNameBlock: {
    gap: 3,
    alignItems: 'flex-start',
  },
  brandUnderline: {
    width: 39,
    height: 3,
    borderRadius: 3,
  },
  headerIconButton: {
    width: 37,
    height: 37,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    gap: 7,
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  pageTitle: {
    fontSize: 29,
    lineHeight: 35,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  sectionHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  card: {
    borderWidth: 1,
    borderRadius: 20,
    padding: 17,
    gap: 12,
  },
  primaryButton: {
    minHeight: 50,
    paddingHorizontal: 18,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  riskBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 99,
  },
  riskDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  riskText: {
    fontSize: 12,
    fontWeight: '700',
  },
  textLink: {
    fontSize: 13,
    fontWeight: '700',
  },
});
