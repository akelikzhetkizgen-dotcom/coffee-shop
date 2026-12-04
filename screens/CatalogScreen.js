import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import CoffeeCard from '../components/CoffeeCard';
import COLORS from '../data/colors';
import coffees from '../data/coffees';

// Экран 11. Catalog — все напитки.
// Может получить параметры из Filter или Categories: category, maxPrice, sort.
export default function CatalogScreen({ navigation, route, shop }) {
  const params = route.params || {};
  const category = params.category || 'All';
  const maxPrice = params.maxPrice || 0; // 0 значит «без ограничения»
  const sort = params.sort || 'Popular';

  // 1. Фильтр по категории
  let list = coffees;
  if (category !== 'All') {
    list = list.filter((coffee) => coffee.category === category);
  }
  // 2. Фильтр по цене
  if (maxPrice > 0) {
    list = list.filter((coffee) => coffee.price <= maxPrice);
  }
  // 3. Сортировка ([...list] — копия, чтобы не менять исходный массив)
  if (sort === 'Price: Low to High') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (sort === 'Price: High to Low') {
    list = [...list].sort((a, b) => b.price - a.price);
  } else {
    list = [...list].sort((a, b) => b.rating - a.rating);
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Catalog"
        navigation={navigation}
        rightIcon="search-outline"
        onRightPress={() => navigation.navigate('Search')}
      />

      {/* Строка с текущими фильтрами */}
      <View style={styles.filterRow}>
        <Text style={styles.filterText}>
          {category === 'All' ? 'All Coffee' : category} · {list.length} drinks
        </Text>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => navigation.navigate('Filter', { category, maxPrice, sort })}
        >
          <Ionicons name="options-outline" size={16} color={COLORS.white} />
          <Text style={styles.filterButtonText}>Filter</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>No coffee matches these filters.</Text>}
        renderItem={({ item }) => (
          <CoffeeCard
            coffee={item}
            onPress={() => navigation.navigate('Details', { id: item.id })}
            onAdd={() => shop.addToCart(item, 'M', 1)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  filterText: {
    fontSize: 14,
    color: COLORS.gray,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  filterButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  list: {
    paddingBottom: 24,
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  empty: {
    textAlign: 'center',
    color: COLORS.gray,
    marginTop: 40,
  },
});
