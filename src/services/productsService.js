import api from './api';

/**
 * Get all products with optional filters
 * @param {Object} filters - Filter parameters
 * @param {number} [filters.page=1] - Page number
 * @param {number} [filters.limit=12] - Products per page
 * @param {string} [filters.categoria] - Filter by category
 * @param {string} [filters.marca] - Filter by brand
 * @param {string} [filters.buscar] - Search in name or description
 * @param {number} [filters.precioMin] - Minimum price
 * @param {number} [filters.precioMax] - Maximum price
 * @param {string} [filters.ordenar] - Sort order (precio_asc, precio_desc, nombre_asc, nombre_desc, nuevo, popular)
 * @returns {Promise<Object>} Products list with pagination info
 */
export const getAllProducts = async (filters = {}) => {
  try {
    const params = new URLSearchParams();

    // Add filters to query params
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value);
      }
    });

    const response = await api.get(`/productos?${params.toString()}`);

    // Handle API response structure: { success: true, data: [...], pagination: {...} }
    if (response.data.data && Array.isArray(response.data.data)) {
      return {
        productos: response.data.data,
        totalPaginas: response.data.pagination?.pages || 1,
        paginaActual: response.data.pagination?.page || 1,
        total: response.data.pagination?.total || response.data.data.length
      };
    }

    // Fallback: if response.data.productos exists
    if (response.data.productos && Array.isArray(response.data.productos)) {
      return {
        productos: response.data.productos,
        totalPaginas: response.data.totalPaginas || 1,
        paginaActual: response.data.paginaActual || 1,
        total: response.data.total || response.data.productos.length
      };
    }

    // Fallback: if response.data is directly the array
    return {
      productos: Array.isArray(response.data) ? response.data : [],
      totalPaginas: 1,
      paginaActual: 1,
      total: Array.isArray(response.data) ? response.data.length : 0
    };
  } catch (error) {
    const message = error.response?.data?.mensaje || 'Error al obtener productos';
    throw new Error(message);
  }
};

/**
 * Get product by ID
 * @param {string} id - Product ID
 * @returns {Promise<Object>} Product details
 */
export const getProductById = async (id) => {
  try {
    const response = await api.get(`/productos/${id}`);
    // Handle API response structure: { success: true, data: {...} }
    return response.data.data || response.data;
  } catch (error) {
    const message = error.response?.data?.mensaje || error.response?.data?.message || 'Error al obtener producto';
    throw new Error(message);
  }
};

/**
 * Get all available categories
 * @returns {Promise<Array<string>>} List of category names
 */
export const getCategories = async () => {
  try {
    const response = await api.get('/productos/categorias');
    // Handle different response formats
    if (response.data.data && Array.isArray(response.data.data)) {
      return response.data.data;
    }
    if (response.data.categorias && Array.isArray(response.data.categorias)) {
      return response.data.categorias;
    }
    if (Array.isArray(response.data)) {
      return response.data;
    }
    return [];
  } catch (error) {
    // Fail silently and return empty array - categories are optional
    console.error('Error al obtener categorías:', error.message);
    return [];
  }
};

/**
 * Get all available brands
 * @returns {Promise<Array<string>>} List of brand names
 */
export const getBrands = async () => {
  try {
    const response = await api.get('/productos/marcas');
    // Handle different response formats
    if (response.data.data && Array.isArray(response.data.data)) {
      return response.data.data;
    }
    if (response.data.marcas && Array.isArray(response.data.marcas)) {
      return response.data.marcas;
    }
    if (Array.isArray(response.data)) {
      return response.data;
    }
    return [];
  } catch (error) {
    // Fail silently and return empty array - brands are optional
    console.error('Error al obtener marcas:', error.message);
    return [];
  }
};

export default {
  getAllProducts,
  getProductById,
  getCategories,
  getBrands
};
