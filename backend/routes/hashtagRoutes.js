// backend/routes/hashtagRoutes.js
import { Router } from 'express';
import {
  getHashtags,
  getTrendingHashtags,
} from '../controllers/hashtagController.js';

const router = Router();

router.get('/', getHashtags);
router.get('/trending', getTrendingHashtags);

export default router;