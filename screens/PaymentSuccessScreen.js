import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';

// Экран 20. Payment Success — оплата прошла успешно
export default function PaymentSuccessScreen({ navigation, route }) {
  const { orderId, total } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <View style={styles.circle}>
          <Ionicons name="checkmark" size={56} color={COLORS.white} />
        </View>
        <Text style={styles.title}>Payment Successful</Text>
        <Text style={styles.text}>
          Your order #{orderId} for $ {total.toFixed(2)} has been placed. Our barista is already making
          your coffee.
        </Text>
      </View>

      <View style={styles.bottom}>
        {/* replace — из доставки кнопка «назад» не вернёт на этот экран */}
        <AppButton title="Track Order" onPress={() => navigation.replace('Delivery')} />
        {/* popToTop — закрыть все экраны и вернуться на главный */}
        <AppButton title="Back to Home" outline onPress={() => navigation.popToTop()} style={styles.second} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  circle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 10,
    borderColor: COLORS.primaryLight,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.dark,
    marginTop: 28,
  },
  text: {
    fontSize: 14,
    color: COLORS.gray,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 10,
  },
  bottom: {
    padding: 24,
  },
  second: {
    marginTop: 12,
  },
});
