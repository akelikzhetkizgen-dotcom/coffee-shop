import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';
import { languages } from '../data/demoData';

// Экран 27. Language — выбор языка (демо: интерфейс остаётся на английском)
export default function LanguageScreen({ navigation, shop }) {
  // Временный выбор; сохраняется только по кнопке Save
  const [selected, setSelected] = useState(shop.language);

  function save() {
    shop.setLanguage(selected);
    navigation.goBack();
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Language" navigation={navigation} />
      <View style={styles.content}>
        {languages.map((name) => (
          <TouchableOpacity
            key={name}
            style={[styles.row, selected === name && styles.rowActive]}
            onPress={() => setSelected(name)}
          >
            <Text style={styles.text}>{name}</Text>
            <Ionicons
              name={selected === name ? 'radio-button-on' : 'radio-button-off'}
              size={22}
              color={selected === name ? COLORS.primary : COLORS.gray}
            />
          </TouchableOpacity>
        ))}
        <Text style={styles.note}>Demo version: the interface stays in English.</Text>
      </View>
      <View style={styles.bottom}>
        <AppButton title="Save" onPress={save} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.white,
    padding: 16,
    marginBottom: 10,
  },
  rowActive: {
    borderColor: COLORS.primary,
  },
  text: {
    fontSize: 15,
    color: COLORS.dark,
  },
  note: {
    fontSize: 12,
    color: COLORS.gray,
    textAlign: 'center',
    marginTop: 8,
  },
  bottom: {
    padding: 24,
  },
});
