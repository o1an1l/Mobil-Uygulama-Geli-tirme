
// React ve ekranda kullanacağımız bileşenleri ekliyoruz.
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Ortak renk ve boşluk ayarlarımızı içeri aktarıyoruz.
import colors from './src/constants/colors';
import spacing from './src/constants/spacing';

// Uygulamanın başlangıç ekranını oluşturuyoruz.
export default function App() {
  return (
    <View style={styles.container}>

      {/* Uygulamanın adını gösteriyoruz. */}
      <Text style={styles.title}>FreeShot</Text>

      {/* Uygulamanın amacını kısaca açıklıyoruz. */}
      <Text style={styles.subtitle}>
        Ücretsiz Nişancı Oyunları
      </Text>

      {/* Şimdilik uygulamanın geliştirme aşamasında olduğunu belirtiyoruz. */}
      <Text style={styles.info}>
        Çok yakında yeni oyunlar burada!
      </Text>

    </View>
  );
}

// Ekranın tasarım ayarlarını burada belirliyoruz.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.medium,
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitle: {
    color: colors.secondaryText,
    fontSize: 16,
    marginTop: spacing.small,
  },
  info: {
    color: colors.primary,
    fontSize: 14,
    marginTop: spacing.large,
  },
});
