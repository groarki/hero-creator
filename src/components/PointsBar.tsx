import { StyleSheet, Text, View } from 'react-native';

type Props = {
  left: number;
  total: number;
};

function barColor(left: number): string {
  if (left > 5) return '#2ecc71'; 
  if (left > 2) return '#f1c40f'; 
  return '#e74c3c'; 
}

export default function PointsBar({ left, total }: Props) {
  const percent = (left / total) * 100;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Pozostało punktów: {left} / {total}
      </Text>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${percent}%`, backgroundColor: barColor(left) }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '90%',
    marginVertical: 12,
  },
  text: {
    fontFamily: 'Jaro',
    color: '#fff',
    fontSize: 16,
    marginBottom: 4,
  },
  track: {
    height: 18,
    borderRadius: 9,
    backgroundColor: '#555',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});
