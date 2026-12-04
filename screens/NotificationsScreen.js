import { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import COLORS from '../data/colors';
import { notifications } from '../data/demoData';

// Экран 23. Notifications — уведомления (вкладка нижней панели)
export default function NotificationsScreen({ navigation }) {
  // Список id прочитанных уведомлений
  const [readIds, setReadIds] = useState([]);

  function markAsRead(id) {
    if (!readIds.includes(id)) {
      setReadIds([...readIds, id]);
    }
  }

  // Отметить все уведомления прочитанными
  function markAll() {
    setReadIds(notifications.map((item) => item.id));
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header
        title="Notifications"
        navigation={navigation}
        showBack={false}
        rightIcon="checkmark-done-outline"
        onRightPress={markAll}
      />

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const isRead = readIds.includes(item.id);
          return (
            <TouchableOpacity style={styles.card} onPress={() => markAsRead(item.id)}>
              <View style={styles.icon}>
                <Ionicons name={item.icon} size={22} color={COLORS.primary} />
              </View>
              <View style={styles.info}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.text}>{item.text}</Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>
              {/* Точка — непрочитанное уведомление */}
              {isRead ? null : <View style={styles.dot} />}
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  list: {
    paddingHorizontal: 24,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.dark,
  },
  text: {
    fontSize: 13,
    color: COLORS.gray,
    marginTop: 4,
    lineHeight: 19,
  },
  time: {
    fontSize: 11,
    color: COLORS.gray,
    marginTop: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginTop: 4,
  },
});
