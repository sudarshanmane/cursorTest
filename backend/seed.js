// backend/seed.js – seed initial records for Product collection
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import Product from './models/Product.js';

dotenv.config();

const products = [
  {
    title: 'Premium Cotton Hoodie',
    price: 2499,
    originalPrice: 3499,
    image: 'hoodie-yellow.jpg',
    isNew: true,
  },
  {
    title: 'Classic Denim Jacket',
    price: 3299,
    image: 'jacket-denim.jpg',
    tag: 'TRENDING',
  },
  {
    title: 'Slim Fit Black Jeans',
    price: 1899,
    originalPrice: 2499,
    image: 'jeans-black.jpg',
    discount: 24,
  },
  {
    title: 'Athletic Running Shoes',
    price: 4299,
    image: 'sneakers-white.jpg',
  },
  {
    title: 'Floral Summer Dress',
    price: 1799,
    originalPrice: 2999,
    image: 'dress-pink.jpg',
    discount: 40,
  },
  {
    title: 'Basic Cotton T-Shirt',
    price: 799,
    image: 'tshirt-red.jpg',
    isNew: true,
  },
  {
    title: 'Premium Cotton Hoodie - Navy',
    price: 2499,
    originalPrice: 3499,
    image: 'hoodie-yellow.jpg',
  },
  {
    title: 'Vintage Denim Jacket',
    price: 3599,
    image: 'jacket-denim.jpg',
    tag: 'LIMITED',
  },
];

(async () => {
  try {
    await connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/trendzilla');

    // Clear existing
    await Product.deleteMany({});
    // Insert new
    await Product.insertMany(products);

    console.log(`✅ Inserted ${products.length} products`);
  } catch (err) {
    console.error('Seed error', err);
  } finally {
    process.exit();
  }
})();
