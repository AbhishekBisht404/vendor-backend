const purchaseOrderService = require("../services/purchaseOrder.service");

const createPurchaseOrder = async (req, res) => {
  try {
    const orderData = {
      ...req.body,
      user_id: req.user.id,
    };

    const newOrder = await purchaseOrderService.createPurchaseOrder(orderData);
    res.status(201).json(newOrder);
  } catch (err) {
    res.status(500).send("Server Error!");
  }
};

const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await purchaseOrderService.getOrderById(id);
    if (!order) {
      return res.status(404).send("Order not found!");
    }
    res.json(order);
  } catch (err) {
    res.status(500).send("Server Error!");
  }
};

const getAllOrders = async (req, res) => {
  console.log("--- Controller: getAllOrders ---");
  try {
    const orders = await purchaseOrderService.getAllOrders();
    res.json(orders);
  } catch (err) {
    res.status(500).send("Server Error!");
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const updatedOrder = await purchaseOrderService.updateOrderStatus(
      id,
      status
    );
    if (!updatedOrder)
      return res.status(404).json({ error: "Order not found!" });
    res.json(updatedOrder);
  } catch (err) {
    res.status(500).send("Server Error!");
  }
};

const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedOrder = await purchaseOrderService.deleteOrder(id);
    if (!deletedOrder) {
      return res.status(404).json({ error: "Order not found!" });
    }
    res.status(204).send("");
  } catch (err) {
    res.status(500).send("Server Error!");
  }
};

module.exports = {
  createPurchaseOrder,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
};
