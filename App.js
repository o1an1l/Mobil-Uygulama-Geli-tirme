
// React Native içerisinden ekran ve düzenleme bileşenlerini alıyoruz.
import React from 'react';
import { View, StyleSheet } from 'react-native';

// Uygulamada kullanacağımız ortak tasarım ayarlarını ekliyoruz.
import colors from './src/constants/colors';
import spacing from './src/constants/spacing';

// Kendi oluşturduğumuz yazı bileşenini içeri aktarıyoruz.
import AppText from './src/components/common/AppText';

// Uygulamanın başlangıç ekranını oluşturuyoruz.
export default function App() {
  return (
    <View style={styles.container}>

      {/* Uygulamanın adını büyük başlık olarak gösteriyoruz. */}
      <AppText variant="title">
        FreeShot
      </AppText>

      {/* Uygulamanın amacını açıklayan alt başlığı gösteriyoruz. */}
      <AppText variant="subtitle" style={styles.subtitle}>
        Ücretsiz Nişancı Oyunları
      </AppText>

      {/* Uygulamanın geliştirme aşamasında olduğunu belirtiyoruz. */}
      <AppText variant="body" color={colors.primary} style={styles.info}>
        Çok yakında yeni oyunlar burada!
      </AppText>

    </View>
  );
}

// Başlangıç ekranının tasarım ayarlarını burada tutuyoruz.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.medium,
  },

  subtitle: {
    marginTop: spacing.small,
  },

  info: {
    marginTop: spacing.large,
  },
});
