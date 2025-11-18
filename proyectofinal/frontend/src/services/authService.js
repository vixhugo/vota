// Configuración de la API - la URL base es manejada por el proxy de Vite
const API_BASE_URL = '/api';

/**
 * Función auxiliar para hacer peticiones HTTP con manejo de errores
 * @param {string} endpoint El endpoint de la API a llamar (ej. /usuarios)
 * @param {object} options Opciones para la petición fetch (method, headers, body, etc.)
 * @returns {Promise<any>} La respuesta JSON de la API
 */
const fetchAPI = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: response.statusText }));
      throw new Error(errorData.message || `Error del servidor: ${response.status}`);
    }
    
    if (response.status === 204) { // No Content
        return null;
    }

    return await response.json();
  } catch (error) {
    console.error(`Error en la petición a ${endpoint}:`, error.message);
    throw error; // Re-lanzar el error para que el componente que llama pueda manejarlo
  }
};


/**
 * Autentica a un administrador en el backend.
 * @param {string} usuario El nombre de usuario del admin.
 *p * @param {string} password La contraseña del admin.
 * @returns {Promise<object>} Una promesa que resuelve a la respuesta del login, incluyendo el token.
 */
export const loginAdmin = async (usuario, password) => {
  const data = await fetchAPI('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ usuario, password }),
  });
  if (data && data.token) {
    localStorage.setItem('adminToken', data.token);
  }
  return data;
};

/**
 * Cierra la sesión del administrador.
 */
export const logoutAdmin = () => {
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminUser');
};

/**
 * Obtiene el token de autenticación del admin desde localStorage.
 * @returns {string|null} El token o null si no existe.
 */
export const getAdminToken = () => {
  return localStorage.getItem('adminToken');
};
