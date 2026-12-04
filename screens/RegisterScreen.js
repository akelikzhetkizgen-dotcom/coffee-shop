import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Input from '../components/Input';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';

// Экран 7. Register — демонстрационная регистрация
export default function RegisterScreen({ navigation, shop }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  function signUp() {
    // Проверки формы по порядку
    if (name === '' || email === '' || password === '') {
      Alert.alert('Sign Up', 'Please fill in all fields.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Sign Up', 'Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Sign Up', 'Passwords do not match.');
      return;
    }
    // Сохраняем пользователя и открываем главный экран
    shop.setUser({ name: name, email: email, phone: '' });
    navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Sign Up" navigation={navigation} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Create account</Text>
        <Text style={styles.subtitle}>Join us and get your first coffee faster.</Text>

        <Input label="Full Name" value={name} onChangeText={setName} placeholder="Your name" />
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
          placeholder="At least 6 characters"
          secureTextEntry
        />
        <Input
          label="Confirm Password"
          value={confirm}
          onChangeText={setConfirm}
          placeholder="Repeat password"
          secureTextEntry
        />

        <AppButton title="Sign Up" onPress={signUp} style={styles.button} />

        <View style={styles.bottomRow}>
          <Text style={styles.bottomText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.link}>Sign In</Text>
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
    paddingTop: 8,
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
  button: {
    marginTop: 8,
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
  link: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
});
