import { useState } from 'react';
import { View, Text, TouchableOpacity, Switch, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import COLORS from '../data/colors';

// Экран 26. Settings — настройки (переключатели работают только в демо-режиме)
export default function SettingsScreen({ navigation, shop }) {
  const [pushOn, setPushOn] = useState(true);
  const [emailOn, setEmailOn] = useState(false);
  const [locationOn, setLocationOn] = useState(true);

  function logOut() {
    shop.setUser(null);
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Settings" navigation={navigation} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.group}>Notifications</Text>
        <View style={styles.box}>
          <View style={styles.row}>
            <Text style={styles.rowText}>Push notifications</Text>
            <Switch value={pushOn} onValueChange={setPushOn} trackColor={{ true: COLORS.primary }} thumbColor={COLORS.white} />
          </View>
          <View style={styles.row}>
            <Text style={styles.rowText}>Email offers</Text>
            <Switch value={emailOn} onValueChange={setEmailOn} trackColor={{ true: COLORS.primary }} thumbColor={COLORS.white} />
          </View>
          <View style={[styles.row, styles.lastRow]}>
            <Text style={styles.rowText}>Use my location</Text>
            <Switch value={locationOn} onValueChange={setLocationOn} trackColor={{ true: COLORS.primary }} thumbColor={COLORS.white} />
          </View>
        </View>

        <Text style={styles.group}>Account</Text>
        <View style={styles.box}>
          <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('Language')}>
            <Text style={styles.rowText}>Language</Text>
            <View style={styles.rowRight}>
              <Text style={styles.rowValue}>{shop.language}</Text>
              <Ionicons name="chevron-forward" size={18} color={COLORS.gray} />
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.row, styles.lastRow]}
            onPress={() => navigation.navigate('NewPassword', { fromSettings: true })}
          >
            <Text style={styles.rowText}>Change Password</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.gray} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logout} onPress={logOut}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
        <Text style={styles.version}>Coffee Shop · version 1.0.0</Text>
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
  group: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.gray,
    marginTop: 16,
    marginBottom: 8,
  },
  box: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 56,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  rowText: {
    fontSize: 15,
    color: COLORS.dark,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowValue: {
    fontSize: 14,
    color: COLORS.gray,
    marginRight: 6,
  },
  logout: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    alignItems: 'center',
    padding: 16,
    marginTop: 24,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.red,
  },
  version: {
    fontSize: 12,
    color: COLORS.gray,
    textAlign: 'center',
    marginTop: 16,
  },
});
