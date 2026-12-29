import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './src/navigation/types';
import { PasseiosProvider } from './src/features/passeios/PasseiosContext';
import { HomeScreen } from './src/features/passeios/screens/HomeScreen';
import { ListaScreen } from './src/features/passeios/screens/ListaScreen';
import { DetalheScreen } from './src/features/passeios/screens/DetalheScreen';
import { FormularioScreen } from './src/features/passeios/screens/FormularioScreen';
import { cores } from './src/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <PasseiosProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: { backgroundColor: cores.primaria },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: '700' },
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'MotoLog' }} />
          <Stack.Screen name="Lista" component={ListaScreen} options={{ title: 'Voltas' }} />
          <Stack.Screen name="Detalhe" component={DetalheScreen} options={{ title: 'Detalhe' }} />
          <Stack.Screen name="Formulario" component={FormularioScreen} options={{ title: 'Volta' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </PasseiosProvider>
  );
}
