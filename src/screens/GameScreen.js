
// React ve React Native bileşenlerini içeri aktarıyoruz.
import React, { useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';

// Oluşturduğumuz ortak bileşenleri ekliyoruz.
import GameCard from '../components/games/GameCard';
import GameSearch from '../components/games/GameSearch';
import EmptyState from '../components/common/EmptyState';

// Ortak tasarım ayarlarını ekliyoruz.
import colors from '../constants/colors';
import spacing from '../constants/spacing';

// API bağlantısı gelene kadar kullanacağımız örnek oyun verileri.
const sampleGames = [
  {
    id: 1,
    title: 'Warframe',
    genre: 'Shooter',
    platform: 'PC (Windows)',
    thumbnail: 'https://www.freetogame.com/g/1/thumbnail.jpg',
  },
  {
    id: 2,
    title: 'Destiny 2',
    genre: 'Shooter',
    platform: 'PC (Windows)',
    thumbnail: 'https://www.freetogame.com/g/2/thumbnail.jpg',
  },
];

// Oyun listesinin bulunduğu ana ekranı oluşturuyoruz.
export default function GamesScreen() {
  // Arama kutusundaki yazıyı takip etmek için state oluşturuyoruz.
  const [searchText, setSearchText] = useState('');

  // Arama metnine göre oyun listesini filtreliyoruz.
  const filteredGames = sampleGames.filter((game) =>
    game.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={styles.container}>

      {/* Kullanıcının oyun arayabileceği alan. */}
      <GameSearch
        value={searchText}
        onChangeText={setSearchText}
      />

      {/* Oyunları kaydırılabilir liste halinde gösteriyoruz. */}
      <FlatList
        data={filteredGames}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <GameCard
            game={item}
            onPress={() => console.log(item.title + ' seçildi')}
          />
        )}
        ListEmptyComponent={<EmptyState />}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}

// Oyun listesi ekranının tasarım ayarları.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.medium,
  },
});
