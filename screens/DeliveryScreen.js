import { View, Text, Image, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import COLORS from '../data/colors';

// Экран 5. Delivery — отслеживание доставки.
// Карта нарисована обычными View: серый фон, белые дороги и коричневый маршрут.
export default function DeliveryScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      {/* ===== Карта ===== */}
      <View style={styles.map}>
        {/* Горизонтальные дороги */}
        <View style={[styles.roadH, { top: 140 }]} />
        <View style={[styles.roadH, { top: 270 }]} />
        <View style={[styles.roadH, { top: 400 }]} />
        {/* Вертикальные дороги */}
        <View style={[styles.roadV, { left: 70 }]} />
        <View style={[styles.roadV, { left: 200 }]} />
        <View style={[styles.roadV, { left: 310 }]} />

        {/* Названия улиц */}
        <Text style={[styles.street, { top: 126, left: 220 }]}>2nd Ave</Text>
        <Text style={[styles.street, { top: 256, left: 84 }]}>8th Street</Text>
        <Text style={[styles.street, { top: 386, left: 220 }]}>3rd Ave</Text>

        {/* Маршрут курьера: три коричневые линии */}
        <View style={[styles.route, { top: 160, left: 70, width: 4, height: 50 }]} />
        <View style={[styles.route, { top: 160, left: 70, width: 134, height: 4 }]} />
        <View style={[styles.route, { top: 160, left: 200, width: 4, height: 210 }]} />

        {/* Точка назначения и курьер */}
        <Ionicons name="location" size={30} color={COLORS.primary} style={styles.pin} />
        <View style={styles.courierMarker}>
          <Ionicons name="bicycle" size={16} color={COLORS.primary} />
        </View>
      </View>

      {/* Кнопки поверх карты */}
      <View style={[styles.topButtons, { top: insets.top + 12 }]}>
        <TouchableOpacity style={styles.mapButton} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} color={COLORS.dark} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.mapButton}
          onPress={() => Alert.alert('My location', 'Demo: the map is centered on your address.')}
        >
          <Ionicons name="locate-outline" size={22} color={COLORS.dark} />
        </TouchableOpacity>
      </View>

      {/* ===== Нижняя карточка с информацией ===== */}
      <View style={[styles.sheet, { paddingBottom: insets.bottom + 16 }]}>
        <View style={styles.handle} />
        <Text style={styles.time}>10 minutes left</Text>
        <Text style={styles.deliveryTo}>
          Delivery to <Text style={styles.bold}>Jl. Kpg Sutoyo</Text>
        </Text>

        {/* Прогресс доставки: 3 из 4 этапов пройдено */}
        <View style={styles.progress}>
          <View style={[styles.step, styles.stepDone]} />
          <View style={[styles.step, styles.stepDone]} />
          <View style={[styles.step, styles.stepDone]} />
          <View style={styles.step} />
        </View>

        <View style={styles.statusBox}>
          <View style={styles.statusIcon}>
            <Ionicons name="bicycle-outline" size={26} color={COLORS.primary} />
          </View>
          <View style={styles.statusInfo}>
            <Text style={styles.statusTitle}>Delivered your order</Text>
            <Text style={styles.statusText}>
              We will deliver your goods to you in the shortest possible time.
            </Text>
          </View>
        </View>

        {/* Курьер */}
        <View style={styles.courier}>
          <Image source={require('../assets/images/courier.jpg')} style={styles.avatar} />
          <View style={styles.courierInfo}>
            <Text style={styles.courierName}>Brooklyn Simmons</Text>
            <Text style={styles.courierRole}>Personal Courier</Text>
          </View>
          <TouchableOpacity
            style={styles.callButton}
            onPress={() => Alert.alert('Calling courier', 'Demo: calling Brooklyn Simmons...')}
          >
            <Ionicons name="call-outline" size={20} color={COLORS.dark} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDEDED',
  },
  map: {
    flex: 1,
  },
  roadH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 12,
    backgroundColor: COLORS.white,
  },
  roadV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 12,
    backgroundColor: COLORS.white,
  },
  street: {
    position: 'absolute',
    fontSize: 10,
    color: COLORS.gray,
  },
  route: {
    position: 'absolute',
    backgroundColor: COLORS.primary,
    marginLeft: 4,
  },
  pin: {
    position: 'absolute',
    top: 196,
    left: 61,
  },
  courierMarker: {
    position: 'absolute',
    top: 360,
    left: 190,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  topButtons: {
    position: 'absolute',
    left: 24,
    right: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  mapButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  handle: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.border,
    alignSelf: 'center',
    marginBottom: 16,
  },
  time: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
    textAlign: 'center',
  },
  deliveryTo: {
    fontSize: 12,
    color: COLORS.gray,
    textAlign: 'center',
    marginTop: 6,
  },
  bold: {
    fontWeight: '600',
    color: COLORS.dark,
  },
  progress: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 18,
  },
  step: {
    width: '23%',
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.border,
  },
  stepDone: {
    backgroundColor: COLORS.green,
  },
  statusBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 12,
  },
  statusIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusInfo: {
    flex: 1,
    marginLeft: 12,
  },
  statusTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
  },
  statusText: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
    lineHeight: 17,
  },
  courier: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 14,
  },
  courierInfo: {
    flex: 1,
    marginLeft: 12,
  },
  courierName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
  },
  courierRole: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
  },
  callButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
