const express = require("express");
const router = express.Router();
const { checkAuth } = require("../middleware/auth.middleware.js");

const {
  createPurchaseOrder,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  deleteOrder,
} = require("../controllers/purchaseOrder.controller.js");

const { createLog } = require("../controllers/performanceLog.controller.js");
router.get("/", checkAuth, getAllOrders);
router.post("/", checkAuth, createPurchaseOrder);

router.get("/:id", checkAuth, getOrderById);
router.put("/:id", checkAuth, updateOrderStatus);
router.delete("/:id", checkAuth, deleteOrder);
router.post("/:orderId/logs", checkAuth, createLog);

module.exports = router;
