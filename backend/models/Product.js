const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  category: { type: String },
  subcategory: { type: String },
  price: { type: Number, required: true },
  unit: { type: String, enum: ['weight', 'volume', 'height'], required: true },
  subunit: { type: String, required: true }, // e.g., kg, g, l, ml, m, cm
  thumbnail: { type: String }, // single image URL
  images: [{ type: String }],  // multiple images
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);