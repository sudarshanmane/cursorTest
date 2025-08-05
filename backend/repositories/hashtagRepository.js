// backend/repositories/hashtagRepository.js
import Hashtag from '../models/Hashtag.js';

export const getAllHashtags = () => Hashtag.find().lean();
export const getTrendingHashtags = () => Hashtag.find({ trending: true }).lean();