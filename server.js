require("dotenv").config();

const express = require("express");
const pool = require("./src/config/db");
const cors = require("cors");
const vendorRoutes = require("./src/api/vendor.routes.js");
const authRoutes = require("./src/api/auth.routes.js");
const productRoutes = require("./src/api/product.routes.js");
const purchaseOrderRoutes = require("./src/api/purchaseOrder.routes.js");
const performanceLogRoutes = require("./src/api/performanceLog.routes.js");
const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use("/api/vendors", vendorRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", purchaseOrderRoutes);
app.use("/api/logs", performanceLogRoutes);
app.get("/", (req, res) => {
  res.send("Vendor Performance Tracker API is running!");
});

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});
