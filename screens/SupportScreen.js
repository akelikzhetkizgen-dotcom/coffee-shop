import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import AppButton from '../components/AppButton';
import COLORS from '../data/colors';
import { faq } from '../data/demoData';

// Экран 29. Support — частые вопросы и форма сообщения
export default function SupportScreen({ navigation }) {
  const [openIndex, setOpenIndex] = useState(-1); // какой вопрос раскрыт (-1 — никакой)
  const [message, setMessage] = useState('');

  // Нажали на открытый вопрос — закрываем, на другой — открываем
  function toggle(index) {
    if (openIndex === index) {
      setOpenIndex(-1);
    } else {
      setOpenIndex(index);
    }
  }

  function send() {
    if (message === '') {
      Alert.alert('Support', 'Please write your message.');
      return;
    }
    Alert.alert('Message sent', 'We will answer you within 24 hours.');
    setMessage('');
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Support" navigation={navigation} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Быстрая связь */}
        <View style={styles.contacts}>
          <TouchableOpacity style={styles.contact} onPress={() => Alert.alert('Call us', '+62 812 0000 1234')}>
            <Ionicons name="call-outline" size={22} color={COLORS.primary} />
            <Text style={styles.contactText}>Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.contact} onPress={() => Alert.alert('Email us', 'hello@coffeeshop.demo')}>
            <Ionicons name="mail-outline" size={22} color={COLORS.primary} />
            <Text style={styles.contactText}>Email</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>FAQ</Text>
        {faq.map((item, index) => (
          <TouchableOpacity key={item.question} style={styles.question} onPress={() => toggle(index)}>
            <View style={styles.questionRow}>
              <Text style={styles.questionText}>{item.question}</Text>
              <Ionicons name={openIndex === index ? 'chevron-up' : 'chevron-down'} size={18} color={COLORS.gray} />
            </View>
            {openIndex === index ? <Text style={styles.answer}>{item.answer}</Text> : null}
          </TouchableOpacity>
        ))}

        <Text style={styles.title}>Write to us</Text>
        <TextInput
          style={styles.input}
          value={message}
          onChangeText={setMessage}
          placeholder="Describe your problem..."
          placeholderTextColor={COLORS.gray}
          multiline
        />
        <AppButton title="Send Message" onPress={send} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  contacts: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  contact: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingVertical: 16,
  },
  contactText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.dark,
    marginLeft: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
    marginTop: 24,
    marginBottom: 12,
  },
  question: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
  },
  questionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  questionText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.dark,
    marginRight: 8,
  },
  answer: {
    fontSize: 13,
    color: COLORS.gray,
    lineHeight: 20,
    marginTop: 8,
  },
  input: {
    height: 120,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    fontSize: 14,
    color: COLORS.dark,
    textAlignVertical: 'top',
    marginBottom: 16,
  },
});
