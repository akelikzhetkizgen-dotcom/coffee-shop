import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import COLORS from '../data/colors';

// Карточка кофе для сетки из двух колонок (Home, Catalog, Favorites).
// onPress — открыть подробности, onAdd — добавить в корзину.
export default function CoffeeCard({ coffee, onPress, onAdd }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View>
        <Image source={coffee.image} style={styles.image} />
        {/* Рейтинг в правом верхнем углу фото */}
        <View style={styles.rating}>
          <Ionicons name="star" size={10} color={COLORS.star} />
          <Text style={styles.ratingText}>{coffee.rating}</Text>
        </View>
      </View>

      <Text style={styles.name} numberOfLines={1}>{coffee.name}</Text>
      <Text style={styles.subtitle}>{coffee.subtitle}</Text>

      <View style={styles.bottom}>
        <Text style={styles.price}>$ {coffee.price.toFixed(2)}</Text>
        <TouchableOpacity style={styles.addButton} onPress={onAdd}>
          <Ionicons name="add" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 8,
    marginBottom: 16,
    // Мягкая тень
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 128,
    borderRadius: 12,
  },
  rating: {
    position: 'absolute',
    top: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.35)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 16,
  },
  ratingText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 3,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
    marginTop: 10,
    marginHorizontal: 4,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
    marginHorizontal: 4,
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginHorizontal: 4,
    marginBottom: 4,
  },
  price: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.dark,
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
