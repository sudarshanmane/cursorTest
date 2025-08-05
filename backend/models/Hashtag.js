// backend/models/Hashtag.js
import mongoose from 'mongoose';

const hashtagSchema = new mongoose.Schema(
  {
    tag: { type: String, required: true },
    count: { type: Number, default: 0 },
    trending: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Hashtag', hashtagSchema);