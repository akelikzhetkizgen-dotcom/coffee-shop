import { useState } from 'react';
import { View, Text, Image, TouchableOpacity, FlatList, ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useIsFocused } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import CoffeeCard from '../components/CoffeeCard';
import COLORS from '../data/colors';
import coffees, { categories } from '../data/coffees';

// Экран 2. Home — главная страница со списком кофе
export default function HomeScreen({ navigation, shop }) {
  // Выбранная категория (чип над списком)
  const [category, setCategory] = useState('All Coffee');
  const isFocused = useIsFocused();
  // Отступ сверху под «чёлку» телефона
  const insets = useSafeAreaInsets();

  // Показываем все напитки или только выбранной категории
  let shownCoffees = coffees;
  if (category !== 'All Coffee') {
    shownCoffees = coffees.filter((coffee) => coffee.category === category);
  }

  // Верхняя часть экрана (шапка, баннер, категории) — показывается над сеткой
  const header = (
    <View>
      {isFocused ? <StatusBar style="light" /> : null}

      {/* Тёмная шапка: адрес и поиск */}
      <View style={[styles.dark, { paddingTop: insets.top + 20 }]}>
        <Text style={styles.locationLabel}>Location</Text>
        <TouchableOpacity style={styles.locationRow} onPress={() => navigation.navigate('Addresses')}>
          <Text style={styles.location}>Bilzen, Tanjungbalai</Text>
          <Ionicons name="chevron-down" size={14} color={COLORS.white} />
        </TouchableOpacity>

        <View style={styles.searchRow}>
          {/* Нажатие на поле открывает экран поиска */}
          <TouchableOpacity style={styles.search} onPress={() => navigation.navigate('Search')}>
            <Ionicons name="search-outline" size={20} color={COLORS.white} />
            <Text style={styles.searchText}>Search coffee</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton} onPress={() => navigation.navigate('Filter')}>
            <Ionicons name="options-outline" size={22} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Рекламный баннер (заходит на тёмную шапку) */}
      <TouchableOpacity style={styles.banner} onPress={() => navigation.navigate('Promotions')} activeOpacity={0.9}>
        <Image source={require('../assets/images/promo.jpg')} style={styles.bannerImage} />
        <View style={styles.bannerContent}>
          <Text style={styles.promoBadge}>Promo</Text>
          {/* Тёмные полосы за текстом, как на макете */}
          <View style={styles.promoLine}>
            <View style={styles.promoBar} />
            <Text style={styles.promoText}>Buy one get</Text>
          </View>
          <View style={styles.promoLine}>
            <View style={styles.promoBar} />
            <Text style={styles.promoText}>one FREE</Text>
          </View>
        </View>
      </TouchableOpacity>

      <View style={styles.titleRow}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Categories')}>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>

      {/* Горизонтальный список категорий */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {['All Coffee', ...categories].map((name) => (
          <TouchableOpacity
            key={name}
            style={[styles.chip, category === name && styles.chipActive]}
            onPress={() => setCategory(name)}
          >
            <Text style={[styles.chipText, category === name && styles.chipTextActive]}>{name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* FlatList с двумя колонками; header показывается над карточками */}
      <FlatList
        data={shownCoffees}
        keyExtractor={(item) => item.id}
        numColumns={2}
        ListHeaderComponent={header}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <CoffeeCard
            coffee={item}
            onPress={() => navigation.navigate('Details', { id: item.id })}
            onAdd={() => shop.addToCart(item, 'M', 1)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  dark: {
    backgroundColor: COLORS.headerDark,
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  locationLabel: {
    color: '#A2A2A2',
    fontSize: 12,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  location: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
    marginRight: 4,
  },
  searchRow: {
    flexDirection: 'row',
    marginTop: 24,
  },
  search: {
    flex: 1,
    height: 52,
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  searchText: {
    color: '#A2A2A2',
    fontSize: 14,
    marginLeft: 10,
  },
  filterButton: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  banner: {
    height: 140,
    marginHorizontal: 24,
    marginTop: -76,
    borderRadius: 16,
    overflow: 'hidden',
  },
  bannerImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  bannerContent: {
    padding: 16,
  },
  promoBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.red,
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 8,
  },
  promoLine: {
    alignSelf: 'flex-start',
  },
  promoBar: {
    position: 'absolute',
    left: -2,
    right: -2,
    bottom: 4,
    height: 22,
    backgroundColor: COLORS.headerDark,
  },
  promoText: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: '700',
    lineHeight: 38,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 24,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  chips: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#EDEDED',
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
  },
  chipText: {
    fontSize: 14,
    color: COLORS.dark,
  },
  chipTextActive: {
    color: COLORS.white,
    fontWeight: '600',
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
});
