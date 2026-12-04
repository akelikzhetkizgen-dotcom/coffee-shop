import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';

// Способы оплаты
const methods = [
  { name: 'Cash', icon: 'cash-outline' },
  { name: 'Credit Card', icon: 'card-outline' },
  { name: 'E-Wallet', icon: 'wallet-outline' },
];

// Экран 19. Payment — демонстрационная оплата (деньги не списываются)
export default function PaymentScreen({ navigation, route, shop }) {
  const [method, setMethod] = useState('Cash');

  const deliveryFee = route.params?.deliveryFee || 0;
  const total = shop.getCartTotal() + deliveryFee;

  function pay() {
    // Сохраняем заказ (корзина очистится)
    const order = shop.placeOrder(deliveryFee, method);
    // replace — экран оплаты заменяется экраном успеха, «назад» сюда не вернёт
    navigation.replace('PaymentSuccess', { orderId: order.id, total: order.total });
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Payment" navigation={navigation} />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Демонстрационная банковская карта */}
        <View style={styles.card}>
          <Text style={styles.cardBank}>Coffee Pay</Text>
          <Text style={styles.cardNumber}>**** **** **** 4242</Text>
          <View style={styles.cardBottom}>
            <Text style={styles.cardText}>{shop.user ? shop.user.name.toUpperCase() : 'GUEST'}</Text>
            <Text style={styles.cardText}>12/28</Text>
          </View>
        </View>

        <Text style={styles.title}>Payment Method</Text>
        {methods.map((item) => (
          <TouchableOpacity
            key={item.name}
            style={[styles.method, method === item.name && styles.methodActive]}
            onPress={() => setMethod(item.name)}
          >
            <Ionicons name={item.icon} size={22} color={COLORS.primary} />
            <Text style={styles.methodText}>{item.name}</Text>
            {/* Кружок-переключатель (radio) */}
            <Ionicons
              name={method === item.name ? 'radio-button-on' : 'radio-button-off'}
              size={22}
              color={method === item.name ? COLORS.primary : COLORS.gray}
            />
          </TouchableOpacity>
        ))}

        <View style={styles.summary}>
          <View style={styles.row}>
            <Text style={styles.label}>Price</Text>
            <Text style={styles.value}>$ {shop.getCartTotal().toFixed(2)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Delivery Fee</Text>
            <Text style={styles.value}>$ {deliveryFee.toFixed(2)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.total}>$ {total.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottom}>
        <AppButton title={'Pay $ ' + total.toFixed(2)} onPress={pay} />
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
  },
  card: {
    height: 180,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    padding: 20,
    justifyContent: 'space-between',
    marginTop: 8,
  },
  cardBank: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  cardNumber: {
    color: COLORS.white,
    fontSize: 20,
    letterSpacing: 2,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardText: {
    color: COLORS.white,
    fontSize: 13,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
    marginTop: 24,
    marginBottom: 12,
  },
  method: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 10,
  },
  methodActive: {
    borderColor: COLORS.primary,
  },
  methodText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.dark,
    marginLeft: 12,
  },
  summary: {
    marginTop: 14,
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
