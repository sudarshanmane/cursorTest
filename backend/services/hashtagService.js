// backend/services/hashtagService.js
import {
  getAllHashtags,
  getTrendingHashtags,
} from '../repositories/hashtagRepository.js';

export const fetchHashtags = () => getAllHashtags();
export const fetchTrendingHashtags = () => getTrendingHashtags();