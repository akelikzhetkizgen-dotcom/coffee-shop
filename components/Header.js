import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import COLORS from '../data/colors';

// Верхняя панель экрана: кнопка «назад», заголовок и иконка справа.
// showBack={false} — для вкладок нижнего меню, где «назад» не нужен.
export default function Header({ title, navigation, showBack = true, rightIcon, rightColor, onRightPress }) {
  return (
    <View style={styles.header}>
      {/* Левая часть: кнопка назад */}
      <TouchableOpacity
        style={styles.side}
        onPress={() => navigation.goBack()}
        disabled={!showBack}
      >
        {showBack ? <Ionicons name="chevron-back" size={24} color={COLORS.dark} /> : null}
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>

      {/* Правая часть: необязательная иконка */}
      <TouchableOpacity style={styles.side} onPress={onRightPress} disabled={!onRightPress}>
        {rightIcon ? (
          <Ionicons name={rightIcon} size={24} color={rightColor || COLORS.dark} />
        ) : null}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 56,
  },
  side: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.dark,
  },
});
