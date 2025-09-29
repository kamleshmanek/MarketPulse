import { useColorScheme } from '@/hooks/use-color-scheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Drawer } from 'expo-router/drawer';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';
import { DrawerContent } from './components/DrawerContent';

export const unstable_settings = {
  anchor: '(tabs)',
};

const DrawerLayout = () => {
  return (
    <Drawer
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
        drawerStyle: {
          backgroundColor: '#121212',
          width: '70%',
          borderTopRightRadius: 20,
          borderBottomRightRadius: 20,
        },
        // @ts-ignore - sceneContainerStyle is a valid prop but TypeScript types are not up to date
        sceneContainerStyle: {
          backgroundColor: '#000000',
        },
        overlayColor: 'rgba(0, 0, 0, 0.5)',
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          title: 'Home',
        }}
      />
    </Drawer>
  );
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <DrawerLayout />
        <StatusBar style="light" />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
