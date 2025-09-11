const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Define the schema and model for a Contact
const contactSchema = new mongoose.Schema({
    firstName: String,
    lastName: String,
    email: String,
    favoriteColor: String,
    birthday: String
});

const Contact = mongoose.model('Contact', contactSchema);

// GET all contacts
router.get('/', async (req, res) => {
    try {
        const contacts = await Contact.find();
        res.status(200).json(contacts);
    } catch (err) {
        res.status(500).json({ error: 'Failed to retrieve contacts.' });
    }
});

// GET a single contact by ID
router.get('/:id', async (req, res) => {
    try {
        const contactId = req.params.id;
        
        if (!mongoose.Types.ObjectId.isValid(contactId)) {
            return res.status(400).json({ error: 'Invalid contact ID.' });
        }
        
        const contact = await Contact.findById(contactId);

        if (!contact) {
            return res.status(404).json({ error: 'Contact not found.' });
        }

        res.status(200).json(contact);
    } catch (err) {
        res.status(500).json({ error: 'Failed to retrieve contact.' });
    }
});

module.exports = router;