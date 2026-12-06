import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import {
  BrandHeader,
  Card,
  Page,
  PageHeading,
  PrimaryButton,
  RiskBadge,
} from '@/components/spamcheck-ui';
import { useAppLanguage } from '@/context/app-language';
import { useAppTheme } from '@/context/app-theme';
import { useScanHistory } from '@/context/scan-history';

export default function HistoryScreen() {
  const { colors } = useAppTheme();
  const { locale, t } = useAppLanguage();
  const { scans } = useScanHistory();
  const router = useRouter();

  return (
    <Page>
      <BrandHeader />
      <PageHeading
        eyebrow={t('YOUR ACTIVITY')}
        title={t('Recent checks.')}
        subtitle={t('Messages checked during this app session appear here.')}
      />

      {scans.length > 0 ? (
        scans.map((scan) => (
          <Card key={scan.id} style={styles.scanCard}>
            <View style={styles.scanTop}>
              <RiskBadge risk={scan.risk} />
              <Text style={[styles.date, { color: colors.muted }]}>
                {new Date(scan.createdAt).toLocaleString(locale)}
              </Text>
            </View>
            <Text style={[styles.message, { color: colors.text }]} numberOfLines={3}>
              {scan.message}
            </Text>
            <Text style={[styles.score, { color: colors.muted }]}>{scan.score}% {t('demo risk score')}</Text>
            <View style={[styles.separator, { backgroundColor: colors.border }]} />
            <Text style={[styles.advice, { color: colors.muted }]}>{t(scan.advice)}</Text>
          </Card>
        ))
      ) : (
        <Card style={styles.emptyCard}>
          <View style={[styles.emptyIcon, { backgroundColor: colors.primarySoft }]}>
            <Text style={{ color: colors.primary, fontSize: 22 }}>↻</Text>
          </View>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>{t('No checks yet')}</Text>
          <Text style={[styles.emptyText, { color: colors.muted }]}>
            {t('Your message checks will appear here. They stay in memory for this session only.')}
          </Text>
          <PrimaryButton label={t('Check a message')} onPress={() => router.push('/check')} />
        </Card>
      )}
    </Page>
  );
}

const styles = StyleSheet.create({
  scanCard: { gap: 11, padding: 15 },
  scanTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  date: { fontSize: 10 },
  message: { fontSize: 14, lineHeight: 20, fontWeight: '700' },
  score: { fontSize: 11 },
  separator: { height: 1 },
  advice: { fontSize: 12, lineHeight: 18 },
  emptyCard: { alignItems: 'center', padding: 23, gap: 12, marginTop: 8 },
  emptyIcon: { width: 52, height: 52, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontSize: 17, fontWeight: '800' },
  emptyText: { fontSize: 13, lineHeight: 20, textAlign: 'center', marginBottom: 4 },
});
