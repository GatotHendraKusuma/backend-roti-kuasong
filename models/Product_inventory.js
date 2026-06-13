const mongoose = require("mongoose");

const productInventorySchema = new mongoose.Schema({
  inventory_id: { type: String, sparse: true, trim: true },
  product_id: { type: String, required: true, uppercase: true, trim: true },
  stock: { type: Number, required: true, default: 0, min: 0 },
  unit: { type: String, required: true, lowercase: true, trim: true },
  branch: { type: String, required: true, lowercase: true, index: true },
}, { 
  timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
  collection: 'product_inventory' 
});

module.exports = productInventorySchema;