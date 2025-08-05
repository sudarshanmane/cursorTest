// backend/controllers/productController.js
import {
  fetchProducts,
  fetchProductById,
  fetchTrendingProducts,
  createProduct,
} from '../services/productService.js';

export const getProducts = async (_req, res) => {
  const products = await fetchProducts();
  res.json(products);
};

export const getProduct = async (req, res) => {
  const product = await fetchProductById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

export const getTrendingProducts = async (_req, res) => {
  const products = await fetchTrendingProducts();
  res.json(products);
};

export const postProduct = async (req, res) => {
  try {
    const product = await createProduct(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
