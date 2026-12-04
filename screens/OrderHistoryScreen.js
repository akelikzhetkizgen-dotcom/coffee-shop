import { View, Text, Image, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import COLORS from '../data/colors';

// Экран 17. Order History — список прошлых заказов
export default function OrderHistoryScreen({ navigation, shop }) {
  return (
    <SafeAreaView style={styles.container}>
      <Header title="Order History" navigation={navigation} />

      <FlatList
        data={shop.orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('OrderDetails', { id: item.id })}
          >
            {/* Картинка первого напитка в заказе */}
            <Image source={item.items[0].coffee.image} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.number}>Order #{item.id}</Text>
              <Text style={styles.date}>
                {item.date} · {item.items.length} {item.items.length === 1 ? 'item' : 'items'}
              </Text>
              <Text style={styles.total}>$ {item.total.toFixed(2)}</Text>
            </View>
            <View style={styles.right}>
              {/* Цвет статуса: зелёный — доставлен, коричневый — в пути */}
              <Text style={[styles.status, item.status === 'Delivered' ? styles.delivered : styles.onTheWay]}>
                {item.status}
              </Text>
              <Ionicons name="chevron-forward" size={18} color={COLORS.gray} />
            </View>
          </TouchableOpacity>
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
  list: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  number: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
  },
  date: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
  },
  total: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
    marginTop: 6,
  },
  right: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 60,
  },
  status: {
    fontSize: 11,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
  delivered: {
    color: COLORS.green,
    backgroundColor: '#E6F7EE',
  },
  onTheWay: {
    color: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
});
