import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { BrandHeader, Card, Page, PageHeading } from '@/components/spamcheck-ui';
import { useAppLanguage } from '@/context/app-language';
import { useAppTheme } from '@/context/app-theme';

const scamGuides = [
  {
    title: 'Phishing links',
    category: 'LINKS & ACCOUNTS',
    summary: 'A message asks you to sign in, reset a password or confirm account details.',
    redFlags: ['A shortened or misspelled web address', 'A login request you didn’t expect'],
    nextStep: 'Open the organisation’s official app or type its website address yourself.',
  },
  {
    title: 'Fake delivery alerts',
    category: 'DELIVERY',
    summary: 'A parcel notice says a small fee or address update is needed to release a delivery.',
    redFlags: ['An unexpected fee', 'A link to “reschedule” or “track” a parcel'],
    nextStep: 'Check tracking in the delivery company’s official app using your order number.',
  },
  {
    title: 'Bank impersonation',
    category: 'MONEY & BANKING',
    summary: 'Someone claims there is suspicious activity and pressures you to act quickly.',
    redFlags: ['Requests for a PIN, password or one-time code', 'Pressure to move money'],
    nextStep: 'Call the number on your bank card. Never use a number in the message.',
  },
  {
    title: 'Prize & giveaway scams',
    category: 'PRIZES',
    summary: 'You’re told you won a prize you never entered to win, but must pay or share details.',
    redFlags: ['A fee to claim a prize', 'Requests for personal or payment information'],
    nextStep: 'Don’t pay to claim an unexpected prize. Verify the promotion on the brand’s site.',
  },
  {
    title: 'Job & payment scams',
    category: 'WORK & PAYMENTS',
    summary: 'An offer promises easy money or asks you to pay upfront to start work.',
    redFlags: ['Upfront fees or gift-card payments', 'Unusually high pay for little work'],
    nextStep: 'Research the employer independently and avoid sending money to get a job.',
  },
];

export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);
  const { colors } = useAppTheme();
  const { t, locale } = useAppLanguage();
  const filteredGuides = useMemo(() => {
    const term = query.trim().toLocaleLowerCase(locale);
    if (!term) return scamGuides;
    return scamGuides.filter((guide) =>
      [guide.title, guide.category, guide.summary, ...guide.redFlags, guide.nextStep].some((value) =>
        t(value).toLocaleLowerCase(locale).includes(term),
      ),
    );
  }, [locale, query, t]);

  return (
    <Page>
      <BrandHeader />
      <PageHeading
        eyebrow={t('SCAM GUIDE')}
        title={t('Know what to look for.')}
        subtitle={t('Explore common scam patterns and simple steps to protect yourself.')}
      />

      <TextInput
        accessibilityLabel={t('Search scam guides')}
        value={query}
        onChangeText={setQuery}
        placeholder={t('Search scam types…')}
        placeholderTextColor={colors.muted}
        style={[
          styles.searchInput,
          { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      />

      <View style={styles.guideList}>
        {filteredGuides.map((guide) => {
          const isExpanded = expanded === guide.title;
          return (
            <Card key={guide.title} style={styles.guideCard}>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ expanded: isExpanded }}
                onPress={() => setExpanded(isExpanded ? null : guide.title)}
                style={styles.guideTop}>
                <View style={[styles.guideIcon, { backgroundColor: colors.primarySoft }]}>
                  <Text style={[styles.guideIconText, { color: colors.primary }]}>
                    {t(guide.title).charAt(0)}
                  </Text>
                </View>
                <View style={styles.guideMain}>
                  <Text style={[styles.category, { color: colors.primary }]}>{t(guide.category)}</Text>
                  <Text style={[styles.guideTitle, { color: colors.text }]}>{t(guide.title)}</Text>
                </View>
                <Text style={[styles.expandIcon, { color: colors.muted }]}>{isExpanded ? '−' : '+'}</Text>
              </Pressable>
              <Text style={[styles.summary, { color: colors.muted }]}>{t(guide.summary)}</Text>
              {isExpanded && (
                <View style={[styles.details, { borderTopColor: colors.border }]}>
                  <Text style={[styles.detailLabel, { color: colors.text }]}>{t('Watch for')}</Text>
                  {guide.redFlags.map((flag) => (
                    <Text key={flag} style={[styles.detailText, { color: colors.muted }]}>
                      •  {t(flag)}
                    </Text>
                  ))}
                  <Text style={[styles.detailLabel, { color: colors.text, marginTop: 4 }]}>
                    {t('Safer next step')}
                  </Text>
                  <Text style={[styles.detailText, { color: colors.muted }]}>{t(guide.nextStep)}</Text>
                </View>
              )}
            </Card>
          );
        })}
        {filteredGuides.length === 0 && (
          <Card style={styles.noResults}>
            <Text style={[styles.noResultsTitle, { color: colors.text }]}>{t('No guides found')}</Text>
            <Text style={[styles.summary, { color: colors.muted }]}>
              {t('Try a different search, or browse all common scam types.')}
            </Text>
          </Card>
        )}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  searchInput: { minHeight: 48, borderWidth: 1, borderRadius: 14, paddingHorizontal: 15, fontSize: 14 },
  guideList: { gap: 11 },
  guideCard: { padding: 15, gap: 12, borderRadius: 17 },
  guideTop: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  guideIcon: { width: 40, height: 40, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  guideIconText: { fontSize: 17, fontWeight: '800' },
  guideMain: { flex: 1, gap: 3 },
  category: { fontSize: 9, fontWeight: '800', letterSpacing: 0.9 },
  guideTitle: { fontSize: 15, fontWeight: '800' },
  expandIcon: { fontSize: 22, fontWeight: '400', paddingHorizontal: 3 },
  summary: { fontSize: 13, lineHeight: 19 },
  details: { borderTopWidth: 1, paddingTop: 12, gap: 6 },
  detailLabel: { fontSize: 12, fontWeight: '800' },
  detailText: { fontSize: 12, lineHeight: 18 },
  noResults: { alignItems: 'center', paddingVertical: 28 },
  noResultsTitle: { fontSize: 15, fontWeight: '800' },
});
