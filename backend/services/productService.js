// backend/services/productService.js
import {
  getAllProducts,
  getProductById,
  getTrendingProducts,
  addProduct,
} from '../repositories/productRepository.js';

export const fetchProducts = () => getAllProducts();
export const fetchProductById = (id) => getProductById(id);
export const fetchTrendingProducts = () => getTrendingProducts();
export const createProduct = (data) => addProduct(data);
