const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv').config();
const app = express();
const mongoose = require('mongoose');
app.use(express.json());
app.use(cors());

const databaseConnection = async () => {
    try {
      const uri = process.env.MONGODB_URI; 
      await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
      console.log("Database connected successfully");
    } catch (error) {
      console.error("Database connection failed:", error);
    }
}

databaseConnection();

const contactSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    phone: {type: String, required: true}
});

const Contact = mongoose.model('Contact', contactSchema);

app.post('/contacts', async (req, res)=>{
    const {name, email, phone} = req.body;
    try {
        const newContact = new Contact({name, email, phone});
        await newContact.save(); 
        res.status(201).send("Contact saved successfully");
    }catch(error) {
        res.status(500);
        res.send("Error saving contact: " + error.message);
    }   
})

app.get('/contacts', async (req, res) => {
    const {page=1, offset=10} = req.query;
    try {
        const contacts = await Contact.find({}).skip((page-1) * offset).limit(parseInt(offset)).exec();
        const totalContacts = await Contact.countDocuments();
        res.status(201);
        res.send({
            contacts, 
            totalContacts, 
            totalPages: Math.ceil(totalContacts / offset),
            currentPage: parseInt(page)
        });
    }catch(error) {
        res.status(500).send("Error fetching contacts: " + error.message);  
    }
})
    
app.delete("/delete/:id", async (req, res)=>{
    const {id} = req.params;
    try {
        await Contact.findByIdAndDelete(id);
        res.status(204).send("Contact deleted successfully");
    } catch (error) {
        res.status(500).send("Error deleting contact: " + error.message);
    }
})

app.listen(5000, () =>{
    console.log("Server is running on http://localhost:5000");
})
