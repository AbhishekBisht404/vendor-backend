const express = require("express");
const router = express.Router();
const {
  getAllVendors,
  getVendorById,
  createVendor,
  updateVendor,
  deleteVendor,
} = require("../controllers/vendor.controller");
const { createContact } = require("../controllers/contact.controller");
const { checkAuth } = require("../middleware/auth.middleware");
//route to get all vendors
router.get("/", getAllVendors);

//route to get a specific vendor by id
router.get("/:id", getVendorById);

//route to create a new vendor
router.post("/", checkAuth, createVendor);

//route to update a vendor
router.put("/:id", checkAuth, updateVendor);

//route to delete a vendor
router.delete("/:id", checkAuth, deleteVendor);

//route to create a contact for vendor
router.post("/:vendorId/contacts", checkAuth, createContact);

module.exports = router;
