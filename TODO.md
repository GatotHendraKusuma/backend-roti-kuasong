# TODO - cek menyeluruh backend mongodb

- [x] Perbaiki sorting di `server.js` agar kompatibel dengan field timestamps (fallback `created_at` vs `createdAt`)
- [x] Samakan mapping timestamps untuk schema:
  - [x] `models/Employee.js` (timestamps.createdAt/updatedAt -> created_at/updated_at)
  - [x] `models/Product.js` (timestamps.createdAt/updatedAt -> created_at/updated_at)
  - [x] `models/Material.js` (timestamps.createdAt/updatedAt -> created_at/updated_at)
- [ ] Pastikan server boot tanpa error
- [ ] Cek minimal endpoint:
  - [ ] `GET /api/test`
  - [ ] `GET /api/employees?branch=jakarta` (cek sorting berjalan)
