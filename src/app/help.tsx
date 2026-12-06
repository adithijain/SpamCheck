import { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Href } from 'expo-router';

import { ExternalLink } from '@/components/external-link';
import { BrandHeader, Card, Page, PageHeading, PrimaryButton } from '@/components/spamcheck-ui';
import { useAppLanguage } from '@/context/app-language';
import { useAppTheme } from '@/context/app-theme';

export default function HelpScreen() {
  const { colors } = useAppTheme();
  const { t } = useAppLanguage();
  const [callError, setCallError] = useState<string | null>(null);

  const call1930 = async () => {
    setCallError(null);
    try {
      await Linking.openURL('tel:1930');
    } catch (error) {
      console.error('Unable to open the phone app for helpline 1930.', error);
      setCallError(t('Could not open your phone app. Please dial 1930 manually.'));
    }
  };

  return (
    <Page>
      <BrandHeader />
      <PageHeading
        eyebrow={t('HELP & REPORTING')}
        title={t('You have options.')}
        subtitle={t('Official India-focused contacts and next steps if you encounter cybercrime.')}
      />

      <Card style={[styles.helplineCard, { backgroundColor: colors.primary, borderColor: colors.primary }]}>
        <Text style={styles.helplineEyebrow}>{t('FINANCIAL CYBER FRAUD · INDIA')}</Text>
        <Text style={styles.helplineTitle}>{t('Call the national helpline')}</Text>
        <Text style={styles.phoneNumber}>1930</Text>
        <Text style={styles.helplineBody}>
          {t('If money has been transferred or a payment account is compromised, report it as soon as possible.')}
        </Text>
        <PrimaryButton label={t('Call 1930')} onPress={call1930} variant="light" />
        {callError && <Text accessibilityRole="alert" style={styles.callError}>{callError}</Text>}
      </Card>

      <Card style={styles.stepsCard}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>{t('After you call')}</Text>
        <Step number="1" text={t('Keep the acknowledgement or complaint number you receive.')} />
        <Step number="2" text={t('Complete your report on the National Cyber Crime Reporting Portal within 24 hours.')} />
        <Step number="3" text={t('Save transaction IDs, dates, screenshots and messages for the report.')} />
        <Text style={[styles.note, { color: colors.muted }]}>
          {t('1930 is for reporting financial cyber fraud. It does not replace submitting the online report.')}
        </Text>
        <ResourceAction title={t('Open the reporting portal')} url="https://cybercrime.gov.in/" />
      </Card>

      <View style={styles.resources}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>{t('Official resources')}</Text>
        <ResourceCard
          title={t('I4C helpline guidance')}
          description={t('Check the Ministry of Home Affairs cybercrime FAQ and 1930 reporting instructions.')}
          url="https://i4c.mha.gov.in/faq.aspx"
        />
        <ResourceCard
          title={t('Bank or payment provider complaint')}
          description={t('Contact your bank immediately using the number in its official app, on your card, or on its official website. For unresolved complaints against a regulated entity, use RBI CMS.')}
          url="https://cms.rbi.org.in/"
        />
        <ResourceCard
          title={t('CERT-In')}
          description={t('Official cybersecurity information and advisories from the Indian Computer Emergency Response Team.')}
          url="https://www.cert-in.org.in/"
        />
      </View>

      <Card style={[styles.safetyCard, { backgroundColor: colors.surfaceAlt, borderColor: 'transparent' }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>{t('Keep yourself safe')}</Text>
        <Text style={[styles.safetyText, { color: colors.muted }]}>
          {t('Never share an OTP, PIN, password or card security code with someone who contacts you. Don’t pay anyone promising to recover lost money, and don’t use phone numbers sent in suspicious messages.')}
        </Text>
        <Text style={[styles.safetyText, { color: colors.muted }]}>
          {t('For immediate physical danger, contact your local emergency services. For online offences, use the official cybercrime portal or local police.')}
        </Text>
      </Card>

      <Text style={[styles.disclaimer, { color: colors.muted }]}>
        {t('This demo is not an emergency service. Helplines and procedures can change; confirm details on the official linked sites.')}
      </Text>
    </Page>
  );
}

function Step({ number, text }: { number: string; text: string }) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.step}>
      <View style={[styles.stepNumber, { backgroundColor: colors.primarySoft }]}>
        <Text style={[styles.stepNumberText, { color: colors.primary }]}>{number}</Text>
      </View>
      <Text style={[styles.stepText, { color: colors.text }]}>{text}</Text>
    </View>
  );
}

function ResourceAction({ title, url }: { title: string; url: Href & string }) {
  const { colors } = useAppTheme();
  return (
    <ExternalLink href={url} asChild>
      <Pressable accessibilityRole="link" style={({ pressed }) => [pressed && { opacity: 0.7 }]}>
        <Text style={[styles.resourceAction, { color: colors.primary }]}>{title}  ↗</Text>
      </Pressable>
    </ExternalLink>
  );
}

function ResourceCard({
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
      <ResourceAction title={t('Visit official resource')} url={url} />
    </Card>
  );
}

const styles = StyleSheet.create({
  helplineCard: { padding: 19, gap: 10 },
  helplineEyebrow: { color: 'rgba(255,255,255,0.82)', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  helplineTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
  phoneNumber: { color: '#FFFFFF', fontSize: 42, lineHeight: 48, fontWeight: '900', letterSpacing: 1 },
  helplineBody: { color: 'rgba(255,255,255,0.9)', fontSize: 13, lineHeight: 19 },
  callError: { color: '#FFFFFF', fontSize: 12, lineHeight: 17, fontWeight: '600' },
  stepsCard: { padding: 17, gap: 14 },
  sectionTitle: { fontSize: 16, fontWeight: '800' },
  step: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  stepNumber: { width: 28, height: 28, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  stepNumberText: { fontSize: 13, fontWeight: '800' },
  stepText: { flex: 1, fontSize: 13, lineHeight: 19 },
  note: { fontSize: 11, lineHeight: 17 },
  resourceAction: { fontSize: 12, lineHeight: 18, fontWeight: '800' },
  resources: { gap: 10 },
  resourceCard: { gap: 6, padding: 15, borderRadius: 17 },
  resourceTitle: { fontSize: 14, fontWeight: '800' },
  resourceDescription: { fontSize: 12, lineHeight: 18 },
  safetyCard: { padding: 16, gap: 8 },
  safetyText: { fontSize: 12, lineHeight: 18 },
  disclaimer: { fontSize: 11, lineHeight: 17 },
});
