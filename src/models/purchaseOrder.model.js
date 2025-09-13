const pool = require("../config/db");

const createPurchaseOrder = async (orderData, client) => {
  const { vendor_id, user_id, status } = orderData;
  const result = await client.query(
    "INSERT INTO purchase_orders(status, vendor_id, user_id) VALUES($1, $2, $3) RETURNING *",
    [status, vendor_id, user_id]
  );
  return result.rows[0];
};

const getOrderById = async (id) => {
  const result = await pool.query(
    "SELECT po.id AS order_id, po.order_date, po.status, v.name AS vendor_name, json_agg(json_build_object('product_name', p.name, 'quantity', oi.quantity, 'price', oi.price_at_purchase)) AS items FROM purchase_orders po LEFT JOIN vendors v ON po.vendor_id = v.id LEFT JOIN order_items oi ON oi.order_id = po.id LEFT JOIN products p ON oi.product_id = p.id WHERE po.id = $1 GROUP BY po.id, v.name, po.order_date, po.status",
    [id]
  );
  return result.rows[0];
};

const getAllOrders = async () => {
  console.log("--- Model: getAllOrders ---");
  const result = await pool.query(
    "SELECT po.id, po.order_date, po.status, v.name AS vendor_name FROM purchase_orders po JOIN vendors v ON po.vendor_id = v.id ORDER BY po.order_date DESC"
  );
  return result.rows;
};

const updateOrderStatus = async (id, status) => {
  const result = await pool.query(
    "UPDATE purchase_orders SET status = $1 WHERE id = $2 RETURNING *",
    [status, id]
  );
  return result.rows[0];
};

const deleteOrder = async (id) => {
  const result = await pool.query(
    "DELETE FROM purchase_orders WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
};

module.exports = {
  createPurchaseOrder,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
};
