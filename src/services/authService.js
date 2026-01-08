import api from './api';

/**
 * Login user with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<Object>} User data with token
 */
export const login = async (email, password) => {
  try {
    const response = await api.post('/usuarios/login', { email, password });
    // Handle both response formats: direct data or { success: true, data: {...} }
    return response.data.data || response.data;
  } catch (error) {
    const message = error.response?.data?.mensaje || error.response?.data?.message || 'Error al iniciar sesión';
    throw new Error(message);
  }
};

/**
 * Register new user
 * @param {Object} userData - User registration data
 * @param {string} userData.nombre - User first name (required)
 * @param {string} userData.email - User email (required)
 * @param {string} userData.password - User password (required, min 6 chars)
 * @param {string} [userData.apellido] - User last name (optional)
 * @param {string} [userData.telefono] - User phone (optional)
 * @param {string} [userData.direccion] - User address (optional)
 * @returns {Promise<Object>} User data with token
 */
export const register = async (userData) => {
  try {
    const response = await api.post('/usuarios/registro', userData);
    // Handle both response formats: direct data or { success: true, data: {...} }
    return response.data.data || response.data;
  } catch (error) {
    const message = error.response?.data?.mensaje || error.response?.data?.message || 'Error al registrar usuario';
    throw new Error(message);
  }
};

/**
 * Logout user by clearing local storage
 */
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export default {
  login,
  register,
  logout
};
