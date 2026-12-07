import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Href } from 'expo-router';

import { ExternalLink } from '@/components/external-link';
import { ScamAlertSourceBanner } from '@/components/scam-alert-source-banner';
import { BrandHeader, Card, Page, PageHeading } from '@/components/spamcheck-ui';
import { useAppLanguage } from '@/context/app-language';
import { useAppTheme } from '@/context/app-theme';
import { scamAlerts } from '@/data/scam-alerts';
import { getApiBaseUrl } from '@/utils/api';

const IC3_FEED_URL = 'https://www.ic3.gov/PSA/rss';
const FEED_REFRESH_INTERVAL = 15 * 60 * 1000;

type OfficialAlert = {
  id: string;
  title: string;
  publishedAt: string;
  url?: Href & string;
};

const SAMPLE_ALERTS: OfficialAlert[] = [
  { id: 'sample-1', title: 'Example: a delivery notice asks for an unexpected fee', publishedAt: 'Sample' },
  { id: 'sample-2', title: 'Example: an account message demands an urgent password reset', publishedAt: 'Sample' },
  { id: 'sample-3', title: 'Example: a prize message asks for payment before claiming', publishedAt: 'Sample' },
];

export default function ScamWatchScreen() {
  const { colors } = useAppTheme();
  const { locale, t } = useAppLanguage();
  const [alerts, setAlerts] = useState<OfficialAlert[]>([]);
  const [feedStatus, setFeedStatus] = useState<'loading' | 'live' | 'error'>('loading');
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    let active = true;

    const refreshFeed = async () => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 4000);
      try {
        const response = await fetch(`${getApiBaseUrl()}/alerts`, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Alerts returned HTTP ${response.status}`);
        }

        const items = (await response.json()) as { title: string; date: string; link: string }[];
        const liveAlerts = items
          .flatMap((item) => {
            if (!item.title || !item.date || !isIC3AlertUrl(item.link)) {
              return [];
            }
            return [{ id: item.link, title: item.title, publishedAt: item.date, url: item.link }];
          });
        if (liveAlerts.length === 0) {
          throw new Error('The alerts response contained no usable items.');
        }

        if (active) {
          setAlerts(liveAlerts);
          setFeedStatus('live');
          setLastUpdated(new Date());
        }
      } catch (error) {
        console.warn('Unable to load the live IC3 alert feed.', error);
        if (active) {
          setAlerts(SAMPLE_ALERTS);
          setFeedStatus('error');
        }
      } finally {
        clearTimeout(timer);
      }
    };

    void refreshFeed();
    const intervalId = setInterval(() => {
      void refreshFeed();
    }, FEED_REFRESH_INTERVAL);

    return () => {
      active = false;
      clearInterval(intervalId);
    };
  }, []);

  return (
    <Page>
      <BrandHeader />
      <PageHeading
        eyebrow={t('SCAM WATCH')}
        title={t('The latest official alerts.')}
        subtitle={t('Live public-service announcements from the FBI Internet Crime Complaint Center.')}
      />

      <Card style={[styles.feedNotice, { backgroundColor: colors.primarySoft, borderColor: 'transparent' }]}>
        <ScamAlertSourceBanner />
        <View style={styles.noticeHeader}>
          <View style={[styles.noticeDot, { backgroundColor: colors.primary }]} />
          <Text style={[styles.noticeTitle, { color: colors.text }]}>{t('Official IC3 alert feed')}</Text>
        </View>
        <Text style={[styles.noticeBody, { color: colors.muted }]}>
          {t('Headlines load from IC3’s RSS feed and refresh every 15 minutes. The shared banner is from the official IC3 site; individual alerts do not include story photos.')}
        </Text>
        {feedStatus === 'loading' && (
          <Text style={[styles.feedStatus, { color: colors.muted }]}>{t('Loading current alerts…')}</Text>
        )}
        {feedStatus === 'live' && lastUpdated && (
          <Text style={[styles.feedStatus, { color: colors.muted }]}>
            {t('Updated')} {lastUpdated.toLocaleTimeString(locale)}
          </Text>
        )}
        {feedStatus === 'error' && (
          <Text accessibilityRole="alert" style={[styles.feedError, { color: colors.danger }]}>
            Live alerts unavailable right now. Showing saved alerts.
          </Text>
        )}
        <ExternalLink href={IC3_FEED_URL} asChild>
          <Pressable accessibilityRole="link">
            <Text style={[styles.sourceLink, { color: colors.primary }]}>{t('Open the official IC3 feed  ↗')}</Text>
          </Pressable>
        </ExternalLink>
      </Card>

      {alerts.map((alert) => {
        const summary = scamAlerts.find((item) => item.sourceUrl === alert.url);
        return (
          <Card key={alert.id} style={styles.alertCard}>
            <View style={styles.alertMeta}>
              <Text style={[styles.category, { color: colors.primary }]}>
                {alert.url ? t('FBI / IC3 PUBLIC ALERT') : 'SAMPLE ALERT'}
              </Text>
              <Text style={[styles.date, { color: colors.muted }]}>
                {alert.url ? formatDate(alert.publishedAt, locale, t) : alert.publishedAt}
              </Text>
            </View>
            <Text style={[styles.alertTitle, { color: colors.text }]}>{alert.title}</Text>
            {summary && (
              <>
                <Text style={[styles.summary, { color: colors.muted }]}>{t(summary.summary)}</Text>
                <View style={[styles.cautionBox, { backgroundColor: colors.surfaceAlt }]}>
                  <Text style={[styles.cautionTitle, { color: colors.text }]}>{t('Be cautious')}</Text>
                  <Text style={[styles.cautionText, { color: colors.muted }]}>{t(summary.caution)}</Text>
                </View>
              </>
            )}
            {alert.url && (
              <ExternalLink href={alert.url} asChild>
                <Pressable accessibilityRole="link" style={styles.readLink}>
                  <Text style={[styles.readLinkText, { color: colors.primary }]}>{t('Read the original alert  ↗')}</Text>
                </Pressable>
              </ExternalLink>
            )}
          </Card>
        );
      })}

      <View style={styles.resourceSection}>
        <Text style={[styles.resourceHeading, { color: colors.text }]}>{t('More trusted resources')}</Text>
        <ResourceLink
          title={t('CISA: Recognize and report phishing')}
          description={t('Check common warning signs and safer next steps.')}
          url="https://www.cisa.gov/secure-our-world/recognize-and-report-phishing"
        />
        <ResourceLink
          title={t('India: National Cyber Crime Reporting Portal')}
          description={t('Use the official portal to find reporting options in India.')}
          url="https://cybercrime.gov.in/"
        />
      </View>

      {alerts.length === 0 && feedStatus === 'error' && (
        <Text style={[styles.disclaimer, { color: colors.muted }]}>
          {t('The live feed is unavailable right now. Use the official IC3 link above to view current alerts.')}
        </Text>
      )}
      <Text style={[styles.disclaimer, { color: colors.muted }]}>
        {t('This demo is not affiliated with or endorsed by the FBI. Verify alerts at their source and contact your local authorities or bank if you may have lost money.')}
      </Text>
    </Page>
  );
}

function isIC3AlertUrl(value: string): value is Href & string {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'www.ic3.gov' && url.pathname.startsWith('/PSA/');
  } catch {
    return false;
  }
}

function formatDate(value: string, locale: string, t: (key: string) => string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? t('Date unavailable')
    : date.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' });
}

function ResourceLink({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: Href & string;
}) {
  const { colors } = useAppTheme();
  const { t } = useAppLanguage();
  return (
    <Card style={styles.resourceCard}>
      <Text style={[styles.resourceTitle, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.resourceDescription, { color: colors.muted }]}>{description}</Text>
      <ExternalLink href={url} asChild>
        <Pressable accessibilityRole="link">
          <Text style={[styles.sourceLink, { color: colors.primary }]}>{t('Open official resource  ↗')}</Text>
        </Pressable>
      </ExternalLink>
    </Card>
  );
}

const styles = StyleSheet.create({
  feedNotice: { padding: 15, gap: 10, borderRadius: 17 },
  noticeHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  noticeDot: { width: 8, height: 8, borderRadius: 5 },
  noticeTitle: { fontSize: 13, fontWeight: '800' },
  noticeBody: { fontSize: 12, lineHeight: 18 },
  feedStatus: { fontSize: 11, lineHeight: 16 },
  feedError: { fontSize: 12, lineHeight: 18, fontWeight: '700' },
  sourceLink: { fontSize: 12, lineHeight: 18, fontWeight: '800' },
  alertCard: { padding: 16, gap: 11, borderRadius: 20 },
  alertMeta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  category: { fontSize: 9, fontWeight: '900', letterSpacing: 0.9 },
  date: { fontSize: 10 },
  alertTitle: { fontSize: 17, lineHeight: 22, fontWeight: '800' },
  summary: { fontSize: 13, lineHeight: 20 },
  cautionBox: { borderRadius: 13, padding: 12, gap: 5 },
  cautionTitle: { fontSize: 12, fontWeight: '900' },
  cautionText: { fontSize: 12, lineHeight: 18 },
  readLink: { alignSelf: 'flex-start' },
  readLinkText: { fontSize: 12, lineHeight: 18, fontWeight: '800' },
  resourceSection: { gap: 10 },
  resourceHeading: { fontSize: 16, fontWeight: '800', marginBottom: 2 },
  resourceCard: { gap: 6, padding: 14, borderRadius: 16 },
  resourceTitle: { fontSize: 13, fontWeight: '800' },
  resourceDescription: { fontSize: 11, lineHeight: 16 },
  disclaimer: { fontSize: 11, lineHeight: 17 },
});
