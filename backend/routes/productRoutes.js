// backend/routes/productRoutes.js
import { Router } from 'express';
import {
  getProducts,
  getProduct,
  getTrendingProducts,
  postProduct,
} from '../controllers/productController.js';

const router = Router();

router.get('/', getProducts);
router.post('/', postProduct);
router.get('/trending', getTrendingProducts);
router.get('/:id', getProduct);

export default router;
