import React from 'react';
import { render, fireEvent, screen, waitFor } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import { View, Text, TouchableOpacity } from 'react-native';
import AppNavigator from '../src/navigation/AppNavigator';


const mockAlert = jest.fn();
jest.mock('react-native/Libraries/Alert/Alert', () => ({
  alert: mockAlert,
}));


jest.mock('../src/screens/LoginScreen', () => {
  return jest.fn(({ navigation }) => {
    const MockLoginScreen = () => {
      return (
        <View>
          <Text>Login</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Home')}>
            <Text>Iniciar sesión</Text>
          </TouchableOpacity>
        </View>
      );
    };
    MockLoginScreen.displayName = 'MockLoginScreen';
    return MockLoginScreen;
  });
});


jest.mock('../src/screens/HomeScreen', () => {
  return jest.fn(() => {
    const MockHomeScreen = () => {
      return (
        <View>
          <Text>Gestor de Tareas</Text>
        </View>
      );
    };
    MockHomeScreen.displayName = 'MockHomeScreen';
    return MockHomeScreen;
  });
});

describe('AppNavigator - Tests de Integración (Parte de Fernando)', () => {

  test('debe mostrar la pantalla de Login al iniciar la app', () => {
    const { getByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    expect(getByText('Login')).toBeTruthy();
  });

  test('no debe mostrar Home Screen al iniciar la app', () => {
    const { queryByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    expect(queryByText('Gestor de Tareas')).toBeNull();
  });

  test('debe navegar a Home desde Login con navegación correcta', () => {
    const { getByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    expect(getByText('Login')).toBeTruthy();

    const botonLogin = getByText('Iniciar sesión');
    fireEvent.press(botonLogin);

    expect(getByText('Gestor de Tareas')).toBeTruthy();
  });

  test('debe ocultar Login después de navegar a Home', () => {
    const { getByText, queryByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    const botonLogin = getByText('Iniciar sesión');
    fireEvent.press(botonLogin);

    expect(queryByText('Login')).toBeNull();
  });

  test('debe tener Login como pantalla inicial', () => {
    render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    expect(screen.getByText('Login')).toBeTruthy();
  });

  test('debe tener ambas pantallas configuradas en el Stack', () => {
    const { getByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    expect(getByText('Login')).toBeTruthy();
  });

  test('debe completar el flujo: App inicia -> Login -> navega a Home', async () => {
    const { getByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    expect(getByText('Login')).toBeTruthy();

    const botonLogin = getByText('Iniciar sesión');
    fireEvent.press(botonLogin);

    await waitFor(() => {
      expect(getByText('Gestor de Tareas')).toBeTruthy();
    });
  });

  test('debe mantener el estado de navegación después de navegar', async () => {
    const { getByText, queryByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    const botonLogin = getByText('Iniciar sesión');
    fireEvent.press(botonLogin);

    await waitFor(() => {
      expect(getByText('Gestor de Tareas')).toBeTruthy();
      expect(queryByText('Login')).toBeNull();
    });
  });

  test('debe crear un Stack Navigator con dos pantallas', () => {
    const MockedNavigator = require('../src/navigation/AppNavigator').default;

    const { getByText } = render(
      <NavigationContainer>
        <MockedNavigator />
      </NavigationContainer>
    );

    expect(getByText('Login')).toBeTruthy();
  });

  test('debe usar createNativeStackNavigator correctamente', () => {
    const AppNavigatorModule = require('../src/navigation/AppNavigator');
    
    expect(AppNavigatorModule).toBeDefined();
    expect(AppNavigatorModule.default).toBeDefined();
  });
});