
// React Native içerisinden TextInput ve stil bileşenlerini alıyoruz.
import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

// Ortak renk ve boşluk ayarlarını ekliyoruz.
import colors from '../../constants/colors';
import spacing from '../../constants/spacing';

// Oyunları aramak için kullanacağımız giriş alanını oluşturuyoruz.
export default function GameSearch({ value, onChangeText }) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Oyun ara..."
        placeholderTextColor={colors.secondaryText}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

// Arama alanının tasarım ayarları.
const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.medium,
  },
  input: {
    backgroundColor: colors.surface,
    color: colors.text,
    padding: spacing.medium,
    borderRadius: 10,
    fontSize: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
