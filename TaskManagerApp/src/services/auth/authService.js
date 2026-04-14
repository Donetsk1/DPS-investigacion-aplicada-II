const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const VALID_CREDENTIALS = {
  email: 'admin@gmail.com',
  password: '1234',
};

export function validateLoginFields(email, password) {
  if (email.trim() === '' || password.trim() === '') {
    return { isValid: false, errorCode: 'EMPTY_FIELDS' };
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    return { isValid: false, errorCode: 'INVALID_EMAIL_FORMAT' };
  }

  return { isValid: true, errorCode: null };
}

export function authenticateUser(email, password) {
  const isMatch =
    email.trim() === VALID_CREDENTIALS.email && password === VALID_CREDENTIALS.password;

  if (!isMatch) {
    return { success: false, errorCode: 'INVALID_CREDENTIALS' };
  }

  return { success: true, errorCode: null };
}

export function getDemoCredentials() {
  return VALID_CREDENTIALS;
}
