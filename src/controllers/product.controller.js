const productModel = require("../models/product.model");

const getAllProducts = async (req, res) => {
  try {
    const allProducts = await productModel.getAllProducts();
    res.json(allProducts);
  } catch (err) {
    res.status(500).send("Server Error!");
  }
};

const getProductById = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await productModel.getProductById(id);
    if (!product) {
      return res.status(404).send("Product not found!");
    }
    res.json(product);
  } catch (err) {
    res.status(500).send("Server Error!");
  }
};

const createProduct = async (req, res) => {
  try {
    const newProduct = await productModel.createProduct(req.body);
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).send("Server Error!");
  }
};

const updateProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const updatedProduct = await productModel.updateProduct(id, req.body);
    if (!updatedProduct) {
      return res.status(404).send("Product not found!");
    }
    res.status(200).json(updatedProduct);
  } catch (err) {
    res.status(500).send("Server Error!");
  }
};

const deleteProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedProduct = await productModel.deleteProduct(id);
    if (!deletedProduct) {
      res.status(404).send("Product not found!");
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).send("Server Error!");
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
