import { getAdminToken } from './authService';

// Configuración de la API - la URL base es manejada por el proxy de Vite
const API_BASE_URL = '/api';

/**
 * Función auxiliar para hacer peticiones HTTP con manejo de errores
 * @param {string} endpoint El endpoint de la API a llamar (ej. /usuarios)
 * @param {object} options Opciones para la petición fetch (method, headers, body, etc.)
 * @returns {Promise<any>} La respuesta JSON de la API
 */
const fetchAPI = async (endpoint, options = {}) => {
  const token = getAdminToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      // Si el status es 409 (Conflict), es un error manejado (DNI duplicado)
      if (response.status === 409) {
        throw new Error('El DNI ya está registrado.');
      }
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Error del servidor: ${response.status} ${response.statusText}`);
    }
    
    if (response.status === 204 || response.headers.get('Content-Length') === '0') { // No Content
        return null;
    }

    return await response.json();
  } catch (error) {
    console.error(`Error en la petición a ${endpoint}:`, error.message);
    throw error; // Re-lanzar el error para que el componente que llama pueda manejarlo
  }
};

/**
 * Obtiene todos los usuarios desde el backend.
 * @returns {Promise<Array>} Una promesa que resuelve a una lista de usuarios.
 */
export const getUsuarios = async () => {
    return fetchAPI('/usuarios');
};

/**
 * Crea un nuevo usuario en el backend.
 * @param {object} usuarioData Los datos del usuario a crear (nombre, dni, email, etc.).
 * @returns {Promise<object>} Una promesa que resuelve al objeto del usuario creado.
 */
export const createUsuario = async (usuarioData) => {
  return fetchAPI('/usuarios', {
    method: 'POST',
    body: JSON.stringify(usuarioData),
  });
};

/**
 * Actualiza un usuario existente en el backend.
 * @param {number} id El ID del usuario a actualizar.
 * @param {object} usuarioData Los datos del usuario a actualizar.
 * @returns {Promise<object>} Una promesa que resuelve al objeto del usuario actualizado.
 */
export const updateUsuario = async (id, usuarioData) => {
  return fetchAPI(`/usuarios/${id}`, {
    method: 'PUT',
    body: JSON.stringify(usuarioData),
  });
};

/**
 * Elimina un usuario del backend.
 * @param {number} id El ID del usuario a eliminar.
 * @returns {Promise<void>} Una promesa que resuelve cuando el usuario ha sido eliminado.
 */
export const deleteUsuario = async (id) => {
  return fetchAPI(`/usuarios/${id}`, {
    method: 'DELETE',
  });
};

/**
 * Autentica a un usuario (votante) en el backend.
 * @param {string} dni El DNI del usuario.
 * @param {string} password La contraseña del usuario.
 * @returns {Promise<object>} Una promesa que resuelve a la respuesta del login.
 */
export const loginUsuario = async (dni, password) => {
  return fetchAPI('/usuarios/login', {
    method: 'POST',
    body: JSON.stringify({ dni, password }),
  });
};
