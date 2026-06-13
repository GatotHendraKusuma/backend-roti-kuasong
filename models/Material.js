const mongoose = require("mongoose");

const materialSchema = new mongoose.Schema({
  material_id: { type: String, required: true, unique: true, uppercase: true, trim: true },
  name: { type: String, required: true, trim: true },
  unit: { type: String, required: true, lowercase: true, trim: true },
  cost_per_unit: { type: Number, required: true, min: 0 },
  is_active: { type: Boolean, default: true },
  branch: { type: String, required: true, lowercase: true, index: true },
}, { 
  timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
  collection: 'materials' 
});

module.exports = materialSchema;