import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { useAppLanguage } from '@/context/app-language';
import { useAppTheme } from '@/context/app-theme';

const IC3_BANNER_URL = 'https://www.ic3.gov/img/PSABanner3.png';

export function ScamAlertSourceBanner({
  alertDate,
  compact = false,
}: {
  alertDate?: string;
  compact?: boolean;
}) {
  const { colors } = useAppTheme();
  const { t } = useAppLanguage();
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <View style={[styles.banner, { backgroundColor: colors.surfaceAlt }]}>
      {imageUnavailable ? (
        <View style={[styles.imageFallback, compact ? styles.compact : styles.regular]}>
          <Text style={[styles.fallbackTitle, { color: colors.text }]}>{t('FBI · IC3')}</Text>
          <Text style={[styles.fallbackSubtitle, { color: colors.muted }]}>{t('Public Service Announcement')}</Text>
        </View>
      ) : (
        <Image
          accessibilityLabel={t('Official FBI Internet Crime Complaint Center public service announcement banner')}
          source={{ uri: IC3_BANNER_URL }}
          resizeMode="contain"
          onError={() => setImageUnavailable(true)}
          style={[styles.image, compact ? styles.compact : styles.regular]}
        />
      )}
      <View style={styles.captionRow}>
        <Text style={[styles.caption, { color: colors.muted }]}>{t('Official IC3 banner · shared across alerts')}</Text>
        {alertDate && <Text style={[styles.caption, { color: colors.muted }]}>{alertDate}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderRadius: 14,
    padding: 10,
    gap: 6,
  },
  image: {
    width: '100%',
  },
  regular: { height: 116 },
  compact: { height: 76 },
  imageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  fallbackTitle: { fontSize: 18, fontWeight: '900', letterSpacing: 0.5 },
  fallbackSubtitle: { fontSize: 11, fontWeight: '600' },
  captionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 4,
  },
  caption: { fontSize: 9, fontWeight: '700' },
});
