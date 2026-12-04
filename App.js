import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import COLORS from './data/colors';
import { getPrice } from './data/coffees';
import { demoAddresses, demoOrders } from './data/demoData';

// Импорт всех 30 экранов
import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import DetailsScreen from './screens/DetailsScreen';
import OrderScreen from './screens/OrderScreen';
import DeliveryScreen from './screens/DeliveryScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';
import VerificationScreen from './screens/VerificationScreen';
import NewPasswordScreen from './screens/NewPasswordScreen';
import CatalogScreen from './screens/CatalogScreen';
import SearchScreen from './screens/SearchScreen';
import CategoriesScreen from './screens/CategoriesScreen';
import FilterScreen from './screens/FilterScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import CartScreen from './screens/CartScreen';
import OrderHistoryScreen from './screens/OrderHistoryScreen';
import OrderDetailsScreen from './screens/OrderDetailsScreen';
import PaymentScreen from './screens/PaymentScreen';
import PaymentSuccessScreen from './screens/PaymentSuccessScreen';
import AddressesScreen from './screens/AddressesScreen';
import AddAddressScreen from './screens/AddAddressScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import ProfileScreen from './screens/ProfileScreen';
import EditProfileScreen from './screens/EditProfileScreen';
import SettingsScreen from './screens/SettingsScreen';
import LanguageScreen from './screens/LanguageScreen';
import PromotionsScreen from './screens/PromotionsScreen';
import SupportScreen from './screens/SupportScreen';
import AboutScreen from './screens/AboutScreen';

// Stack — экраны открываются «стопкой» один поверх другого (есть кнопка назад)
const Stack = createNativeStackNavigator();
// Tab — нижняя панель навигации
const Tab = createBottomTabNavigator();

// Иконки для вкладок нижней панели
const tabIcons = {
  Home: 'home',
  Favorites: 'heart',
  Cart: 'bag-handle',
  Notifications: 'notifications',
  Profile: 'person',
};

