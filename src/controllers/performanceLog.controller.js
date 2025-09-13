const performanceLogModel = require("../models/performanceLog.model");

const createLog = async (req, res) => {
  try {
    // Convert the string from the URL into a number
    const orderId = parseInt(req.params.orderId, 10);

    const logData = { ...req.body, order_id: orderId };

    const newLog = await performanceLogModel.createLog(logData);
    res.status(201).json(newLog);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};

const updateLog = async (req, res) => {
  try {
    const { id } = req.params;
    const logData = req.body;
    const updatedLog = await performanceLogModel.updateLog(id, logData);
    if (!updatedLog) {
      return res.status(404).send("Log not found!");
    }
    res.json(updatedLog);
  } catch (err) {
    res.status(500).send("Server Error!");
  }
};

const deleteLog = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedLog = await performanceLogModel.deleteLog(id);
    if (!deletedLog) {
      return res.status(404).send("Log not found");
    }
    res.status(204).send("");
  } catch (err) {
    res.status(500).send("Server Error!");
  }
};

module.exports = {
  createLog,
  updateLog,
  deleteLog,
};
