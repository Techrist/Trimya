import 'react-native-gesture-handler';
import React from 'react';
import { LogBox } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { AppProvider } from '@/contexts/AppContext';
import { I18nProvider } from '@/i18n';
import { RootNavigator } from '@/navigation/RootNavigator';
import { colors } from '@/theme';
import { capturePendingSalonFromUrl } from '@/services/pendingSalon';

// Web : mémorise `?salon=` (lien « Choisir ce salon » de la carte) avant que
// la navigation ne réécrive l'adresse.
void capturePendingSalonFromUrl();

// Silence expected warnings in Expo Go that don't apply to dev/prod builds.
LogBox.ignoreLogs([
  'expo-notifications: Android Push notifications',
  '`expo-notifications` functionality is not fully supported in Expo Go',
]);

const navTheme = {
  ...DefaultTheme,
  dark: true,
  colors: {
    ...DefaultTheme.colors,
    background: colors.bg,
    card: colors.bg,
    text: colors.text,
    border: colors.border,
    primary: colors.primary,
    notification: colors.primary,
  },
};

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.bg }}>
      <SafeAreaProvider>
        <I18nProvider>
          <AppProvider>
            {/* Web : on garde le titre du HTML. Sinon le nom de l'écran
                (« Onboarding ») le remplace, y compris pour Google. */}
            <NavigationContainer theme={navTheme} documentTitle={{ enabled: false }}>
              <RootNavigator />
            </NavigationContainer>
          </AppProvider>
        </I18nProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
