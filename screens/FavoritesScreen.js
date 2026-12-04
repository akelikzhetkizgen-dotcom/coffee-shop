import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import CoffeeCard from '../components/CoffeeCard';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';
import coffees from '../data/coffees';

// Экран 15. Favorites — избранные напитки (вкладка нижней панели)
export default function FavoritesScreen({ navigation, shop }) {
  // Берём только те напитки, чьи id есть в списке избранного
  const favoriteCoffees = coffees.filter((coffee) => shop.favorites.includes(coffee.id));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header title="Favorites" navigation={navigation} showBack={false} />

      {favoriteCoffees.length === 0 ? (
        // Пустое состояние
        <View style={styles.empty}>
          <Ionicons name="heart-outline" size={64} color={COLORS.primary} />
          <Text style={styles.emptyTitle}>No favorites yet</Text>
          <Text style={styles.emptyText}>Tap the heart on a coffee to save it here.</Text>
          <AppButton title="Open Catalog" onPress={() => navigation.navigate('Catalog')} style={styles.button} />
        </View>
      ) : (
        <FlatList
          data={favoriteCoffees}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          renderItem={({ item }) => (
            <CoffeeCard
              coffee={item}
              onPress={() => navigation.navigate('Details', { id: item.id })}
              onAdd={() => shop.addToCart(item, 'M', 1)}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.dark,
    marginTop: 16,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 8,
    textAlign: 'center',
  },
  button: {
    marginTop: 24,
    alignSelf: 'stretch',
  },
});
