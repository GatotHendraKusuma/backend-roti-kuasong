const mongoose = require("mongoose");

const materialInventorySchema = new mongoose.Schema({
  inventory_id: { type: String, required: true, trim: true },
  material_id: { type: String, required: true, uppercase: true, trim: true },
  stock: { type: Number, required: true, default: 0, min: 0 },
  unit: { type: String, required: true, lowercase: true, trim: true },
}, { 
  timestamps: { createdAt: false, updatedAt: "updated_at" },
  collection: 'material_inventory' 
});

module.exports = materialInventorySchema;