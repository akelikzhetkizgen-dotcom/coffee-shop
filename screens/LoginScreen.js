import { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Input from '../components/Input';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';

// Экран 6. Login — демонстрационный вход (подходит любой email и пароль)
export default function LoginScreen({ navigation, shop }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function signIn() {
    // Простая проверка: поля не должны быть пустыми
    if (email === '' || password === '') {
      Alert.alert('Sign In', 'Please enter your email and password.');
      return;
    }
    // Имя берём из email: "anna@mail.com" -> "anna"
    const name = email.split('@')[0];
    shop.setUser({ name: name, email: email, phone: '' });

    // reset — заменяем всю историю экранов на главный экран,
    // чтобы кнопка «назад» не возвращала на вход
    navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Image source={require('../assets/images/login.jpg')} style={styles.image} />

        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>Sign in to order your favorite coffee.</Text>

        <Input
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          keyboardType="email-address"
        />
        <Input
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Your password"
          secureTextEntry
        />

        <TouchableOpacity style={styles.forgot} onPress={() => navigation.navigate('ForgotPassword')}>
          <Text style={styles.link}>Forgot Password?</Text>
        </TouchableOpacity>

        <AppButton title="Sign In" onPress={signIn} />

        <View style={styles.bottomRow}>
          <Text style={styles.bottomText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.link}>Sign Up</Text>
          </TouchableOpacity>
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
    padding: 24,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 16,
    marginBottom: 28,
  },
  title: {
    fontSize: 26,
    fontWeight: '600',
    color: COLORS.dark,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 6,
    marginBottom: 28,
  },
  forgot: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  link: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  bottomText: {
    fontSize: 14,
    color: COLORS.gray,
  },
});
