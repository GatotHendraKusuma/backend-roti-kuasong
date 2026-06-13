const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  employee_id: { type: String, required: true, unique: true, uppercase: true, trim: true },
  name: { type: String, required: true, trim: true },
  role: { type: String, required: true, trim: true },
  shift: { type: String, enum: ["pagi", "siang", "malam", "full_day"], default: "full_day" },
  salary: { type: Number, required: true, min: 0 },
  branch: { type: String, required: true, lowercase: true, index: true },
}, { 
  timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
  collection: 'employees' 
});

module.exports = employeeSchema;