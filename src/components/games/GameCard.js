
// React Native içerisinden kart, görsel ve stil bileşenlerini alıyoruz.
import React from 'react';
import { View, Image, StyleSheet, Pressable } from 'react-native';

// Daha önce oluşturduğumuz ortak tasarım bileşenlerini ekliyoruz.
import AppText from '../common/AppText';
import PlatformBadge from './PlatformBadge';
import colors from '../../constants/colors';
import spacing from '../../constants/spacing';

// Bir oyunun bilgilerini kart şeklinde gösteriyoruz.
export default function GameCard({ game, onPress }) {
  return (
    // Kartın tamamına basıldığında gönderilen işlemi çalıştırıyoruz.
    <Pressable style={styles.card} onPress={onPress}>

      {/* Oyunun kapak görselini gösteriyoruz. */}
      <Image
        source={{ uri: game.thumbnail }}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Oyuna ait metin bilgilerini bu alanda gösteriyoruz. */}
      <View style={styles.info}>

        {/* Oyunun adını gösteriyoruz. */}
        <AppText variant="heading" numberOfLines={1}>
          {game.title}
        </AppText>

        {/* Oyunun türünü gösteriyoruz. */}
        <AppText variant="small" color={colors.secondaryText}>
          {game.genre}
        </AppText>

        {/* Oyunun platform bilgisini etiket olarak gösteriyoruz. */}
        <PlatformBadge platform={game.platform} />

      </View>
    </Pressable>
  );
}

// Oyun kartının tasarım ayarlarını belirliyoruz.
const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: spacing.medium,
  },
  image: {
    width: '100%',
    height: 180,
  },
  info: {
    padding: spacing.medium,
    gap: spacing.small,
  },
});
