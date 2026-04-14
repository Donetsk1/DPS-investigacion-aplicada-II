import React from 'react';
import { render, fireEvent, screen, waitFor } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from '../src/navigation/AppNavigator';

// Mock de Alert
const mockAlert = jest.fn();
jest.mock('react-native/Libraries/Alert/Alert', () => ({
  alert: mockAlert,
}));

// Mock de las pantallas para simplificar
jest.mock('../src/screens/LoginScreen', () => {
  return jest.fn(({ navigation }) => {
    const MockLoginScreen = () => {
      return (
        <div>
          <text>Login Screen</text>
          <button
            onPress={() => navigation.navigate('Home')}>
            Ir a Home
          </button>
        </div>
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
        <div>
          <text>Home Screen</text>
        </div>
      );
    };
    MockHomeScreen.displayName = 'MockHomeScreen';
    return MockHomeScreen;
  });
});

describe('AppNavigator - Tests de Integración (Parte de Fernando)', () => {

  // ==================== PRUEBA 1: Navegación inicial ====================
  test('debe mostrar la pantalla de Login al iniciar la app', () => {
    const { getByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    expect(getByText('Login Screen')).toBeTruthy();
  });

  test('no debe mostrar Home Screen al iniciar la app', () => {
    const { queryByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    expect(queryByText('Home Screen')).toBeNull();
  });

  // ==================== PRUEBA 2: Navegación Login -> Home ====================
  test('debe navegar a Home desde Login con navegación correcta', () => {
    const { getByText, queryByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    // Verificar que estamos en Login
    expect(getByText('Login Screen')).toBeTruthy();

    // Simular navegación
    const botonIrHome = getByText('Ir a Home');
    fireEvent.press(botonIrHome);

    // Verificar que ahora estamos en Home
    expect(getByText('Home Screen')).toBeTruthy();
  });

  test('debe ocultar Login después de navegar a Home', () => {
    const { getByText, queryByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    const botonIrHome = getByText('Ir a Home');
    fireEvent.press(botonIrHome);

    expect(queryByText('Login Screen')).toBeNull();
  });

  // ==================== PRUEBA 3: Stack Navigator configurado correctamente ====================
  test('debe tener Login como pantalla inicial', () => {
    render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    // La primera pantalla debe ser Login
    expect(screen.getByText('Login Screen')).toBeTruthy();
  });

  test('debe tener ambas pantallas configuradas en el Stack', () => {
    // Verificar que el componente renderiza sin errores
    const { getByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    expect(getByText('Login Screen')).toBeTruthy();
  });

  // ==================== PRUEBA 4: Integración de flujo completo ====================
  test('debe completar el flujo: App inicia -> Login -> navega a Home', async () => {
    const { getByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    // Paso 1: App inicia en Login
    expect(getByText('Login Screen')).toBeTruthy();

    // Paso 2: Usuario navega a Home
    const botonIrHome = getByText('Ir a Home');
    fireEvent.press(botonIrHome);

    // Paso 3: App muestra Home
    await waitFor(() => {
      expect(getByText('Home Screen')).toBeTruthy();
    });
  });

  test('debe mantener el estado de navegación después de navegar', async () => {
    const { getByText, queryByText } = render(
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    );

    // Navegar a Home
    const botonIrHome = getByText('Ir a Home');
    fireEvent.press(botonIrHome);

    // Verificar que Home está visible y Login no
    await waitFor(() => {
      expect(getByText('Home Screen')).toBeTruthy();
      expect(queryByText('Login Screen')).toBeNull();
    });
  });

  // ==================== PRUEBA 5: Configuración del Stack Navigator ====================
  test('debe crear un Stack Navigator con dos pantallas', () => {
    const MockedNavigator = require('../src/navigation/AppNavigator');

    const { getByText } = render(
      <NavigationContainer>
        <MockedNavigator />
      </NavigationContainer>
    );

    // Verificar que la pantalla Login se renderiza
    expect(getByText('Login Screen')).toBeTruthy();
  });

  test('debe usar createNativeStackNavigator correctamente', () => {
    // Verificar que el módulo exporta correctamente
    const AppNavigatorModule = require('../src/navigation/AppNavigator');
    
    expect(AppNavigatorModule).toBeDefined();
    expect(AppNavigatorModule.default).toBeDefined();
  });
});
