// backend/controllers/categoryController.js
import { fetchCategories } from '../services/categoryService.js';

export const getCategories = async (_req, res) => {
  const categories = await fetchCategories();
  res.json(categories);
};