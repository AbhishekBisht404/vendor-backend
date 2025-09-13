const pool = require("../config/db");
const purchaseOrderModel = require("../models/purchaseOrder.model");
const orderItemModel = require("../models/orderItem.model");

const createPurchaseOrder = async (orderData) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { vendor_id, user_id, items } = orderData;
    const orderDetails = { vendor_id, user_id, status: "Pending" };
    const newOrder = await purchaseOrderModel.createPurchaseOrder(
      orderDetails,
      client
    );

    for (const item of items) {
      const itemDetails = {
        order_id: newOrder.id,
        product_id: item.product_id,
        quantity: item.quantity,
        price_at_purchase: item.price_at_purchase,
      };
      await orderItemModel.createOrderItem(itemDetails, client);
    }
    await client.query("COMMIT");
    return newOrder;
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Error in transaction, rolling back:", err);
    throw err;
  } finally {
    client.release();
  }
};

const getOrderById = async (id) => {
  return await purchaseOrderModel.getOrderById(id);
};

const getAllOrders = async () => {
  console.log("--- Service: getAllOrders ---");
  return await purchaseOrderModel.getAllOrders();
};

const updateOrderStatus = async (id, status) => {
  return await purchaseOrderModel.updateOrderStatus(id, status);
};

const deleteOrder = async (id) => {
  return await purchaseOrderModel.deleteOrder(id);
};

module.exports = {
  createPurchaseOrder,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
};
