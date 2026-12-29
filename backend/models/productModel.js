import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    default: 0,
    min: 0,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
    default: 0,
    min: 0,
  },
  brand: {
    type: String,
    default: '',
  },
  keyBenefits: {
    type: [String],
    default: [],
  },
  keyIngredients: {
    type: [String],
    default: [],
  },
  howToUse: {
    type: String,
    default: '',
  },
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
export default Product;