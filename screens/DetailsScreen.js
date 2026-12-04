import { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';
import coffees, { sizes, getPrice } from '../data/coffees';

// Экран 3. Coffee Details — информация о напитке
export default function DetailsScreen({ navigation, route, shop }) {
  // id напитка пришёл с предыдущего экрана: navigate('Details', { id })
  const coffee = coffees.find((item) => item.id === route.params.id);

  const [size, setSize] = useState('M'); // выбранный размер
  const [showMore, setShowMore] = useState(false); // показать полное описание

  const isFavorite = shop.favorites.includes(coffee.id);
  const price = getPrice(coffee, size);

  // Кнопка Buy Now: добавляем в корзину и переходим к оформлению
  function buyNow() {
    shop.addToCart(coffee, size, 1);
    navigation.navigate('Order');
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header
        title="Detail"
        navigation={navigation}
        rightIcon={isFavorite ? 'heart' : 'heart-outline'}
        rightColor={isFavorite ? COLORS.primary : COLORS.dark}
        onRightPress={() => shop.toggleFavorite(coffee.id)}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Image source={coffee.image} style={styles.image} />

        {/* Название и маленькие иконки особенностей */}
        <View style={styles.titleRow}>
          <View>
            <Text style={styles.name}>{coffee.name}</Text>
            <Text style={styles.type}>Ice/Hot</Text>
          </View>
          <View style={styles.features}>
            <View style={styles.feature}>
              <Ionicons name="bicycle-outline" size={20} color={COLORS.primary} />
            </View>
            <View style={styles.feature}>
              <Ionicons name="cafe-outline" size={20} color={COLORS.primary} />
            </View>
            <View style={styles.feature}>
              <Ionicons name="water-outline" size={20} color={COLORS.primary} />
            </View>
          </View>
        </View>

        <View style={styles.ratingRow}>
          <Ionicons name="star" size={18} color={COLORS.star} />
          <Text style={styles.rating}>{coffee.rating}</Text>
          <Text style={styles.reviews}>({coffee.reviews})</Text>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Description</Text>
        {/* numberOfLines обрезает текст до 3 строк, пока не нажали Read More */}
        <Text style={styles.description} numberOfLines={showMore ? undefined : 3}>
          {coffee.description}
        </Text>
        <TouchableOpacity onPress={() => setShowMore(!showMore)}>
          <Text style={styles.readMore}>{showMore ? 'Read Less' : 'Read More'}</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Size</Text>
        <View style={styles.sizes}>
          {sizes.map((item) => (
            <TouchableOpacity
              key={item}
              style={[styles.size, size === item && styles.sizeActive]}
              onPress={() => setSize(item)}
            >
              <Text style={[styles.sizeText, size === item && styles.sizeTextActive]}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Нижняя панель: цена и кнопка */}
      <View style={styles.bottom}>
        <View>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.price}>$ {price.toFixed(2)}</Text>
        </View>
        <AppButton title="Buy Now" onPress={buyNow} style={styles.buyButton} />
      </View>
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
  image: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    marginTop: 8,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 16,
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.dark,
  },
  type: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
  },
  features: {
    flexDirection: 'row',
  },
  feature: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  rating: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
    marginLeft: 4,
  },
  reviews: {
    fontSize: 12,
    color: COLORS.gray,
    marginLeft: 4,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: COLORS.gray,
    lineHeight: 22,
  },
  readMore: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
    marginTop: 4,
    marginBottom: 20,
  },
  sizes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  size: {
    width: '30%',
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sizeActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  sizeText: {
    fontSize: 14,
    color: COLORS.dark,
  },
  sizeTextActive: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  priceLabel: {
    fontSize: 14,
    color: COLORS.gray,
  },
  price: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.primary,
    marginTop: 4,
  },
  buyButton: {
    flex: 1,
    marginLeft: 32,
  },
});
