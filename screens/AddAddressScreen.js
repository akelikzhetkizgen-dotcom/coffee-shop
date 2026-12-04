import { useState } from 'react';
import { Alert, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Input from '../components/Input';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';

// Экран 22. Add Address — добавление нового адреса
export default function AddAddressScreen({ navigation, shop }) {
  const [title, setTitle] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');

  function save() {
    if (title === '' || street === '' || city === '') {
      Alert.alert('Add Address', 'Please fill in all fields.');
      return;
    }
    // Date.now() даёт уникальное число — используем как id
    shop.addAddress({
      id: String(Date.now()),
      title: title,
      details: street + ', ' + city,
    });
    navigation.goBack();
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Add Address" navigation={navigation} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Input label="Address Name" value={title} onChangeText={setTitle} placeholder="Home, Work..." />
        <Input label="Street and House" value={street} onChangeText={setStreet} placeholder="Jl. Merdeka No. 15" />
        <Input label="City" value={city} onChangeText={setCity} placeholder="Bilzen, Tanjungbalai" />
        <AppButton title="Save Address" onPress={save} style={styles.button} />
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
  button: {
    marginTop: 8,
  },
});
