const express = require("express");
const cors = require("cors");
const { connectDB, getModel } = require("./config/db");

// Import Schemas
const employeeSchema = require("./models/Employee");
const productSchema = require("./models/Product");
const productInventorySchema = require("./models/Product_inventory");
const materialSchema = require("./models/Material");
const materialInventorySchema = require("./models/Material_inventory");

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

// Helper Branch
const getBranch = (req) => {
  return req.query.branch || req.headers['x-branch'] || req.body.branch || 'surabaya';
};

// ====================== ROOT / HEALTH ======================
app.get('/', (req, res) => {
  const branch = getBranch(req);
  res.json({
    success: true,
    message: "✅ Backend MongoDB API is running",
    currentBranch: branch,
    endpoints: [
      "GET  /",
      "GET  /api/test",
      "GET  /api/employees",
      "POST /api/employees",
      "GET  /api/products",
      "POST /api/products",
      "GET  /api/materials",
      "POST /api/materials",
      "GET  /api/product-inventories",
      "POST /api/product-inventories",
      "GET  /api/material-inventories",
      "POST /api/material-inventories"
    ],
    note: "Switch branch with ?branch=jakarta or header X-Branch"
  });
});

// ====================== TEST ROUTE ======================
app.get('/api/test', (req, res) => {
  const branch = getBranch(req);
  res.json({
    message: "✅ Backend Multi-Branch is running",
    currentBranch: branch,
    timestamp: new Date()
  });
});

// ====================== CRUD HELPER ======================
const createCRUDRoutes = (schema, routeName, collectionName) => {
  // GET ALL - karena data sudah dipisah per database (branch_xxx_db),
  // kita query langsung tanpa filter { branch } di dalam collection.
  app.get(`/api/${routeName}`, async (req, res) => {
    try {
      const branch = getBranch(req);
      console.log(`📥 GET ${routeName} → Branch: ${branch}`);

      const Model = getModel(collectionName || routeName, schema, branch);

      const data = await Model.find({}).sort({ updated_at: -1, created_at: -1 });

      res.json({
        success: true,
        branch,
        total: data.length,
        data: data
      });
    } catch (err) {
      console.error(`❌ Error GET ${routeName}:`, err.message);
      res.status(500).json({ success: false, message: err.message });
    }
  });

  // CREATE
  // Kita tetap sisipkan branch ke payload. 
  // Kalau schema tidak punya field "branch", Mongoose akan ignore (strict mode).
  // Kalau schema mewajibkan branch, ini akan memenuhi required.
  app.post(`/api/${routeName}`, async (req, res) => {
    try {
      const branch = getBranch(req);
      const Model = getModel(collectionName || routeName, schema, branch);

      const item = new Model({ ...req.body, branch });
      const saved = await item.save();

      res.status(201).json({ success: true, branch, data: saved });
    } catch (err) {
      console.error(`❌ Error POST ${routeName}:`, err.message);
      res.status(400).json({ success: false, message: err.message });
    }
  });

  // UPDATE & DELETE
  // Filter hanya pakai _id saja, karena kita sudah berada di database cabang yang benar.
  app.put(`/api/${routeName}/:id`, async (req, res) => {
    try {
      const branch = getBranch(req);
      const Model = getModel(collectionName || routeName, schema, branch);

      const updated = await Model.findOneAndUpdate(
        { _id: req.params.id },
        req.body,
        { new: true, runValidators: true }
      );

      if (!updated) return res.status(404).json({ success: false, message: "Data tidak ditemukan" });

      res.json({ success: true, branch, data: updated });
    } catch (err) {
      console.error(`❌ Error PUT ${routeName}:`, err.message);
      res.status(400).json({ success: false, message: err.message });
    }
  });

  app.delete(`/api/${routeName}/:id`, async (req, res) => {
    try {
      const branch = getBranch(req);
      const Model = getModel(collectionName || routeName, schema, branch);

      const deleted = await Model.findOneAndDelete({ _id: req.params.id });

      if (!deleted) return res.status(404).json({ success: false, message: "Data tidak ditemukan" });

      res.json({ success: true, branch, message: "Data berhasil dihapus" });
    } catch (err) {
      console.error(`❌ Error DELETE ${routeName}:`, err.message);
      res.status(500).json({ success: false, message: err.message });
    }
  });
};

// ====================== REGISTER ROUTES ======================
createCRUDRoutes(employeeSchema, "employees", "employees");
createCRUDRoutes(productSchema, "products", "products");
createCRUDRoutes(productInventorySchema, "product-inventories", "product_inventory");
createCRUDRoutes(materialSchema, "materials", "materials");
createCRUDRoutes(materialInventorySchema, "material-inventories", "material_inventory");

// ====================== 404 HANDLER ======================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route tidak ditemukan",
    path: req.originalUrl
  });
});

// ====================== START SERVER ======================
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error("❌ Gagal menjalankan server:", err);
});