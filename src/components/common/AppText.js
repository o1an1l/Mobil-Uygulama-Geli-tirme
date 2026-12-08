
import React from 'react';
import { Text, StyleSheet } from 'react-native';
import colors from '../../constants/colors';
import typography from '../../constants/typography';

// Uygulamadaki yazıları ortak bir tasarım üzerinden kullanıyoruz.
export default function AppText({
  children,
  variant = 'body',
  color,
  style,
  numberOfLines,
}) {
  return (
    <Text
      numberOfLines={numberOfLines}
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
