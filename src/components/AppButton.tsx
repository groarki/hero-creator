import { Pressable, StyleSheet, Text } from 'react-native';
import { COLORS } from '../theme';

type Props = {
  title: string;
  onPress: () => void;
  primary?: boolean;
  disabled?: boolean;
};

export default function AppButton({ title, onPress, primary = false, disabled = false }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        primary && styles.primary,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={[styles.title, primary && styles.primaryTitle]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  primary: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accent,
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.4,
  },
  title: {
    color: COLORS.text,
    fontFamily: 'Jaro',
    fontSize: 18,
    textAlign: 'center',
  },
  primaryTitle: {
    color: COLORS.onAccent,
  },
});