// Нижняя панель с пятью вкладками.
// shop — общие данные приложения (корзина, избранное и т.д.), которые передаём экранам.
function MainTabs({ shop }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: '#A2A2A2',
        tabBarStyle: styles.tabBar,
        // Иконка вкладки: заполненная, если вкладка активна, и контурная — если нет
        tabBarIcon: ({ color, focused }) => (
          <View style={styles.tabIcon}>
            <Ionicons
              name={focused ? tabIcons[route.name] : tabIcons[route.name] + '-outline'}
              size={24}
              color={color}
            />
            {/* Маленькая полоска под активной иконкой, как на макете */}
            {focused ? <View style={styles.tabDot} /> : null}
          </View>
        ),
      })}
    >
      <Tab.Screen name="Home">
        {(props) => <HomeScreen {...props} shop={shop} />}
      </Tab.Screen>
      <Tab.Screen name="Favorites">
        {(props) => <FavoritesScreen {...props} shop={shop} />}
      </Tab.Screen>
      <Tab.Screen
        name="Cart"
        options={{
          // Цифра на иконке корзины — сколько позиций в корзине
          tabBarBadge: shop.cart.length > 0 ? shop.cart.length : undefined,
          tabBarBadgeStyle: { backgroundColor: COLORS.primary },
        }}
      >
        {(props) => <CartScreen {...props} shop={shop} />}
      </Tab.Screen>
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
      <Tab.Screen name="Profile">
        {(props) => <ProfileScreen {...props} shop={shop} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  // ===== Общее состояние приложения (useState) =====
  const [user, setUser] = useState(null); // вошедший пользователь
  const [cart, setCart] = useState([]); // корзина
  const [favorites, setFavorites] = useState([]); // id избранных напитков
  const [orders, setOrders] = useState(demoOrders); // история заказов
  const [addresses, setAddresses] = useState(demoAddresses); // адреса доставки
  const [selectedAddressId, setSelectedAddressId] = useState('1'); // выбранный адрес
  const [language, setLanguage] = useState('English'); // выбранный язык

  // Добавить кофе в корзину
  function addToCart(coffee, size, qty) {
    // key — уникальный ключ позиции: id напитка + размер (например "1-M")
    const key = coffee.id + '-' + size;
    const found = cart.find((item) => item.key === key);

    if (found) {
      // Такой напиток уже есть — просто увеличиваем количество
      setCart(cart.map((item) => (item.key === key ? { ...item, qty: item.qty + qty } : item)));
    } else {
      // Такой позиции ещё нет — добавляем её в конец массива
      setCart([...cart, { key, coffee, size, qty }]);
    }
  }

  // Изменить количество: change = +1 или -1. Если стало 0 — позиция удаляется.
  function changeQty(key, change) {
    const updated = cart.map((item) => (item.key === key ? { ...item, qty: item.qty + change } : item));
    setCart(updated.filter((item) => item.qty > 0));
  }

  // Сумма корзины без доставки
  function getCartTotal() {
    let total = 0;
    cart.forEach((item) => {
      total = total + getPrice(item.coffee, item.size) * item.qty;
    });
    return total;
  }

  // Добавить или убрать напиток из избранного
  function toggleFavorite(id) {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  }

  // Оформить заказ: сохраняем его в историю и очищаем корзину
  function placeOrder(deliveryFee, payment) {
    const newOrder = {
      id: String(1001 + orders.length),
      date: 'Today',
      status: 'On the way',
      payment: payment,
      items: cart,
      deliveryFee: deliveryFee,
      total: getCartTotal() + deliveryFee,
    };
    setOrders([newOrder, ...orders]);
    setCart([]);
    return newOrder;
  }

  // Добавить новый адрес и сразу сделать его выбранным
  function addAddress(address) {
    setAddresses([...addresses, address]);
    setSelectedAddressId(address.id);
  }

  // Собираем всё в один объект shop, чтобы передавать экранам одним свойством
  const shop = {
    user,
    setUser,
    cart,
    addToCart,
    changeQty,
    getCartTotal,
    favorites,
    toggleFavorite,
    orders,
    placeOrder,
    addresses,
    addAddress,
    selectedAddressId,
    setSelectedAddressId,
    language,
    setLanguage,
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        {/* headerShown: false — стандартную шапку скрываем, у нас своя (components/Header.js) */}
        <Stack.Navigator initialRouteName="Onboarding" screenOptions={{ headerShown: false }}>
          {/* Экраны, которым не нужны общие данные, подключаются через component */}
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
          <Stack.Screen name="Verification" component={VerificationScreen} />
          <Stack.Screen name="NewPassword" component={NewPasswordScreen} />
          <Stack.Screen name="Search" component={SearchScreen} />
          <Stack.Screen name="Categories" component={CategoriesScreen} />
          <Stack.Screen name="Filter" component={FilterScreen} />
          <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} />
          <Stack.Screen name="Delivery" component={DeliveryScreen} />
          <Stack.Screen name="Promotions" component={PromotionsScreen} />
          <Stack.Screen name="Support" component={SupportScreen} />
          <Stack.Screen name="About" component={AboutScreen} />

          {/* Экраны, которым нужен shop, получают его через функцию (props) => ... */}
          <Stack.Screen name="Login">
            {(props) => <LoginScreen {...props} shop={shop} />}
          </Stack.Screen>
          <Stack.Screen name="Register">
            {(props) => <RegisterScreen {...props} shop={shop} />}
          </Stack.Screen>
          <Stack.Screen name="Main">
            {(props) => <MainTabs {...props} shop={shop} />}
          </Stack.Screen>
          <Stack.Screen name="Details">
            {(props) => <DetailsScreen {...props} shop={shop} />}
          </Stack.Screen>
          <Stack.Screen name="Order">
            {(props) => <OrderScreen {...props} shop={shop} />}
          </Stack.Screen>
          <Stack.Screen name="Catalog">
            {(props) => <CatalogScreen {...props} shop={shop} />}
          </Stack.Screen>
          <Stack.Screen name="OrderHistory">
            {(props) => <OrderHistoryScreen {...props} shop={shop} />}
          </Stack.Screen>
          <Stack.Screen name="OrderDetails">
            {(props) => <OrderDetailsScreen {...props} shop={shop} />}
          </Stack.Screen>
          <Stack.Screen name="Payment">
            {(props) => <PaymentScreen {...props} shop={shop} />}
          </Stack.Screen>
          <Stack.Screen name="Addresses">
            {(props) => <AddressesScreen {...props} shop={shop} />}
          </Stack.Screen>
          <Stack.Screen name="AddAddress">
            {(props) => <AddAddressScreen {...props} shop={shop} />}
          </Stack.Screen>
          <Stack.Screen name="EditProfile">
            {(props) => <EditProfileScreen {...props} shop={shop} />}
          </Stack.Screen>
          <Stack.Screen name="Settings">
            {(props) => <SettingsScreen {...props} shop={shop} />}
          </Stack.Screen>
          <Stack.Screen name="Language">
            {(props) => <LanguageScreen {...props} shop={shop} />}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: COLORS.white,
    borderTopWidth: 0,
    paddingTop: 8,
    // Тень над нижней панелью
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 10,
  },
  tabIcon: {
    alignItems: 'center',
    width: 40,
  },
  tabDot: {
    width: 10,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
    marginTop: 4,
  },
});
