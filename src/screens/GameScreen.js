
import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';

import GameCard from '../components/games/GameCard';
import GameSearch from '../components/games/GameSearch';
import EmptyState from '../components/common/EmptyState';
import AppText from '../components/common/AppText';

import colors from '../constants/colors';
import spacing from '../constants/spacing';

import { getShooterGames } from '../services/freeToGameApi';

// Oyunların listelendiği ana ekran.
export default function GamesScreen({ navigation }) {
  // API'den gelen oyunları burada tutuyoruz.
  const [games, setGames] = useState([]);

  // Arama kutusundaki metni takip ediyoruz.
  const [searchText, setSearchText] = useState('');

  // Yüklenme durumunu takip ediyoruz.
  const [loading, setLoading] = useState(true);

  // Oluşabilecek hataları burada tutuyoruz.
  const [error, setError] = useState(null);

  // API üzerinden oyunları getiren fonksiyon.
  const loadGames = async () => {
    try {
      setLoading(true);
      setError(null);

      // API'den oyun listesini alıyoruz.
      const data = await getShooterGames();

      // Oyunları çıkış tarihine göre yeniden eskiye sıralıyoruz.
      const sortedGames = data.sort(
        (a, b) => new Date(b.release_date) - new Date(a.release_date)
      );

      setGames(sortedGames);
    } catch (err) {
      setError('Oyunlar yüklenirken bir sorun oluştu.');
    } finally {
      setLoading(false);
    }
  };

  // Ekran ilk açıldığında oyunları yüklüyoruz.
  useEffect(() => {
    loadGames();
  }, []);

  // Arama metnine göre oyunları filtreliyoruz.
  const filteredGames = games.filter((game) =>
    game.title.toLowerCase().includes(searchText.toLowerCase())
  );

  // Veriler yüklenirken gösterilecek ekran.
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <AppText variant="body">Oyunlar yükleniyor...</AppText>
      </View>
    );
  }

  // Bir hata oluşursa gösterilecek ekran.
  if (error) {
    return (
      <View style={styles.center}>
        <AppText variant="heading">Bir sorun oluştu</AppText>

        <AppText variant="body" color={colors.secondaryText}>
          {error}
        </AppText>

        <Pressable style={styles.retryButton} onPress={loadGames}>
          <AppText variant="body">Tekrar dene</AppText>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <GameSearch
        value={searchText}
        onChangeText={setSearchText}
      />

      <FlatList
        data={filteredGames}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <GameCard
            game={item}
            onPress={() =>
              navigation.navigate('GameDetail', { game: item })
            }
          />
        )}
        ListEmptyComponent={<EmptyState />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.medium,
  },
  center: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.large,
    gap: spacing.medium,
  },
  retryButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.large,
    paddingVertical: spacing.medium,
    borderRadius: 10,
  },
});
