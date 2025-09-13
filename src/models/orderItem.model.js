const pool = require("../config/db");

const createOrderItem = async (itemData, client) => {
  const { order_id, product_id, quantity, price_at_purchase } = itemData;
  const result = await client.query(
    "INSERT INTO order_items(order_id, product_id, quantity, price_at_purchase) VALUES($1, $2, $3, $4) RETURNING *",
    [order_id, product_id, quantity, price_at_purchase]
  );
  return result.rows[0];
};

module.exports = {
  createOrderItem,
};
