import { View, Text, Image, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useIsFocused } from '@react-navigation/native';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';

// Номера полосок затемнения: 1, 2, ... 15
const fadeSteps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

// Экран 1. Onboarding — приветствие на чёрном фоне
export default function OnboardingScreen({ navigation }) {
  // Светлый статус-бар показываем только пока этот экран открыт
  const isFocused = useIsFocused();

  return (
    <View style={styles.container}>
      {isFocused ? <StatusBar style="light" /> : null}

      {/* Фото кофе в верхней части экрана */}
      <Image source={require('../assets/images/onboarding.jpg')} style={styles.image} />

      {/* 15 тонких чёрных полосок, каждая темнее предыдущей
          (opacity от 1/15 до 1) — получается плавный переход фото в чёрный фон */}
      <View style={styles.fade}>
        {fadeSteps.map((step) => (
          <View key={step} style={[styles.fadeLine, { opacity: step / fadeSteps.length }]} />
        ))}
      </View>

      {/* Текст и кнопка внизу */}
      <View style={styles.content}>
        <Text style={styles.title}>Fall in Love with Coffee in Blissful Delight!</Text>
        <Text style={styles.subtitle}>
          Welcome to our cozy coffee corner, where every cup is a delightful for you.
        </Text>
        <AppButton title="Get Started" onPress={() => navigation.navigate('Login')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  image: {
    width: '100%',
    height: '72%',
  },
  fade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: '28%', // полосы заканчиваются ровно на нижнем краю фото (100% - 72%)
  },
  fadeLine: {
    height: 10,
    backgroundColor: COLORS.black,
  },
  content: {
    position: 'absolute',
    left: 24,
    right: 24,
    bottom: 48,
  },
  title: {
    color: COLORS.white,
    fontSize: 32,
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 46,
  },
  subtitle: {
    color: '#A2A2A2',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 32,
  },
});
