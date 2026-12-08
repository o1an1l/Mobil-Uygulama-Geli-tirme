
// React Native içerisinden görünüm ve stil bileşenlerini alıyoruz.
import React from 'react';
import { View, StyleSheet } from 'react-native';

// Ortak renk ve yazı bileşenlerimizi ekliyoruz.
import colors from '../../constants/colors';
import AppText from '../common/AppText';

// Oyunun platformunu küçük bir etiket olarak gösteriyoruz.
export default function PlatformBadge({ platform }) {
  // Gelen platform bilgisine göre kısa bir isim belirliyoruz.
  const platformName =
    platform === 'PC (Windows)' ? 'PC' : 'Browser';

  return (
    <View style={styles.badge}>
      <AppText variant="small" color={colors.text}>
        {platformName}
      </AppText>
    </View>
  );
}

// Platform etiketinin tasarım ayarları.
const styles = StyleSheet.create({
  badge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
});
