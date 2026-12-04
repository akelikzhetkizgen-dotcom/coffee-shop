import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';

// Экран 21. Addresses — список адресов, выбор адреса доставки
export default function AddressesScreen({ navigation, shop }) {
  return (
    <SafeAreaView style={styles.container}>
      <Header title="My Addresses" navigation={navigation} />

      <FlatList
        data={shop.addresses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const selected = item.id === shop.selectedAddressId;
          return (
            <TouchableOpacity
              style={[styles.card, selected && styles.cardActive]}
              onPress={() => shop.setSelectedAddressId(item.id)}
            >
              <View style={styles.icon}>
                <Ionicons name="location-outline" size={22} color={COLORS.primary} />
              </View>
              <View style={styles.info}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.details}>{item.details}</Text>
              </View>
              <Ionicons
                name={selected ? 'radio-button-on' : 'radio-button-off'}
                size={22}
                color={selected ? COLORS.primary : COLORS.gray}
              />
            </TouchableOpacity>
          );
        }}
      />

      <View style={styles.bottom}>
        <AppButton title="Add New Address" outline onPress={() => navigation.navigate('AddAddress')} />
        <AppButton title="Done" onPress={() => navigation.goBack()} style={styles.second} />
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
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.white,
    padding: 14,
    marginBottom: 12,
  },
  cardActive: {
    borderColor: COLORS.primary,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginHorizontal: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.dark,
  },
  details: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 4,
  },
  bottom: {
    padding: 24,
    paddingTop: 8,
  },
  second: {
    marginTop: 12,
  },
});
