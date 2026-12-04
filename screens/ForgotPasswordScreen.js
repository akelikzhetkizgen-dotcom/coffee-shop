import { useState } from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import Input from '../components/Input';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';

// Экран 8. Forgot Password — ввод email для восстановления пароля
export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');

  function sendCode() {
    if (email === '') {
      Alert.alert('Forgot Password', 'Please enter your email.');
      return;
    }
    // Передаём email на следующий экран через параметры
    navigation.navigate('Verification', { email: email });
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Forgot Password" navigation={navigation} />
      <View style={styles.content}>
        <View style={styles.iconBox}>
          <Ionicons name="lock-closed-outline" size={36} color={COLORS.primary} />
        </View>
        <Text style={styles.title}>Reset your password</Text>
        <Text style={styles.subtitle}>
          Enter the email you used to sign up. We will send you a 4-digit code.
        </Text>

        <Input
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          keyboardType="email-address"
        />
        <AppButton title="Send Code" onPress={sendCode} style={styles.button} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    padding: 24,
  },
  iconBox: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.dark,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.gray,
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 28,
  },
  button: {
    marginTop: 8,
  },
});
