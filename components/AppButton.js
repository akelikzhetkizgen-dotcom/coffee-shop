import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import COLORS from '../data/colors';

// Коричневая кнопка из макета.
// outline — вариант с рамкой (белый фон, коричневый текст).
export default function AppButton({ title, onPress, outline = false, style }) {
  return (
    <TouchableOpacity
      style={[styles.button, outline && styles.outline, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.text, outline && styles.outlineText]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  outline: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  text: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
  outlineText: {
    color: COLORS.primary,
  },
});
