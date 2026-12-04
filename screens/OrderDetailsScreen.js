import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';
import { getPrice } from '../data/coffees';

// Экран 18. Order Details — подробности одного заказа
export default function OrderDetailsScreen({ navigation, route, shop }) {
  // Находим заказ по id из параметров
  const order = shop.orders.find((item) => item.id === route.params.id);
  const isOnTheWay = order.status === 'On the way';

  return (
    <SafeAreaView style={styles.container}>
      <Header title={'Order #' + order.id} navigation={navigation} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.box}>
          <View style={styles.row}>
            <Text style={styles.label}>Date</Text>
            <Text style={styles.value}>{order.date}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Status</Text>
            <Text style={[styles.value, { color: isOnTheWay ? COLORS.primary : COLORS.green }]}>
              {order.status}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Payment</Text>
            <Text style={styles.value}>{order.payment}</Text>
          </View>
        </View>

        <Text style={styles.title}>Items</Text>
        {order.items.map((item) => (
          <View key={item.key} style={styles.item}>
            <Image source={item.coffee.image} style={styles.image} />
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.coffee.name}</Text>
              <Text style={styles.itemSub}>
                Size {item.size} · x{item.qty}
              </Text>
            </View>
            <Text style={styles.itemPrice}>$ {(getPrice(item.coffee, item.size) * item.qty).toFixed(2)}</Text>
          </View>
        ))}

        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.label}>Delivery Fee</Text>
          <Text style={styles.value}>$ {order.deliveryFee.toFixed(2)}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.total}>$ {order.total.toFixed(2)}</Text>
        </View>
      </ScrollView>

      <View style={styles.bottom}>
        {/* Кнопка отслеживания только для заказа в пути */}
        {isOnTheWay ? (
          <AppButton title="Track Order" onPress={() => navigation.navigate('Delivery')} />
        ) : (
          <AppButton title="Need Help?" outline onPress={() => navigation.navigate('Support')} />
        )}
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
  box: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    paddingBottom: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    color: COLORS.gray,
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
    marginTop: 24,
    marginBottom: 12,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  image: {
    width: 54,
    height: 54,
    borderRadius: 12,
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.dark,
  },
  itemSub: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 12,
  },
  totalLabel: {
    fontSize: 16,
    color: COLORS.dark,
  },
  total: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.primary,
  },
  bottom: {
    padding: 24,
    paddingTop: 8,
  },
});
