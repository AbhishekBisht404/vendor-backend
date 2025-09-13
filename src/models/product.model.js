const pool = require("../config/db");

const getAllProducts = async () => {
  try {
    const result = await pool.query("SELECT * FROM products ORDER BY id ASC");
    return result.rows;
  } catch (err) {
    console.error(err.message);
    throw err;
  }
};

const getProductById = async (id) => {
  try {
    const result = await pool.query("SELECT * FROM products WHERE id = $1", [
      id,
    ]);
    return result.rows[0];
  } catch (err) {
    console.error(err.message);
    throw err;
  }
};

const createProduct = async (productData) => {
  const { name, description } = productData;
  try {
    const result = await pool.query(
      "INSERT INTO products(name, description) VALUES($1, $2) RETURNING *",
      [name, description]
    );
    return result.rows[0];
  } catch (err) {
    console.error(err.message);
    throw err;
  }
};

const updateProduct = async (id, productData) => {
  const { name, description } = productData;
  try {
    const result = await pool.query(
      "UPDATE products SET name = $1, description = $2 WHERE id = $3 RETURNING *",
      [name, description, id]
    );
    return result.rows[0];
  } catch (err) {
    console.error(err.message);
    throw err;
  }
};

const deleteProduct = async (id) => {
  try {
    const result = await pool.query(
      "DELETE FROM products WHERE id = $1 RETURNING *",
      [id]
    );
    return result.rows[0];
  } catch (err) {
    console.error(err.message);
    throw err;
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
