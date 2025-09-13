const express = require("express");
const router = express.Router();
const { checkAuth } = require("../middleware/auth.middleware");

const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/product.controller");

//route to get all products
router.get("/", getAllProducts);

//route to get a single product
router.get("/:id", getProductById);

//route to add a new product
router.post("/", checkAuth, createProduct);

//route to update a product
router.put("/:id", checkAuth, updateProduct);

//route to delete a product
router.delete("/:id", checkAuth, deleteProduct);

module.exports = router;
