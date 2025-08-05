// backend/models/Product.js
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    price: { type: Number, required: true },
    originalPrice: Number,
    image: String,
    tag: String,
    isNew: Boolean,
    discount: Number,
  },
  { timestamps: true }
);

const Product = mongoose.model('Product', productSchema);
export default Product;