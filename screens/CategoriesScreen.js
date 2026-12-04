import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import COLORS from '../data/colors';
import coffees, { categories } from '../data/coffees';

// Экран 13. Categories — список категорий
export default function CategoriesScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Header title="Categories" navigation={navigation} />
      <ScrollView contentContainerStyle={styles.content}>
        {/* Отдельная строка «весь каталог» */}
        <TouchableOpacity style={styles.allButton} onPress={() => navigation.navigate('Catalog')}>
          <Ionicons name="grid-outline" size={22} color={COLORS.white} />
          <Text style={styles.allText}>Full Catalog</Text>
          <Text style={styles.allCount}>{coffees.length} drinks</Text>
        </TouchableOpacity>

        {categories.map((name) => {
          // Напитки этой категории: первая картинка + количество
          const items = coffees.filter((coffee) => coffee.category === name);
          return (
            <TouchableOpacity
              key={name}
              style={styles.card}
              onPress={() => navigation.navigate('Catalog', { category: name })}
            >
              <Image source={items[0].image} style={styles.image} />
              <View style={styles.info}>
                <Text style={styles.name}>{name}</Text>
                <Text style={styles.count}>{items.length} drinks</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.gray} />
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  allButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.headerDark,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  allText: {
    flex: 1,
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 12,
  },
  allCount: {
    color: '#A2A2A2',
    fontSize: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 10,
    marginBottom: 12,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 12,
  },
  info: {
    flex: 1,
    marginLeft: 14,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
  },
  count: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
  },
});
