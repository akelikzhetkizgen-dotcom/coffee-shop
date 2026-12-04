import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import COLORS from '../data/colors';

// Информация о кофейне: иконка + текст
const info = [
  { icon: 'location-outline', text: 'Jl. Sudirman No. 12, Bilzen, Tanjungbalai' },
  { icon: 'time-outline', text: 'Every day, 7:00 – 22:00' },
  { icon: 'call-outline', text: '+62 812 0000 1234' },
  { icon: 'mail-outline', text: 'hello@coffeeshop.demo' },
];

// Экран 30. About Us — информация о кофейне
export default function AboutScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Header title="About Us" navigation={navigation} />
      <ScrollView contentContainerStyle={styles.content}>
        <Image source={require('../assets/images/about.jpg')} style={styles.image} />

        <Text style={styles.title}>Coffee Shop</Text>
        <Text style={styles.text}>
          We opened our small coffee corner in 2020 with one simple idea: every cup should be made
          with care. We roast our beans every week, use fresh local milk and bake our pastries every
          morning.
        </Text>
        <Text style={styles.text}>
          Order in the app and we will bring your coffee hot — or cold — right to your door.
        </Text>

        <View style={styles.box}>
          {info.map((item) => (
            <View key={item.icon} style={styles.row}>
              <Ionicons name={item.icon} size={20} color={COLORS.primary} />
              <Text style={styles.rowText}>{item.text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.dark,
    marginTop: 20,
    marginBottom: 8,
  },
  text: {
    fontSize: 14,
    color: COLORS.gray,
    lineHeight: 22,
    marginBottom: 10,
  },
  box: {
    backgroundColor: COLORS.background,
    borderRadius: 16,
    padding: 16,
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  rowText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.dark,
    marginLeft: 12,
  },
});
