// backend/repositories/productRepository.js
import Product from '../models/Product.js';

export const getAllProducts = () => Product.find().lean();
export const getProductById = (id) => Product.findById(id).lean();
export const getTrendingProducts = () =>
  Product.find({
    $or: [
      { tag: 'TRENDING' },
      { isNew: true },
      { discount: { $gt: 0 } },
    ],
  }).lean();

export const addProduct = (data) => Product.create(data);
