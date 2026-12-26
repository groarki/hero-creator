import { useCameraPermissions } from 'expo-camera';
import { useEffect, useState } from 'react';
import { ActivityIndicator, AppState, BackHandler, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme';
import CameraPermission from './CameraPermission';
import CameraShooter from './CameraShooter';
import PhotoPreview from './PhotoPreview';

type Props = {
  onClose: () => void;
  onPhoto: (uri: string) => void;
};

export default function CameraScreen({ onClose, onPhoto }: Props) {
  const [permission, requestPermission, refreshPermission] = useCameraPermissions();
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  // The user may have changed the permission in the system settings and come back.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') refreshPermission();
    });
    return () => subscription.remove();
  }, [refreshPermission]);

  // Android back button: from the preview to the camera, from the camera to the hero.
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (photoUri) setPhotoUri(null);
      else onClose();
      return true;
    });
    return () => subscription.remove();
  }, [photoUri, onClose]);

  if (!permission) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={COLORS.accent} />
        <Text style={styles.text}>Sprawdzanie dostępu do kamery…</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <CameraPermission permission={permission} onRequest={requestPermission} onClose={onClose} />
    );
  }

  if (photoUri) {
    return (
      <PhotoPreview
        uri={photoUri}
        onRetake={() => setPhotoUri(null)}
        onAccept={() => onPhoto(photoUri)}
      />
    );
  }

  return <CameraShooter onShot={setPhotoUri} onClose={onClose} />;
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  text: {
    color: COLORS.textMuted,
    fontFamily: 'Jaro',
    fontSize: 16,
  },
});
