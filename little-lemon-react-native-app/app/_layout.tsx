import '../global.css';
import { useEffect } from 'react';
import { Link, SplashScreen, Stack } from 'expo-router';
import { cssInterop } from 'nativewind';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';

// NativeWind styles React Native's own components only; this lets links take classes too.
cssInterop(Link, { className: 'style' });

SplashScreen.preventAutoHideAsync();

const RootLayout = () => {
  const [fontsLoaded, error] = useFonts({
    'MarkaziText-Medium': require('../assets/fonts/MarkaziText-Medium.ttf'),
    'Karla-Regular': require('../assets/fonts/Karla-Regular.ttf'),
  });

  useEffect(() => {
    // If a font fails to load, log it and continue rather than crashing the app.
    if (error) console.error('Failed to load fonts:', error);

    if (fontsLoaded || error) SplashScreen.hideAsync();
  }, [fontsLoaded, error]);

  if (!fontsLoaded && !error) return null;

  return (
    <>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>

      {/* Every screen has a green top, so the clock and battery are always light. */}
      <StatusBar style="light" />
    </>
  );
};

export default RootLayout;
