// backend/routes/index.js
import { Router } from 'express';
import productRoutes from './productRoutes.js';
import categoryRoutes from './categoryRoutes.js';
import hashtagRoutes from './hashtagRoutes.js';

const router = Router();

router.get('/health', (_req, res) => res.json({ status: 'ok' }));
router.use('/products', productRoutes);
router.use('/categories', categoryRoutes);
router.use('/hashtags', hashtagRoutes);

export default router;