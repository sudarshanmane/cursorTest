// backend/services/categoryService.js
import { getAllCategories } from '../repositories/categoryRepository.js';

export const fetchCategories = () => getAllCategories();