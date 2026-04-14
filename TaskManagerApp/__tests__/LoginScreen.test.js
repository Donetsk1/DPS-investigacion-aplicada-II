import React from 'react';
import { render, fireEvent, screen, waitFor } from '@testing-library/react-native';
import LoginScreen from '../src/screens/LoginScreen';

// Mock de Alert
const mockAlert = jest.fn();
jest.mock('react-native/Libraries/Alert/Alert', () => ({
  alert: mockAlert,
}));

// Mock de navegación
const mockNavigate = jest.fn();
const mockNavigation = {
  navigate: mockNavigate,
};

describe('LoginScreen - Tests Unitarios (Parte de Fernando)', () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // ==================== PRUEBA 1: Renderizado inicial ====================
  test('debe renderizar el título de Login', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    expect(screen.getByText('Login')).toBeTruthy();
  });

  test('debe renderizar los campos de email y contraseña', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    expect(screen.getByPlaceholderText('ejemplo@correo.com')).toBeTruthy();
    expect(screen.getByPlaceholderText('Tu contraseña')).toBeTruthy();
  });

  test('debe renderizar el botón de Iniciar sesión', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    expect(screen.getByText('Iniciar sesión')).toBeTruthy();
  });

  test('debe mostrar las credenciales de prueba', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    expect(screen.getByText('Credenciales de prueba:')).toBeTruthy();
    expect(screen.getByText('Email: admin@gmail.com')).toBeTruthy();
    expect(screen.getByText('Contraseña: 1234')).toBeTruthy();
  });

  // ==================== PRUEBA 2: Validación de campos vacíos ====================
  test('debe mostrar error si el email está vacío', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    const botonLogin = screen.getByText('Iniciar sesión');
    fireEvent.press(botonLogin);

    expect(mockAlert).toHaveBeenCalledWith('Error', 'Todos los campos son obligatorios');
  });

  test('debe mostrar error si la contraseña está vacía', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    const inputEmail = screen.getByPlaceholderText('ejemplo@correo.com');
    fireEvent.changeText(inputEmail, 'admin@gmail.com');

    const botonLogin = screen.getByText('Iniciar sesión');
    fireEvent.press(botonLogin);

    expect(mockAlert).toHaveBeenCalledWith('Error', 'Todos los campos son obligatorios');
  });

  test('debe mostrar error si ambos campos están vacíos', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    const botonLogin = screen.getByText('Iniciar sesión');
    fireEvent.press(botonLogin);

    expect(mockAlert).toHaveBeenCalledWith('Error', 'Todos los campos son obligatorios');
  });

  // ==================== PRUEBA 3: Validación de formato de email ====================
  test('debe mostrar error si el email no tiene formato válido', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    const inputEmail = screen.getByPlaceholderText('ejemplo@correo.com');
    fireEvent.changeText(inputEmail, 'correo_invalido');

    const inputPassword = screen.getByPlaceholderText('Tu contraseña');
    fireEvent.changeText(inputPassword, '1234');

    const botonLogin = screen.getByText('Iniciar sesión');
    fireEvent.press(botonLogin);

    expect(mockAlert).toHaveBeenCalledWith('Error', 'El formato del correo electrónico no es válido');
  });

  test('debe mostrar error si el email no tiene @', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    const inputEmail = screen.getByPlaceholderText('ejemplo@correo.com');
    fireEvent.changeText(inputEmail, 'admin@gmail.com');

    // Sin @
    fireEvent.changeText(inputEmail, 'admingmail.com');

    const inputPassword = screen.getByPlaceholderText('Tu contraseña');
    fireEvent.changeText(inputPassword, '1234');

    const botonLogin = screen.getByText('Iniciar sesión');
    fireEvent.press(botonLogin);

    expect(mockAlert).toHaveBeenCalledWith('Error', 'El formato del correo electrónico no es válido');
  });

  test('debe aceptar un email con formato válido', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    const inputEmail = screen.getByPlaceholderText('ejemplo@correo.com');
    fireEvent.changeText(inputEmail, 'usuario@dominio.com');

    expect(inputEmail.props.value).toBe('usuario@dominio.com');
  });

  // ==================== PRUEBA 4: Login correcto ====================
  test('debe navegar a Home con credenciales correctas', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    const inputEmail = screen.getByPlaceholderText('ejemplo@correo.com');
    fireEvent.changeText(inputEmail, 'admin@gmail.com');

    const inputPassword = screen.getByPlaceholderText('Tu contraseña');
    fireEvent.changeText(inputPassword, '1234');

    const botonLogin = screen.getByText('Iniciar sesión');
    fireEvent.press(botonLogin);

    expect(mockNavigate).toHaveBeenCalledWith('Home');
  });

  test('no debe mostrar error al hacer login correctamente', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    const inputEmail = screen.getByPlaceholderText('ejemplo@correo.com');
    fireEvent.changeText(inputEmail, 'admin@gmail.com');

    const inputPassword = screen.getByPlaceholderText('Tu contraseña');
    fireEvent.changeText(inputPassword, '1234');

    const botonLogin = screen.getByText('Iniciar sesión');
    fireEvent.press(botonLogin);

    // El alert de error NO debe haber sido llamado
    expect(mockAlert).not.toHaveBeenCalledWith('Error', 'Credenciales incorrectas');
  });

  // ==================== PRUEBA 5: Login incorrecto ====================
  test('debe mostrar error con credenciales incorrectas', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    const inputEmail = screen.getByPlaceholderText('ejemplo@correo.com');
    fireEvent.changeText(inputEmail, 'wrong@email.com');

    const inputPassword = screen.getByPlaceholderText('Tu contraseña');
    fireEvent.changeText(inputPassword, 'wrongpassword');

    const botonLogin = screen.getByText('Iniciar sesión');
    fireEvent.press(botonLogin);

    expect(mockAlert).toHaveBeenCalledWith('Error', 'Credenciales incorrectas');
  });

  test('debe mostrar error con email correcto pero contraseña incorrecta', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    const inputEmail = screen.getByPlaceholderText('ejemplo@correo.com');
    fireEvent.changeText(inputEmail, 'admin@gmail.com');

    const inputPassword = screen.getByPlaceholderText('Tu contraseña');
    fireEvent.changeText(inputPassword, 'wrongpassword');

    const botonLogin = screen.getByText('Iniciar sesión');
    fireEvent.press(botonLogin);

    expect(mockAlert).toHaveBeenCalledWith('Error', 'Credenciales incorrectas');
  });

  test('debe limpiar el campo contraseña al fallar el login', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    const inputEmail = screen.getByPlaceholderText('ejemplo@correo.com');
    fireEvent.changeText(inputEmail, 'wrong@email.com');

    const inputPassword = screen.getByPlaceholderText('Tu contraseña');
    fireEvent.changeText(inputPassword, 'wrongpassword');

    const botonLogin = screen.getByText('Iniciar sesión');
    fireEvent.press(botonLogin);

    // La contraseña debe estar vacía después del error
    expect(inputPassword.props.value).toBe('');
  });

  test('no debe navegar a Home con credenciales incorrectas', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    const inputEmail = screen.getByPlaceholderText('ejemplo@correo.com');
    fireEvent.changeText(inputEmail, 'wrong@email.com');

    const inputPassword = screen.getByPlaceholderText('Tu contraseña');
    fireEvent.changeText(inputPassword, 'wrongpassword');

    const botonLogin = screen.getByText('Iniciar sesión');
    fireEvent.press(botonLogin);

    expect(mockNavigate).not.toHaveBeenCalled();
  });

  // ==================== PRUEBA 6: Manejo de inputs ====================
  test('debe actualizar el valor del email al escribir', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    const inputEmail = screen.getByPlaceholderText('ejemplo@correo.com');
    fireEvent.changeText(inputEmail, 'test@test.com');

    expect(inputEmail.props.value).toBe('test@test.com');
  });

  test('debe actualizar el valor de la contraseña al escribir', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    const inputPassword = screen.getByPlaceholderText('Tu contraseña');
    fireEvent.changeText(inputPassword, 'mi_contraseña_secreta');

    expect(inputPassword.props.value).toBe('mi_contraseña_secreta');
  });

  test('debe permitir enviar formulario con submitEditing', () => {
    render(<LoginScreen navigation={mockNavigation} />);
    
    const inputEmail = screen.getByPlaceholderText('ejemplo@correo.com');
    fireEvent.changeText(inputEmail, 'admin@gmail.com');

    const inputPassword = screen.getByPlaceholderText('Tu contraseña');
    fireEvent.changeText(inputPassword, '1234');

    // Simular onSubmitEditing (Enter)
    fireEvent(inputPassword, 'submitEditing');

    expect(mockNavigate).toHaveBeenCalledWith('Home');
  });
});
