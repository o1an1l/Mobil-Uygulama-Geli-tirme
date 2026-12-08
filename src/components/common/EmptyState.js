
// React Native içerisinden görünüm ve stil bileşenlerini alıyoruz.
import React from 'react';
import { View, StyleSheet } from 'react-native';

// Ortak yazı ve tasarım ayarlarımızı ekliyoruz.
import AppText from './AppText';
import colors from '../../constants/colors';
import spacing from '../../constants/spacing';

// Liste boş olduğunda kullanıcıya bilgilendirme gösteriyoruz.
export default function EmptyState({
  title = 'Sonuç bulunamadı',
  message = 'Aradığınız kriterlere uygun bir oyun bulunamadı.',
}) {
  return (
    <View style={styles.container}>

      {/* Boş durumun başlığını gösteriyoruz. */}
      <AppText variant="heading">
        {title}
      </AppText>

      {/* Kullanıcıya kısa bir açıklama gösteriyoruz. */}
      <AppText variant="body" color={colors.secondaryText}>
        {message}
      </AppText>

    </View>
  );
}

// Boş durum alanının tasarım ayarları.
const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.large,
    gap: spacing.small,
  },
});
