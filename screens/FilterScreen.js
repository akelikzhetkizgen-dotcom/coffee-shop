import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';
import { categories } from '../data/coffees';

// Варианты для фильтра
const priceOptions = [
  { label: 'Any', value: 0 },
  { label: 'Under $ 3', value: 3 },
  { label: 'Under $ 4', value: 4 },
  { label: 'Under $ 5', value: 5 },
];
const sortOptions = ['Popular', 'Price: Low to High', 'Price: High to Low'];

// Экран 14. Filter — выбор категории, цены и сортировки
export default function FilterScreen({ navigation, route }) {
  // Если пришли из каталога — начинаем с его текущих фильтров
  const params = route.params || {};
  const [category, setCategory] = useState(params.category || 'All');
  const [maxPrice, setMaxPrice] = useState(params.maxPrice || 0);
  const [sort, setSort] = useState(params.sort || 'Popular');

  function reset() {
    setCategory('All');
    setMaxPrice(0);
    setSort('Popular');
  }

  function apply() {
    // popTo: вернуться к каталогу (или открыть его) с новыми параметрами
    navigation.popTo('Catalog', { category, maxPrice, sort });
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Filter" navigation={navigation} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Category</Text>
        <View style={styles.chips}>
          {['All', ...categories].map((name) => (
            <TouchableOpacity
              key={name}
              style={[styles.chip, category === name && styles.chipActive]}
              onPress={() => setCategory(name)}
            >
              <Text style={[styles.chipText, category === name && styles.chipTextActive]}>{name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.title}>Price</Text>
        <View style={styles.chips}>
          {priceOptions.map((option) => (
            <TouchableOpacity
              key={option.label}
              style={[styles.chip, maxPrice === option.value && styles.chipActive]}
              onPress={() => setMaxPrice(option.value)}
            >
              <Text style={[styles.chipText, maxPrice === option.value && styles.chipTextActive]}>
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.title}>Sort by</Text>
        <View style={styles.chips}>
          {sortOptions.map((name) => (
            <TouchableOpacity
              key={name}
              style={[styles.chip, sort === name && styles.chipActive]}
              onPress={() => setSort(name)}
            >
              <Text style={[styles.chipText, sort === name && styles.chipTextActive]}>{name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.bottom}>
        <AppButton title="Reset" outline onPress={reset} style={styles.half} />
        <AppButton title="Apply" onPress={apply} style={styles.half} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
    marginTop: 16,
    marginBottom: 12,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: 8,
    marginBottom: 8,
  },
  chipActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  chipText: {
    fontSize: 14,
    color: COLORS.dark,
  },
  chipTextActive: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 24,
  },
  half: {
    width: '48%',
  },
});
