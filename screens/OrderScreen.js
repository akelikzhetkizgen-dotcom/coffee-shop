import { useState } from 'react';
import { View, Text, Image, TouchableOpacity, TextInput, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';
import { getPrice } from '../data/coffees';

// Экран 4. Order — оформление заказа
export default function OrderScreen({ navigation, shop }) {
  const [mode, setMode] = useState('Deliver'); // 'Deliver' или 'Pick Up'
  const [showNote, setShowNote] = useState(false); // показать поле заметки
  const [note, setNote] = useState('');

  // Находим выбранный адрес по id
  const address = shop.addresses.find((item) => item.id === shop.selectedAddressId);

  // Доставка стоит $1.0 (вместо $2.0 — скидка), самовывоз бесплатный
  const deliveryFee = mode === 'Deliver' ? 1.0 : 0;
  const price = shop.getCartTotal();
  const total = price + deliveryFee;

  // Если корзина пуста — показываем простое сообщение
  if (shop.cart.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <Header title="Order" navigation={navigation} />
        <View style={styles.empty}>
          <Ionicons name="bag-handle-outline" size={64} color={COLORS.primary} />
          <Text style={styles.emptyTitle}>Your order is empty</Text>
          <Text style={styles.emptyText}>Add a coffee to start your order.</Text>
          <AppButton title="Browse Coffee" onPress={() => navigation.popToTop()} style={styles.emptyButton} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Order" navigation={navigation} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Переключатель Deliver / Pick Up */}
        <View style={styles.switcher}>
          {['Deliver', 'Pick Up'].map((item) => (
            <TouchableOpacity
              key={item}
              style={[styles.switchButton, mode === item && styles.switchActive]}
              onPress={() => setMode(item)}
            >
              <Text style={[styles.switchText, mode === item && styles.switchTextActive]}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Адрес доставки или адрес кофейни */}
        <Text style={styles.sectionTitle}>{mode === 'Deliver' ? 'Delivery Address' : 'Pick Up At'}</Text>
        {mode === 'Deliver' ? (
          <View>
            <Text style={styles.addressTitle}>{address.title}</Text>
            <Text style={styles.addressText}>{address.details}</Text>
            <View style={styles.smallButtons}>
              <TouchableOpacity style={styles.smallButton} onPress={() => navigation.navigate('Addresses')}>
                <Ionicons name="create-outline" size={14} color={COLORS.dark} />
                <Text style={styles.smallButtonText}>Edit Address</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.smallButton} onPress={() => setShowNote(!showNote)}>
                <Ionicons name="document-text-outline" size={14} color={COLORS.dark} />
                <Text style={styles.smallButtonText}>Add Note</Text>
              </TouchableOpacity>
            </View>
            {showNote ? (
              <TextInput
                style={styles.note}
                value={note}
                onChangeText={setNote}
                placeholder="For example: ring the bell twice"
                placeholderTextColor={COLORS.gray}
              />
            ) : null}
          </View>
        ) : (
          <View>
            <Text style={styles.addressTitle}>Coffee Shop</Text>
            <Text style={styles.addressText}>Jl. Sudirman No. 12, Bilzen, Tanjungbalai.</Text>
          </View>
        )}

        <View style={styles.divider} />

        {/* Список напитков в заказе */}
        {shop.cart.map((item) => (
          <View key={item.key} style={styles.item}>
            <Image source={item.coffee.image} style={styles.itemImage} />
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.coffee.name}</Text>
              <Text style={styles.itemSub}>
                {item.coffee.subtitle} · Size {item.size}
              </Text>
            </View>
            {/* Кнопки изменения количества */}
            <TouchableOpacity style={styles.qtyButton} onPress={() => shop.changeQty(item.key, -1)}>
              <Ionicons name="remove" size={16} color={COLORS.dark} />
            </TouchableOpacity>
            <Text style={styles.qty}>{item.qty}</Text>
            <TouchableOpacity style={styles.qtyButton} onPress={() => shop.changeQty(item.key, 1)}>
              <Ionicons name="add" size={16} color={COLORS.dark} />
            </TouchableOpacity>
          </View>
        ))}

        <View style={styles.thickDivider} />

        {/* Скидка */}
        <TouchableOpacity style={styles.discount} onPress={() => navigation.navigate('Promotions')}>
          <Ionicons name="pricetag-outline" size={20} color={COLORS.primary} />
          <Text style={styles.discountText}>1 Discount is Applies</Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.dark} />
        </TouchableOpacity>

        {/* Итоги */}
        <Text style={styles.sectionTitle}>Payment Summary</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Price</Text>
          <Text style={styles.summaryValue}>$ {price.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery Fee</Text>
          <View style={styles.feeRow}>
            {mode === 'Deliver' ? <Text style={styles.oldFee}>$ 2.0</Text> : null}
            <Text style={styles.summaryValue}>$ {deliveryFee.toFixed(1)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Нижняя панель: способ оплаты и кнопка Order */}
      <View style={styles.bottom}>
        <TouchableOpacity style={styles.payRow} onPress={() => navigation.navigate('Payment', { deliveryFee })}>
          <Ionicons name="wallet-outline" size={22} color={COLORS.primary} />
          <View style={styles.payInfo}>
            <Text style={styles.payTitle}>Cash/Wallet</Text>
            <Text style={styles.payTotal}>$ {total.toFixed(2)}</Text>
          </View>
          <Ionicons name="chevron-down" size={20} color={COLORS.dark} />
        </TouchableOpacity>
        <AppButton title="Order" onPress={() => navigation.navigate('Payment', { deliveryFee })} />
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
  switcher: {
    flexDirection: 'row',
    backgroundColor: '#EDEDED',
    borderRadius: 12,
    padding: 4,
    marginTop: 8,
    marginBottom: 24,
  },
  switchButton: {
    flex: 1,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  switchActive: {
    backgroundColor: COLORS.primary,
  },
  switchText: {
    fontSize: 16,
    color: COLORS.dark,
  },
  switchTextActive: {
    color: COLORS.white,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 12,
  },
  addressTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
  },
  addressText: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
  },
  smallButtons: {
    flexDirection: 'row',
    marginTop: 12,
  },
  smallButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  smallButtonText: {
    fontSize: 12,
    color: COLORS.dark,
    marginLeft: 4,
  },
  note: {
    height: 44,
    backgroundColor: COLORS.lightGray,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginTop: 12,
    color: COLORS.dark,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 20,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  itemImage: {
    width: 54,
    height: 54,
    borderRadius: 12,
  },
  itemInfo: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
  },
  itemSub: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
  },
  qtyButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qty: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
    width: 28,
    textAlign: 'center',
  },
  thickDivider: {
    height: 4,
    backgroundColor: COLORS.primaryLight,
    marginHorizontal: -24,
    marginVertical: 16,
  },
  discount: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  discountText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
    marginLeft: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 14,
    color: COLORS.dark,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
  },
  feeRow: {
    flexDirection: 'row',
  },
  oldFee: {
    fontSize: 14,
    color: COLORS.dark,
    textDecorationLine: 'line-through',
    marginRight: 8,
  },
  bottom: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  payRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  payInfo: {
    flex: 1,
    marginLeft: 12,
  },
  payTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
  },
  payTotal: {
    fontSize: 12,
    color: COLORS.primary,
    marginTop: 2,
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
