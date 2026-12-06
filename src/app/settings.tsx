import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import { BrandHeader, Card, Page, PageHeading } from '@/components/spamcheck-ui';
import { supportedLanguages, useAppLanguage } from '@/context/app-language';
import { useAppTheme } from '@/context/app-theme';

export default function SettingsScreen() {
  const { mode, setMode, colors } = useAppTheme();
  const { language, setLanguage, t } = useAppLanguage();
  const router = useRouter();

  return (
    <Page>
      <BrandHeader />
      <PageHeading
        eyebrow={t('PREFERENCES')}
        title={t('Make it yours.')}
        subtitle={t('Choose how SpamCheck looks and find help using the app.')}
      />

      <Card style={styles.languageCard}>
        <View style={styles.languageHeading}>
          <Text style={[styles.settingTitle, { color: colors.text }]}>{t('App language')}</Text>
          <Text style={[styles.settingDescription, { color: colors.muted }]}>
            {t('Choose your preferred language. It is not assigned by region.')}
          </Text>
        </View>
        <View style={styles.languageGrid}>
          {supportedLanguages.map((option) => {
            const selected = language === option.code;
            return (
              <Pressable
                key={option.code}
                accessibilityRole="radio"
                accessibilityLabel={option.name}
                accessibilityState={{ checked: selected }}
                onPress={() => setLanguage(option.code)}
                style={({ pressed }) => [
                  styles.languageOption,
                  {
                    backgroundColor: selected ? colors.primarySoft : colors.surface,
                    borderColor: selected ? colors.primary : colors.border,
                  },
                  pressed && { opacity: 0.75 },
                ]}>
                <Text style={[styles.languageName, { color: selected ? colors.primary : colors.text }]}>
                  {option.name}
                </Text>
                {selected && <Text style={[styles.selectedMark, { color: colors.primary }]}>✓</Text>}
              </Pressable>
            );
          })}
        </View>
      </Card>

      <Card style={styles.settingsCard}>
        <View style={styles.settingRow}>
          <View style={[styles.settingIcon, { backgroundColor: colors.primarySoft }]}>
            <Text style={[styles.iconText, { color: colors.primary }]}>{mode === 'dark' ? '☾' : '☼'}</Text>
          </View>
          <View style={styles.settingCopy}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>{t('Dark mode')}</Text>
            <Text style={[styles.settingDescription, { color: colors.muted }]}>
              {t(mode === 'dark' ? 'Easy on the eyes in low light' : 'Use a darker appearance')}
            </Text>
          </View>
          <Switch
            accessibilityLabel={t('Toggle dark mode')}
            value={mode === 'dark'}
            onValueChange={(enabled) => setMode(enabled ? 'dark' : 'light')}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor="#FFFFFF"
          />
        </View>
      </Card>

      <Text style={[styles.groupTitle, { color: colors.muted }]}>{t('HELP & INFORMATION')}</Text>
      <Card style={styles.linksCard}>
        <SettingLink
          title={t('Helplines & official reporting')}
          description={t('Find cybercrime reporting options and trusted contacts')}
          onPress={() => router.push('/help')}
        />
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <SettingLink
          title={t('Check a message')}
          description={t('Review a suspicious text or link')}
          onPress={() => router.push('/check')}
        />
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <SettingLink
          title={t('Common scam guide')}
          description={t('Learn warning signs and safer next steps')}
          onPress={() => router.push('/explore')}
        />
      </Card>

      <Card style={[styles.infoCard, { backgroundColor: colors.surfaceAlt, borderColor: 'transparent' }]}>
        <Text style={[styles.infoTitle, { color: colors.text }]}>{t('Private by design')}</Text>
        <Text style={[styles.infoText, { color: colors.muted }]}>
          {t('This frontend demo runs checks on your device. It doesn’t send messages to a server, and your session history clears when you close the app.')}
        </Text>
      </Card>

      <Text style={[styles.version, { color: colors.muted }]}>{t('SPAMCHECK · DEMO VERSION')}</Text>
    </Page>
  );
}

function SettingLink({
  title,
  description,
  onPress,
}: {
  title: string;
  description: string;
  onPress: () => void;
}) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.settingLink, pressed && { opacity: 0.7 }]}>
      <View style={styles.settingCopy}>
        <Text style={[styles.settingTitle, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.settingDescription, { color: colors.muted }]}>{description}</Text>
      </View>
      <Text style={[styles.chevron, { color: colors.muted }]}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  languageCard: { padding: 15, gap: 13 },
  languageHeading: { gap: 4 },
  languageGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  languageOption: {
    width: '30%',
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 5,
    borderWidth: 1,
    borderRadius: 13,
  },
  languageName: { fontSize: 13, fontWeight: '700' },
  selectedMark: { fontSize: 12, fontWeight: '900' },
  settingsCard: { padding: 15 },
  settingRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  settingIcon: { width: 40, height: 40, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  iconText: { fontSize: 20, fontWeight: '700' },
  settingCopy: { flex: 1, gap: 3 },
  settingTitle: { fontSize: 14, fontWeight: '700' },
  settingDescription: { fontSize: 11, lineHeight: 16 },
  groupTitle: { fontSize: 10, fontWeight: '800', letterSpacing: 1.1, marginBottom: -12 },
  linksCard: { paddingVertical: 3, paddingHorizontal: 15 },
  settingLink: { minHeight: 60, flexDirection: 'row', alignItems: 'center', gap: 12 },
  chevron: { fontSize: 25, fontWeight: '300' },
  divider: { height: 1 },
  infoCard: { padding: 16, gap: 6 },
  infoTitle: { fontSize: 14, fontWeight: '800' },
  infoText: { fontSize: 12, lineHeight: 18 },
  version: { textAlign: 'center', fontSize: 10, fontWeight: '700', letterSpacing: 1.2 },
});
