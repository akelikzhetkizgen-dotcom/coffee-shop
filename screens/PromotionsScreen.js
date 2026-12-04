import { View, Text, Image, TouchableOpacity, FlatList, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import COLORS from '../data/colors';
import { promotions } from '../data/demoData';

// Экран 28. Promotions — список акций с промокодами
export default function PromotionsScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Header title="Promotions" navigation={navigation} />
      <FlatList
        data={promotions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.text}>{item.text}</Text>
              <View style={styles.bottomRow}>
                <Text style={styles.code}>{item.code}</Text>
                <TouchableOpacity
                  style={styles.useButton}
                  onPress={() => Alert.alert('Promo code saved', item.code + ' will be applied to your next order.')}
                >
                  <Text style={styles.useText}>Use Code</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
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
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
  },
  image: {
    width: '100%',
    height: 130,
  },
  info: {
    padding: 16,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.dark,
  },
  text: {
    fontSize: 13,
    color: COLORS.gray,
    marginTop: 4,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
  },
  code: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    overflow: 'hidden',
    letterSpacing: 1,
  },
  useButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  useText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },
});
