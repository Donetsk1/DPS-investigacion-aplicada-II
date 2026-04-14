import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

import {
    authenticateUser,
    getDemoCredentials,
    validateLoginFields,
} from '../services/auth/authService';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const showAlert = (title, message) => {
    const alertModule = require('react-native/Libraries/Alert/Alert');
    const alertFn = alertModule.alert || alertModule.default?.alert;

    if (typeof alertFn === 'function') {
      alertFn(title, message);
    }
  };

  const handleLogin = () => {
    const validation = validateLoginFields(email, password);

    if (!validation.isValid) {
      if (validation.errorCode === 'EMPTY_FIELDS') {
        showAlert('Error', 'Todos los campos son obligatorios');
      }

      if (validation.errorCode === 'INVALID_EMAIL_FORMAT') {
        showAlert('Error', 'El formato del correo electrónico no es válido');
      }

      return;
    }

    const authResult = authenticateUser(email, password);

    if (authResult.success) {
      navigation.navigate('Home');
    } else {
      if (authResult.errorCode === 'INVALID_CREDENTIALS') {
        showAlert('Error', 'Credenciales incorrectas');
      }

      setPassword('');
    }
  };

  const credentials = getDemoCredentials();

  const handleSubmitEditing = () => {
    handleLogin();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>Ingresa tus credenciales para continuar</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Correo electrónico</Text>
          <TextInput
            style={styles.input}
            placeholder="ejemplo@correo.com"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            returnKeyType="next"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Contraseña</Text>
          <TextInput
            style={styles.input}
            placeholder="Tu contraseña"
            placeholderTextColor="#999"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            autoCapitalize="none"
            onSubmitEditing={handleSubmitEditing}
            returnKeyType="done"
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button title="Iniciar sesión" onPress={handleLogin} />
        </View>

        <View style={styles.credentialsInfo}>
          <Text style={styles.credentialsTitle}>Credenciales de prueba:</Text>
          <Text style={styles.credentialsText}>Email: {credentials.email}</Text>
          <Text style={styles.credentialsText}>Contraseña: {credentials.password}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  form: {
    gap: 16,
  },
  inputContainer: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  buttonContainer: {
    marginTop: 8,
  },
  credentialsInfo: {
    marginTop: 32,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  credentialsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  credentialsText: {
    fontSize: 13,
    color: '#999',
    marginBottom: 4,
  },
});
