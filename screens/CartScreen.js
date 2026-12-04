import { View, Text, Image, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';
import { getPrice } from '../data/coffees';

// Экран 16. Cart — корзина (вкладка нижней панели)
export default function CartScreen({ navigation, shop }) {
  const total = shop.getCartTotal();

  if (shop.cart.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <Header title="Cart" navigation={navigation} showBack={false} />
        <View style={styles.empty}>
          <Ionicons name="bag-handle-outline" size={64} color={COLORS.primary} />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptyText}>Press + on any coffee to add it to the cart.</Text>
          <AppButton title="Browse Coffee" onPress={() => navigation.navigate('Home')} style={styles.emptyButton} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header title="Cart" navigation={navigation} showBack={false} />

      <FlatList
        data={shop.cart}
        keyExtractor={(item) => item.key}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={item.coffee.image} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.coffee.name}</Text>
              <Text style={styles.size}>Size {item.size}</Text>
              {/* Цена позиции = цена за размер × количество */}
              <Text style={styles.price}>$ {(getPrice(item.coffee, item.size) * item.qty).toFixed(2)}</Text>
            </View>
            <View style={styles.qtyRow}>
              <TouchableOpacity style={styles.qtyButton} onPress={() => shop.changeQty(item.key, -1)}>
                <Ionicons name={item.qty === 1 ? 'trash-outline' : 'remove'} size={16} color={COLORS.dark} />
              </TouchableOpacity>
              <Text style={styles.qty}>{item.qty}</Text>
              <TouchableOpacity style={styles.qtyButton} onPress={() => shop.changeQty(item.key, 1)}>
                <Ionicons name="add" size={16} color={COLORS.dark} />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Итог и переход к оформлению */}
      <View style={styles.bottom}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.total}>$ {total.toFixed(2)}</Text>
        </View>
        <AppButton title="Checkout" onPress={() => navigation.navigate('Order')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  list: {
    paddingHorizontal: 24,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 10,
    marginBottom: 12,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 12,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
  },
  size: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.primary,
    marginTop: 6,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qtyButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qty: {
    width: 28,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
  },
  bottom: {
    backgroundColor: COLORS.white,
    padding: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 16,
    color: COLORS.gray,
  },
  total: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.dark,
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
  emptyButton: {
    marginTop: 24,
    alignSelf: 'stretch',
  },
});
