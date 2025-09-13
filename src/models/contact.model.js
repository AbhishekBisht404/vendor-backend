const pool = require('../config/db');

const createContact = async (vendorId, contactData) => {
    const {name, email, phone_number} = contactData;
    const result = await pool.query("INSERT INTO contacts(name, email, phone_number, vendor_id) VALUES($1, $2, $3, $4) RETURNING *", [name, email, phone_number, vendorId]);
    return result.rows[0];
};

module.exports = {
    createContact,
};