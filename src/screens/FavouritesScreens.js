
import React from 'react';
import { View, StyleSheet } from 'react-native';

import AppText from '../components/common/AppText';
import colors from '../constants/colors';
import spacing from '../constants/spacing';

// Kullanıcının kaydettiği oyunları göstereceğimiz ekran.
export default function FavoritesScreen() {
  return (
    <View style={styles.container}>
      <AppText variant="heading">
        Kaydedilen Oyunlar
      </AppText>

      <AppText variant="body" color={colors.secondaryText}>
        Henüz kaydedilmiş bir oyun bulunmuyor.
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.large,
    gap: spacing.medium,
  },
});
