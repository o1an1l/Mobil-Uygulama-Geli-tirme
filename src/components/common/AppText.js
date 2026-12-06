
// React Native içerisinden Text bileşenini ve StyleSheet'i alıyoruz.
import React from 'react';
import { Text, StyleSheet } from 'react-native';

// Daha önce oluşturduğumuz ortak tasarım ayarlarını ekliyoruz.
import colors from '../../constants/colors';
import typography from '../../constants/typography';

// Uygulama içerisinde tekrar kullanabileceğimiz yazı bileşenini oluşturuyoruz.
export default function AppText({ children, variant = 'body', color, style }) {
  return (
    <Text
      style={[
        styles.default,
        styles[variant],
        color ? { color: color } : null,
        style,
      ]}
    >
      {children}
    </Text>
  );
}

// Yazı bileşeninin temel görünümünü ve farklı türlerini belirliyoruz.
const styles = StyleSheet.create({
  default: {
    color: colors.text,
    fontSize: typography.sizes.body,
    fontWeight: typography.weights.regular,
  },

  title: {
    fontSize: typography.sizes.title,
    fontWeight: typography.weights.bold,
  },

  heading: {
    fontSize: typography.sizes.heading,
    fontWeight: typography.weights.semiBold,
  },

  subtitle: {
    fontSize: typography.sizes.subtitle,
    fontWeight: typography.weights.medium,
    color: colors.secondaryText,
  },

  body: {
    fontSize: typography.sizes.body,
    fontWeight: typography.weights.regular,
  },

  small: {
    fontSize: typography.sizes.small,
    fontWeight: typography.weights.regular,
  },
});
