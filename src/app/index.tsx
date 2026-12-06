import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  BrandHeader,
  BrandMark,
  Card,
  Page,
  PrimaryButton,
  RiskBadge,
  SectionHeading,
  TextLink,
} from '@/components/spamcheck-ui';
import { ScamAlertSourceBanner } from '@/components/scam-alert-source-banner';
import { useAppLanguage } from '@/context/app-language';
import { useAppTheme } from '@/context/app-theme';
import { useScanHistory } from '@/context/scan-history';

export default function HomeScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const { locale, t } = useAppLanguage();
  const { scans } = useScanHistory();
  const recent = scans.slice(0, 2);
  const previewDate = new Date('2026-12-01T12:00:00Z').toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <Page>
      <BrandHeader showThemeToggle />

      <View style={styles.hero}>
        <Text style={[styles.eyebrow, { color: colors.primary }]}>{t('YOUR PERSONAL SAFETY CHECK')}</Text>
        <Text style={[styles.heroTitle, { color: colors.text }]}>{t('Got a suspicious message?')}</Text>
        <Text style={[styles.heroSubtitle, { color: colors.muted }]}>
          {t('Know in seconds if it’s a scam.')}
        </Text>
      </View>

      <View style={[styles.featureCard, { backgroundColor: colors.primary }]}>
        <View style={styles.featureHeader}>
          <View style={styles.featureIcon}>
            <Text style={styles.featureIconText}>✓</Text>
          </View>
          <Text style={styles.featureLabel}>{t('MESSAGE CHECK')}</Text>
        </View>
        <Text style={styles.featureTitle}>{t('A second opinion, before you tap.')}</Text>
        <Text style={styles.featureDescription}>
          {t('Paste a message or link. We score the risk, show reasons and tell you what to do next.')}
        </Text>
        <PrimaryButton
          label={t('Check a message  →')}
          onPress={() => router.push('/check')}
          variant="light"
        />
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/explore')}
          style={({ pressed }) => [styles.secondaryAction, pressed && { opacity: 0.75 }]}>
          <Text style={styles.secondaryActionText}>{t('See common scams')}</Text>
          <Text style={styles.secondaryArrow}>↗</Text>
        </Pressable>
      </View>

      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <Text style={[styles.statNumber, { color: colors.text }]}>{scans.length}</Text>
          <Text style={[styles.statLabel, { color: colors.muted }]}>{t('Messages checked')}</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={[styles.statNumber, { color: colors.text }]}>5</Text>
          <Text style={[styles.statLabel, { color: colors.muted }]}>{t('Scam guides')}</Text>
        </Card>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/help')}
        style={({ pressed }) => [pressed && { opacity: 0.8 }]}>
        <Card style={[styles.helpCard, { backgroundColor: colors.surfaceAlt, borderColor: 'transparent' }]}>
          <View style={[styles.helpIcon, { backgroundColor: colors.primarySoft }]}>
            <Text style={[styles.helpIconText, { color: colors.primary }]}>!</Text>
          </View>
          <View style={styles.helpCopy}>
            <Text style={[styles.helpTitle, { color: colors.text }]}>{t('Need to report a cybercrime?')}</Text>
            <Text style={[styles.helpDescription, { color: colors.muted }]}>
              {t('Find helpline 1930 and official reporting links.')}
            </Text>
          </View>
          <Text style={[styles.helpArrow, { color: colors.primary }]}>›</Text>
        </Card>
      </Pressable>

      <View style={styles.section}>
        <SectionHeading
          title={t('Recent checks')}
          action={<TextLink label={t('View all')} onPress={() => router.push('/history')} />}
        />
        {recent.length > 0 ? (
          recent.map((scan) => (
            <Card key={scan.id} style={styles.recentCard}>
              <View style={styles.recentTop}>
                <View style={[styles.smallIcon, { backgroundColor: colors.primarySoft }]}>
                  <Text style={{ color: colors.primary, fontWeight: '800' }}>S</Text>
                </View>
                <View style={styles.recentText}>
                  <Text numberOfLines={1} style={[styles.recentTitle, { color: colors.text }]}>
                    {scan.message}
                  </Text>
                  <Text style={[styles.recentDate, { color: colors.muted }]}>
                    {new Date(scan.createdAt).toLocaleDateString(locale)}
                  </Text>
                </View>
                <RiskBadge risk={scan.risk} />
              </View>
            </Card>
          ))
        ) : (
          <Card style={styles.emptyRecent}>
            <View style={[styles.emptyIcon, { backgroundColor: colors.primarySoft }]}>
              <BrandMark size={30} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>{t('Your checks will show up here')}</Text>
              <Text style={[styles.emptyCaption, { color: colors.muted }]}>
                {t('Start with a message that doesn’t feel right.')}
              </Text>
            </View>
          </Card>
        )}
      </View>

      <Card style={[styles.tipCard, { backgroundColor: colors.surfaceAlt }]}>
        <Text style={[styles.tipEyebrow, { color: colors.primary }]}>{t('A QUICK SAFETY CHECK')}</Text>
        <Text style={[styles.tipTitle, { color: colors.text }]}>{t('Pause. Verify. Protect.')}</Text>
        <Text style={[styles.tipBody, { color: colors.muted }]}>
          {t('Don’t reply or click under pressure. Contact the organisation using its official app or number, and never share your password, one-time code, or wallet recovery phrase.')}
        </Text>
      </Card>

      <View style={styles.section}>
        <SectionHeading
          title={t('Scam Watch')}
          action={<TextLink label={t('All alerts')} onPress={() => router.push('/watch')} />}
        />
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/watch')}
          style={({ pressed }) => [pressed && { opacity: 0.88 }]}>
          <Card style={styles.watchPreview}>
            <ScamAlertSourceBanner alertDate={previewDate} compact />
            <View style={styles.watchPreviewCopy}>
              <Text style={[styles.watchSource, { color: colors.primary }]}>
                {t('FBI IC3 ·')} {previewDate}
              </Text>
              <Text style={[styles.watchTitle, { color: colors.text }]}>
                {t('New investor pitch asks founders to prove crypto funds')}
              </Text>
              <Text style={[styles.watchSummary, { color: colors.muted }]}>
                {t('Learn the red flags and what to do next.')}
              </Text>
            </View>
          </Card>
        </Pressable>
      </View>

      <View style={styles.section}>
        <SectionHeading title={t('What kind of scam is it?')} />
        <View style={styles.scamTypes}>
          {[
            { title: 'Fake delivery', detail: 'Unexpected fees or parcel links', icon: '📦' },
            { title: 'Bank impostor', detail: 'Urgent account or payment alerts', icon: '🏦' },
            { title: 'Fake prizes', detail: 'Pay first to claim a reward', icon: '🎁' },
            { title: 'Recovery fraud', detail: 'Promises to get lost money back', icon: '↻' },
          ].map((item) => (
            <Card key={item.title} style={styles.scamTypeCard}>
              <Text style={styles.scamTypeIcon}>{item.icon}</Text>
              <Text style={[styles.scamTypeTitle, { color: colors.text }]}>{t(item.title)}</Text>
              <Text style={[styles.scamTypeDetail, { color: colors.muted }]}>{t(item.detail)}</Text>
            </Card>
          ))}
        </View>
        <TextLink label={t('Explore scam guides  →')} onPress={() => router.push('/explore')} />
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  hero: { gap: 7, paddingTop: 5 },
  eyebrow: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  heroTitle: { fontSize: 32, lineHeight: 37, fontWeight: '800', letterSpacing: -1 },
  heroSubtitle: { fontSize: 16, lineHeight: 23 },
  featureCard: {
    borderRadius: 23,
    padding: 20,
    gap: 13,
    elevation: 5,
    shadowColor: '#253BA7',
    shadowOpacity: 0.16,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 7 },
  },
  featureHeader: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  featureIcon: {
    width: 28,
    height: 28,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureIconText: { color: '#FFFFFF', fontSize: 17, fontWeight: '800' },
  featureLabel: { color: 'rgba(255,255,255,0.82)', fontSize: 10, fontWeight: '800', letterSpacing: 1.1 },
  featureTitle: { color: '#FFFFFF', fontSize: 21, lineHeight: 27, fontWeight: '800', letterSpacing: -0.3 },
  featureDescription: { color: 'rgba(255,255,255,0.85)', fontSize: 14, lineHeight: 21, marginBottom: 2 },
  secondaryAction: { minHeight: 38, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7 },
  secondaryActionText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  secondaryArrow: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  statsRow: { flexDirection: 'row', gap: 12 },
  statCard: { flex: 1, padding: 15, gap: 4, borderRadius: 17 },
  statNumber: { fontSize: 23, fontWeight: '800' },
  statLabel: { fontSize: 12, fontWeight: '500' },
  helpCard: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 11, borderRadius: 17 },
  helpIcon: { width: 38, height: 38, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  helpIconText: { fontSize: 20, fontWeight: '900' },
  helpCopy: { flex: 1, gap: 3 },
  helpTitle: { fontSize: 13, fontWeight: '800' },
  helpDescription: { fontSize: 11, lineHeight: 16 },
  helpArrow: { fontSize: 24, fontWeight: '400' },
  section: { gap: 12 },
  recentCard: { padding: 13, borderRadius: 16 },
  recentTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  smallIcon: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  recentText: { flex: 1, gap: 3 },
  recentTitle: { fontSize: 13, fontWeight: '700' },
  recentDate: { fontSize: 11 },
  emptyRecent: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  emptyIcon: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontSize: 13, fontWeight: '700' },
  emptyCaption: { fontSize: 12, lineHeight: 17, marginTop: 3 },
  tipCard: { padding: 17, gap: 5, borderColor: 'transparent' },
  tipEyebrow: { fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  tipTitle: { fontSize: 17, fontWeight: '800' },
  tipBody: { fontSize: 13, lineHeight: 19 },
  watchPreview: { padding: 0, overflow: 'hidden', gap: 0 },
  watchPreviewCopy: { padding: 15, gap: 6 },
  watchSource: { fontSize: 9, fontWeight: '900', letterSpacing: 0.8 },
  watchTitle: { fontSize: 15, lineHeight: 21, fontWeight: '800' },
  watchSummary: { fontSize: 12, lineHeight: 17 },
  scamTypes: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  scamTypeCard: { width: '48%', minHeight: 127, padding: 12, gap: 5, borderRadius: 16 },
  scamTypeIcon: { fontSize: 22, marginBottom: 2 },
  scamTypeTitle: { fontSize: 12, fontWeight: '800' },
  scamTypeDetail: { fontSize: 10, lineHeight: 14 },
});
