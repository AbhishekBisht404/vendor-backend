const contactModel = require('../models/contact.model');

const createContact = async (req, res) => {
    try {
        const {vendorId} = req.params;
        const newContact = await contactModel.createContact(vendorId, req.body);
        res.status(201).json(newContact);
    } catch(err) {
        console.error(err.message);
        res.status(500).send('Server Error!');
    }
};

module.exports = {
    createContact,
};