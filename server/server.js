const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000; // ✅ Changed to 5000 so React (3000) won't conflict

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/contactFormDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected'))
.catch((err) => console.log('❌ MongoDB connection error:', err));

// Schema and Model
const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
});

const Contact = mongoose.model('Contact', contactSchema);

// Route
app.post('/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    console.log(`📩 New message received:
    Name: ${name}
    Email: ${email}
    Message: ${message}`);

    const newContact = new Contact({ name, email, message });
    await newContact.save();

    res.status(200).json({ message: 'Message sent successfully' });
  } catch (error) {
    console.error('❌ Error saving contact:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
