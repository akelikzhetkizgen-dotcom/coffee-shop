import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';

// Экран 9. Verification — ввод кода из письма.
// Это демо, поэтому правильный код всегда 1234.
export default function VerificationScreen({ navigation, route }) {
  const [code, setCode] = useState('');
  const email = route.params.email;

  function verify() {
    if (code === '1234') {
      navigation.navigate('NewPassword');
    } else {
      Alert.alert('Wrong code', 'Please try again. Demo code: 1234');
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Verification" navigation={navigation} />
      <View style={styles.content}>
        <Text style={styles.title}>Enter the code</Text>
        <Text style={styles.subtitle}>
          We sent a 4-digit code to <Text style={styles.email}>{email}</Text>
        </Text>

        {/* Одно поле на 4 цифры; letterSpacing раздвигает цифры */}
        <TextInput
          style={styles.codeInput}
          value={code}
          onChangeText={setCode}
          keyboardType="number-pad"
          maxLength={4}
          placeholder="____"
          placeholderTextColor={COLORS.gray}
        />
        <Text style={styles.hint}>Demo code: 1234</Text>

        <AppButton title="Verify" onPress={verify} />

        <TouchableOpacity
          style={styles.resend}
          onPress={() => Alert.alert('Code sent', 'We sent a new code to ' + email)}
        >
          <Text style={styles.resendText}>Resend code</Text>
        </TouchableOpacity>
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
    marginBottom: 32,
  },
  email: {
    color: COLORS.dark,
    fontWeight: '600',
  },
  codeInput: {
    height: 72,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
    fontSize: 32,
    fontWeight: '600',
    letterSpacing: 24,
    textAlign: 'center',
    color: COLORS.dark,
  },
  hint: {
    fontSize: 12,
    color: COLORS.gray,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 28,
  },
  resend: {
    alignSelf: 'center',
    marginTop: 20,
  },
  resendText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
});
