import { PermissionResponse, PermissionStatus } from 'expo-camera';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme';
import AppButton from './AppButton';

type Props = {
  permission: PermissionResponse;
  onRequest: () => void;
  onClose: () => void;
};

export default function CameraPermission({ permission, onRequest, onClose }: Props) {
  const denied = permission.status === PermissionStatus.DENIED;

  let message = 'Aby zrobić zdjęcie bohatera, aplikacja potrzebuje dostępu do kamery.';
  if (denied) {
    message = permission.canAskAgain
      ? 'Bez dostępu do kamery nie można zrobić zdjęcia. Możesz spróbować ponownie albo wybrać zdjęcie z galerii.'
      : 'Dostęp do kamery jest zablokowany. Włącz go w ustawieniach telefonu albo wybierz zdjęcie z galerii.';
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{denied ? 'Brak dostępu do kamery' : 'Dostęp do kamery'}</Text>
      <Text style={styles.message}>{message}</Text>
      {permission.canAskAgain ? (
        <AppButton title="Zezwól na dostęp" onPress={onRequest} primary />
      ) : (
        <AppButton title="Otwórz ustawienia" onPress={() => Linking.openSettings()} primary />
      )}
      <AppButton title="Wróć do bohatera" onPress={onClose} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    padding: 24,
    gap: 16,
  },
  title: {
    color: COLORS.text,
    fontFamily: 'Jaro',
    fontSize: 26,
    textAlign: 'center',
  },
  message: {
    color: COLORS.textMuted,
    fontFamily: 'Jaro',
    fontSize: 18,
    lineHeight: 25,
    textAlign: 'center',
  },
});
