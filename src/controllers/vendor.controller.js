const vendorModel = require("../models/vendor.model");

//controller to get all vendors
const getAllVendors = async (req, res) => {
  try {
    const vendors = await vendorModel.getAllVendors();
    res.json(vendors);
  } catch (err) {
    res.status(500).send("Server Error");
  }
};

//controller to get a single vendor
const getVendorById = async (req, res) => {
  try {
    const { id } = req.params;
    const vendor = await vendorModel.getVendorById(id);
    if (!vendor) {
      res.status(404).send("Vendor not found!");
    }
    res.json(vendor);
  } catch (err) {
    res.status(500).send("Server Error");
  }
};

//controller to create a new vendor
const createVendor = async (req, res) => {
  console.log("--- Inside createVendor Controller ---");
  try {
    const newVendor = await vendorModel.createVendor(req.body);
    res.status(201).json(newVendor);
  } catch (err) {
    res.status(500).send("Server Error");
  }
};

//controller to update a vendor
const updateVendor = async (req, res) => {
  try {
    const updatedVendor = await vendorModel.updateVendor(
      req.params.id,
      req.body
    );
    if (!updatedVendor) return res.status(404).send("Vendor not found!");
    return res.status(200).json(updatedVendor);
  } catch (err) {
    res.status(500).send("Server Error!");
  }
};

//controller to delete a vendor
const deleteVendor = async (req, res) => {
  try {
    const deleteVendor = await vendorModel.deleteVendor(req.params.id);
    if (!deleteVendor) return res.status(404).send("Vendor not found!");
    return res.status(204).send();
  } catch (err) {
    res.status(500).send("Server Error");
  }
};

module.exports = {
  getAllVendors,
  getVendorById,
  createVendor,
  updateVendor,
  deleteVendor,
};
