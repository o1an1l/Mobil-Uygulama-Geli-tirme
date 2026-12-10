
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import GamesScreen from './src/screens/GamesScreen';
import GameDetailScreen from './src/screens/GameDetailScreen';

import colors from './src/constants/colors';

// Ekranlar arasındaki geçişleri yönetiyoruz.
const Stack = createNativeStackNavigator();

// Uygulamanın başlangıç noktası.
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.surface,
          },
          headerTintColor: colors.text,
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen
          name="Games"
          component={GamesScreen}
          options={{ title: 'FreeShot' }}
        />

        <Stack.Screen
          name="GameDetail"
          component={GameDetailScreen}
          options={{ title: 'Oyun Detayı' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
