import { useState } from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Input from '../components/Input';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';

// Экран 10. New Password — создание нового пароля.
// Открывается после Verification или из Settings (Change Password).
export default function NewPasswordScreen({ navigation, route }) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  // route.params может не быть, поэтому используем ?.
  const fromSettings = route.params?.fromSettings;

  function save() {
    if (password.length < 6) {
      Alert.alert('New Password', 'Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('New Password', 'Passwords do not match.');
      return;
    }
    Alert.alert('Done', 'Your password has been changed.');

    if (fromSettings) {
      navigation.goBack(); // вернуться в настройки
    } else {
      navigation.popTo('Login'); // вернуться ко входу, закрыв экраны восстановления
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="New Password" navigation={navigation} />
      <View style={styles.content}>
        <Text style={styles.title}>Create new password</Text>
        <Text style={styles.subtitle}>Your new password must be different from the old one.</Text>

        <Input
          label="New Password"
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
        <AppButton title="Save Password" onPress={save} style={styles.button} />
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
    marginBottom: 28,
  },
  button: {
    marginTop: 8,
  },
});
