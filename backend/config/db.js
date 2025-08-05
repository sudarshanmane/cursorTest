// backend/config/db.js
import mongoose from 'mongoose';

export const connectDB = async (mongoUri) => {
  try {
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('🟢 Connected to MongoDB');
  } catch (err) {
    console.error('🔴 MongoDB connection error:', err);
    process.exit(1);
  }
};