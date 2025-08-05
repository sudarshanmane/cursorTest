// backend/app.js
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import router from './routes/index.js';
import { connectDB } from './config/db.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', router);

// DB connection
await connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/trendzilla');

export default app;