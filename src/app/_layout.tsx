import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';

import jaroFont from '@/assets/fonts/Jaro.ttf';

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Jaro: jaroFont,
  });

  if (!loaded && !error) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}
