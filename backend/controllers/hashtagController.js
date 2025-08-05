// backend/controllers/hashtagController.js
import {
  fetchHashtags,
  fetchTrendingHashtags,
} from '../services/hashtagService.js';

export const getHashtags = async (_req, res) => {
  const hashtags = await fetchHashtags();
  res.json(hashtags);
};

export const getTrendingHashtags = async (_req, res) => {
  const hashtags = await fetchTrendingHashtags();
  res.json(hashtags);
};