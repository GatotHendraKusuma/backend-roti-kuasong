const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  product_id: { type: String, required: true, unique: true, uppercase: true, trim: true },
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  cost: { type: Number, required: true, min: 0 },
  is_active: { type: Boolean, default: true },
  branch: { type: String, required: true, lowercase: true, index: true },
}, { 
  timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
  collection: 'products' 
});

module.exports = productSchema;