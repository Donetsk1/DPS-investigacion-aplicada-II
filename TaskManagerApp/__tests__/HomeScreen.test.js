import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react-native';
import { Alert } from 'react-native';
import HomeScreen from '../src/screens/HomeScreen';

// Mock de Alert
jest.spyOn(Alert, 'alert');

describe('HomeScreen - Tests Unitarios (Parte de Fernando)', () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // ==================== PRUEBA 1: Renderizado inicial ====================
  test('debe renderizar el título del gestor de tareas', () => {
    render(<HomeScreen />);
    expect(screen.getByText('Gestor de Tareas')).toBeTruthy();
  });

  test('debe mostrar mensaje cuando no hay tareas', () => {
    render(<HomeScreen />);
    expect(screen.getByText('No hay tareas pendientes')).toBeTruthy();
  });

  test('debe mostrar contador de tareas como "No hay tareas" inicialmente', () => {
    render(<HomeScreen />);
    expect(screen.getByText('No hay tareas')).toBeTruthy();
  });

  test('debe mostrar el input para escribir tareas', () => {
    render(<HomeScreen />);
    expect(screen.getByPlaceholderText('Escribe una tarea')).toBeTruthy();
  });

  // ==================== PRUEBA 2: Agregar tareas ====================
  test('debe agregar una nueva tarea al presionar el botón Agregar', () => {
    render(<HomeScreen />);

    const input = screen.getByPlaceholderText('Escribe una tarea');
    fireEvent.changeText(input, 'Mi primera tarea');

    const botonAgregar = screen.getByText('Agregar');
    fireEvent.press(botonAgregar);

    expect(screen.getByText('Mi primera tarea')).toBeTruthy();
  });

  test('debe mostrar "1 tarea" después de agregar una', () => {
    render(<HomeScreen />);

    const input = screen.getByPlaceholderText('Escribe una tarea');
    fireEvent.changeText(input, 'Tarea de prueba');

    const botonAgregar = screen.getByText('Agregar');
    fireEvent.press(botonAgregar);

    expect(screen.getByText('1 tarea')).toBeTruthy();
  });

  test('debe agregar múltiples tareas correctamente', () => {
    render(<HomeScreen />);

    const input = screen.getByPlaceholderText('Escribe una tarea');
    const botonAgregar = screen.getByText('Agregar');

    fireEvent.changeText(input, 'Tarea 1');
    fireEvent.press(botonAgregar);

    fireEvent.changeText(input, 'Tarea 2');
    fireEvent.press(botonAgregar);

    fireEvent.changeText(input, 'Tarea 3');
    fireEvent.press(botonAgregar);

    expect(screen.getByText('3 tareas')).toBeTruthy();
    expect(screen.getByText('Tarea 1')).toBeTruthy();
    expect(screen.getByText('Tarea 2')).toBeTruthy();
    expect(screen.getByText('Tarea 3')).toBeTruthy();
  });

  test('debe limpiar el input después de agregar una tarea', () => {
    render(<HomeScreen />);

    const input = screen.getByPlaceholderText('Escribe una tarea');
    const botonAgregar = screen.getByText('Agregar');

    fireEvent.changeText(input, 'Tarea para limpiar');
    fireEvent.press(botonAgregar);

    expect(input.props.value).toBe('');
  });

  test('no debe agregar tarea si el input está vacío', () => {
    render(<HomeScreen />);

    const botonAgregar = screen.getByText('Agregar');
    fireEvent.press(botonAgregar);

    // Debe llamar a Alert con mensaje de error
    expect(Alert.alert).toHaveBeenCalledWith('Error', 'La tarea no puede estar vacía');
    expect(screen.getByText('No hay tareas')).toBeTruthy();
  });

  test('no debe agregar tarea si el input solo tiene espacios', () => {
    render(<HomeScreen />);

    const input = screen.getByPlaceholderText('Escribe una tarea');
    const botonAgregar = screen.getByText('Agregar');

    fireEvent.changeText(input, '   ');
    fireEvent.press(botonAgregar);

    expect(Alert.alert).toHaveBeenCalledWith('Error', 'La tarea no puede estar vacía');
    expect(screen.getByText('No hay tareas')).toBeTruthy();
  });

  // ==================== PRUEBA 3: Eliminar tareas ====================
  test('debe llamar a Alert.alert al presionar eliminar', () => {
    render(<HomeScreen />);

    const input = screen.getByPlaceholderText('Escribe una tarea');
    fireEvent.changeText(input, 'Tarea a eliminar');
    fireEvent.press(screen.getByText('Agregar'));

    expect(screen.getByText('Tarea a eliminar')).toBeTruthy();

    // Presionar botón eliminar
    const botonEliminar = screen.getByText('Eliminar');
    fireEvent.press(botonEliminar);

    // Verificar que se llamó a Alert.alert pidiendo confirmación
    expect(Alert.alert).toHaveBeenCalledWith(
      'Eliminar tarea',
      '¿Estás seguro de que quieres eliminar esta tarea?',
      expect.arrayContaining([
        expect.objectContaining({ text: 'Cancelar', style: 'cancel' }),
        expect.objectContaining({ text: 'Eliminar', style: 'destructive' }),
      ])
    );
  });

  test('debe eliminar una tarea al confirmar en el Alert', () => {
    // Mockear Alert.alert para que ejecute automáticamente el botón destructive
    Alert.alert.mockImplementation((title, msg, buttons) => {
      const confirmButton = buttons.find(btn => btn.style === 'destructive');
      if (confirmButton && confirmButton.onPress) {
        confirmButton.onPress();
      }
    });

    render(<HomeScreen />);

    const input = screen.getByPlaceholderText('Escribe una tarea');
    fireEvent.changeText(input, 'Tarea a eliminar');
    fireEvent.press(screen.getByText('Agregar'));

    expect(screen.getByText('Tarea a eliminar')).toBeTruthy();

    // Presionar botón eliminar (Alert.alert auto-confirma)
    const botonEliminar = screen.getByText('Eliminar');
    fireEvent.press(botonEliminar);

    // Verificar que la tarea fue eliminada
    expect(screen.queryByText('Tarea a eliminar')).toBeNull();
  });

  test('debe actualizar el contador después de eliminar una tarea', () => {
    Alert.alert.mockImplementation((title, msg, buttons) => {
      const confirmButton = buttons.find(btn => btn.style === 'destructive');
      if (confirmButton && confirmButton.onPress) {
        confirmButton.onPress();
      }
    });

    render(<HomeScreen />);

    const input = screen.getByPlaceholderText('Escribe una tarea');
    const botonAgregar = screen.getByText('Agregar');

    // Agregar 2 tareas
    fireEvent.changeText(input, 'Tarea 1');
    fireEvent.press(botonAgregar);

    fireEvent.changeText(input, 'Tarea 2');
    fireEvent.press(botonAgregar);

    expect(screen.getByText('2 tareas')).toBeTruthy();

    // Eliminar primera tarea
    const botonesEliminar = screen.getAllByText('Eliminar');
    fireEvent.press(botonesEliminar[0]);

    expect(screen.getByText('1 tarea')).toBeTruthy();
  });

  // ==================== PRUEBA 4: Manejar lista de tareas ====================
  test('debe mantener la lista de tareas después de múltiples operaciones', () => {
    render(<HomeScreen />);

    const input = screen.getByPlaceholderText('Escribe una tarea');
    const botonAgregar = screen.getByText('Agregar');

    // Agregar 3 tareas
    fireEvent.changeText(input, 'Tarea A');
    fireEvent.press(botonAgregar);

    fireEvent.changeText(input, 'Tarea B');
    fireEvent.press(botonAgregar);

    fireEvent.changeText(input, 'Tarea C');
    fireEvent.press(botonAgregar);

    // Verificar que todas existen
    expect(screen.getByText('Tarea A')).toBeTruthy();
    expect(screen.getByText('Tarea B')).toBeTruthy();
    expect(screen.getByText('Tarea C')).toBeTruthy();
    expect(screen.getByText('3 tareas')).toBeTruthy();
  });

  test('debe generar IDs únicos para cada tarea (permite tareas con mismo texto)', () => {
    render(<HomeScreen />);

    const input = screen.getByPlaceholderText('Escribe una tarea');
    const botonAgregar = screen.getByText('Agregar');

    // Agregar dos tareas con mismo texto
    fireEvent.changeText(input, 'Tarea duplicada');
    fireEvent.press(botonAgregar);

    fireEvent.changeText(input, 'Tarea duplicada');
    fireEvent.press(botonAgregar);

    // Deben existir ambas tareas
    expect(screen.getAllByText('Tarea duplicada')).toHaveLength(2);
  });

  test('debe mostrar la fecha de creación de cada tarea', () => {
    render(<HomeScreen />);

    const input = screen.getByPlaceholderText('Escribe una tarea');
    const botonAgregar = screen.getByText('Agregar');

    fireEvent.changeText(input, 'Tarea con fecha');
    fireEvent.press(botonAgregar);

    // La tarea debe existir con su texto
    expect(screen.getByText('Tarea con fecha')).toBeTruthy();
    // Debe haber una fecha en formato dd/mm/yyyy (formato español)
    expect(screen.getByText(/\d{1,2}\/\d{1,2}\/\d{2,4}/)).toBeTruthy();
  });
});
