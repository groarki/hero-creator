import { Image, StyleSheet, View } from 'react-native';
import AppButton from './AppButton';

type Props = {
  uri: string;
  onRetake: () => void;
  onAccept: () => void;
};

export default function PhotoPreview({ uri, onRetake, onAccept }: Props) {
  return (
    <View style={styles.container}>
      <Image
        accessibilityLabel="Podgląd zdjęcia"
        source={{ uri }}
        style={styles.photo}
        resizeMode="contain"
      />
      <View style={styles.controls}>
        <View style={styles.button}>
          <AppButton title="Powtórz" onPress={onRetake} />
        </View>
        <View style={styles.button}>
          <AppButton title="Użyj zdjęcia" onPress={onAccept} primary />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  photo: {
    flex: 1,
  },
  controls: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  button: {
    flex: 1,
  },
});
