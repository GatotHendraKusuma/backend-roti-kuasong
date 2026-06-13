const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.error("❌ MONGO_URI tidak ditemukan di .env");
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected successfully to Railway");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};

// Database per cabang (sesuai dengan yang ada di MongoDB)
const branches = {
  surabaya: "branch_surabaya_db",
  jakarta: "branch_jakarta_db",
  bandung: "branch_bandung_db",
  semarang: "branch_semarang_db",
  bekasi: "branch_bekasi_db",
};

let lastBranch = null;

const getDB = (branchName = "surabaya") => {
  const key = branchName.toLowerCase();
  const dbName = branches[key] || branches.surabaya;

  if (!branches[key]) {
    console.warn(`⚠️ Branch "${branchName}" tidak ditemukan, menggunakan surabaya`);
  }

  // Hanya log ketika branch berubah (kurangi noise di console)
  if (lastBranch !== key) {
    console.log(`🔀 Using database: ${dbName} (branch: ${key})`);
    lastBranch = key;
  }

  return mongoose.connection.useDb(dbName);
};

const getModel = (modelName, schema, branchName = "surabaya") => {
  const db = getDB(branchName);
  
  // Hindari duplicate model
  if (db.models[modelName]) {
    return db.models[modelName];
  }

  return db.model(modelName, schema);
};

module.exports = { 
  connectDB, 
  getDB, 
  getModel, 
  branches 
};