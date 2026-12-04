import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import COLORS from '../data/colors';

// Пункты меню профиля: текст, иконка и экран, который откроется
const menu = [
  { title: 'Edit Profile', icon: 'person-outline', screen: 'EditProfile' },
  { title: 'Order History', icon: 'receipt-outline', screen: 'OrderHistory' },
  { title: 'My Addresses', icon: 'location-outline', screen: 'Addresses' },
  { title: 'Promotions', icon: 'pricetag-outline', screen: 'Promotions' },
  { title: 'Settings', icon: 'settings-outline', screen: 'Settings' },
  { title: 'Support', icon: 'help-circle-outline', screen: 'Support' },
  { title: 'About Us', icon: 'information-circle-outline', screen: 'About' },
];

// Экран 24. Profile — профиль пользователя (вкладка нижней панели)
export default function ProfileScreen({ navigation, shop }) {
  // Если пользователь не вошёл — показываем «Guest»
  const user = shop.user || { name: 'Guest', email: 'guest@coffee.com' };

  function logOut() {
    shop.setUser(null);
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header title="Profile" navigation={navigation} showBack={false} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.userBox}>
          <Image source={require('../assets/images/user.jpg')} style={styles.avatar} />
          <View style={styles.userInfo}>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.email}>{user.email}</Text>
          </View>
        </View>

        <View style={styles.menu}>
          {menu.map((item) => (
            <TouchableOpacity key={item.title} style={styles.row} onPress={() => navigation.navigate(item.screen)}>
              <Ionicons name={item.icon} size={22} color={COLORS.primary} />
              <Text style={styles.rowText}>{item.title}</Text>
              <Ionicons name="chevron-forward" size={18} color={COLORS.gray} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.logout} onPress={logOut}>
          <Ionicons name="log-out-outline" size={22} color={COLORS.red} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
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
  userBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.headerDark,
    borderRadius: 16,
    padding: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 16,
  },
  userInfo: {
    marginLeft: 14,
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.white,
  },
  email: {
    fontSize: 13,
    color: '#A2A2A2',
    marginTop: 4,
  },
  menu: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginTop: 16,
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  rowText: {
    flex: 1,
    fontSize: 15,
    color: COLORS.dark,
    marginLeft: 14,
  },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.red,
    marginLeft: 14,
  },
});
