
import React from 'react';
import {
  View,
  Image,
  ScrollView,
  StyleSheet,
  Pressable,
  Linking,
  Alert,
} from 'react-native';

import AppText from '../components/common/AppText';
import PlatformBadge from '../components/games/PlatformBadge';

import colors from '../constants/colors';
import spacing from '../constants/spacing';

// Seçilen oyunun detaylarını gösteren ekran.
export default function GameDetailScreen({ route }) {
  // Önceki ekrandan gönderilen oyun bilgilerini alıyoruz.
  const { game } = route.params;

  // Oyunun resmi internet sayfasını açan fonksiyon.
  const openGamePage = async () => {
    try {
      await Linking.openURL(game.game_url);
    } catch (error) {
      Alert.alert('Hata', 'Oyun sayfası açılamadı.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: game.thumbnail }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <AppText variant="title">{game.title}</AppText>

        <PlatformBadge platform={game.platform} />

        <View style={styles.section}>
          <AppText variant="heading">Oyun hakkında</AppText>

          <AppText variant="body" color={colors.secondaryText}>
            {game.short_description || 'Açıklama bulunamadı.'}
          </AppText>
        </View>

        <View style={styles.section}>
          <AppText variant="heading">Oyun bilgileri</AppText>

          <AppText variant="body">
            Tür: {game.genre || 'Belirtilmemiş'}
          </AppText>

          <AppText variant="body">
            Platform: {game.platform || 'Belirtilmemiş'}
          </AppText>

          <AppText variant="body">
            Yayıncı: {game.publisher || 'Belirtilmemiş'}
          </AppText>

          <AppText variant="body">
            Çıkış tarihi: {game.release_date || 'Belirtilmemiş'}
          </AppText>
        </View>

        <Pressable style={styles.button} onPress={openGamePage}>
          <AppText variant="body">Oyun sayfasını aç</AppText>
        </Pressable>

        <AppText variant="small" color={colors.secondaryText}>
          Veri: FreeToGame.com
        </AppText>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  image: {
    width: '100%',
    height: 230,
  },
  content: {
    padding: spacing.medium,
    gap: spacing.medium,
  },
  section: {
    gap: spacing.small,
  },
  button: {
    backgroundColor: colors.primary,
    padding: spacing.medium,
    borderRadius: 10,
    alignItems: 'center',
  },
});
