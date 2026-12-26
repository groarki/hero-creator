import Ionicons from '@expo/vector-icons/Ionicons';
import { CameraType, CameraView } from 'expo-camera';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme';

type Props = {
  onShot: (uri: string) => void;
  onClose: () => void;
};

export default function CameraShooter({ onShot, onClose }: Props) {
  const cameraRef = useRef<CameraView>(null);
  const [facing, setFacing] = useState<CameraType>('front');
  // Not reset when the camera is flipped: iOS reports readiness only once per mounted view.
  const [ready, setReady] = useState(false);
  const [taking, setTaking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canShoot = ready && !taking;

  async function takePhoto() {
    if (!cameraRef.current || !canShoot) return;
    setTaking(true);
    setError(null);
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
      onShot(photo.uri);
    } catch (e) {
      console.warn('Could not take a photo:', e);
      setError('Nie udało się zrobić zdjęcia. Spróbuj ponownie.');
      setTaking(false);
    }
  }

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing={facing}
        mirror
        onCameraReady={() => {
          setReady(true);
          setError(null);
        }}
        onMountError={({ message }) => {
          console.warn('Camera error:', message);
          setReady(false);
          setError('Nie udało się uruchomić kamery. Wróć i wybierz zdjęcie z galerii.');
        }}
      />

      {error && <Text style={styles.error}>{error}</Text>}

      <View style={styles.controls}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Zamknij aparat"
          disabled={taking}
          onPress={onClose}
          style={({ pressed }) => [styles.icon, (pressed || taking) && styles.dimmed]}
        >
          <Ionicons name="close" size={32} color="#ffffff" />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Zrób zdjęcie"
          accessibilityState={{ disabled: !canShoot }}
          disabled={!canShoot}
          onPress={takePhoto}
          style={({ pressed }) => [styles.shutter, (pressed || !canShoot) && styles.dimmed]}
        >
          <View style={styles.shutterInner} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={facing === 'front' ? 'Włącz tylną kamerę' : 'Włącz przednią kamerę'}
          disabled={taking}
          onPress={() => setFacing((current) => (current === 'front' ? 'back' : 'front'))}
          style={({ pressed }) => [styles.icon, (pressed || taking) && styles.dimmed]}
        >
          <Ionicons name="camera-reverse-outline" size={32} color="#ffffff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  error: {
    paddingHorizontal: 16,
    paddingTop: 12,
    color: COLORS.error,
    fontSize: 15,
    textAlign: 'center',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    paddingVertical: 20,
    backgroundColor: '#000000',
  },
  icon: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#ffffff',
  },
  dimmed: {
    opacity: 0.4,
  },
});
