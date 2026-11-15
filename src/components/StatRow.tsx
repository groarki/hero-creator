import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  label: string;
  base: number;
  added: number;
  onInc: () => void;
  onDec: () => void;
  onSound: () => void;
};

export default function StatRow({ label, base, added, onInc, onDec, onSound }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Pressable style={styles.btn} onPressIn={onSound} onHoverIn={onSound} onPress={onDec}>
        <Text style={styles.btnText}>-</Text>
      </Pressable>
      <Text style={styles.value}>
        {base + added}
      </Text>
      <Pressable style={styles.btn} onPressIn={onSound} onHoverIn={onSound} onPress={onInc}>
        <Text style={styles.btnText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  label: {
    fontFamily: 'Jaro',
    width: 170,
    fontSize: 20,
    color: '#fff',
  },
  btn: {
    width: 36,
    height: 36,
    borderRadius: 6,
    backgroundColor: '#941a1a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontFamily: 'Jaro',
    color: '#fff',
    fontSize: 22,
  },
  value: {
    fontFamily: 'Jaro',
    width: 80,
    textAlign: 'center',
    fontSize: 20,
    color: 'burlywood',
  },
  bonus: {
    fontFamily: 'Jaro',
    fontSize: 14,
    color: '#7CFC00',
  },
});
