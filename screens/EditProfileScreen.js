import { useState } from 'react';
import { View, Image, ScrollView, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Input from '../components/Input';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';

// Экран 25. Edit Profile — редактирование имени, email и телефона
export default function EditProfileScreen({ navigation, shop }) {
  const user = shop.user || { name: '', email: '', phone: '' };

  // Начальные значения полей — текущие данные пользователя
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);

  function save() {
    if (name === '' || email === '') {
      Alert.alert('Edit Profile', 'Name and email cannot be empty.');
      return;
    }
    shop.setUser({ name: name, email: email, phone: phone });
    navigation.goBack();
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Edit Profile" navigation={navigation} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.avatarBox}>
          <Image source={require('../assets/images/user.jpg')} style={styles.avatar} />
        </View>
        <Input label="Full Name" value={name} onChangeText={setName} placeholder="Your name" />
        <Input
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          keyboardType="email-address"
        />
        <Input label="Phone" value={phone} onChangeText={setPhone} placeholder="+62 812 3456 789" keyboardType="phone-pad" />
        <AppButton title="Save Changes" onPress={save} style={styles.button} />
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
  avatarBox: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 28,
  },
  button: {
    marginTop: 8,
  },
});
