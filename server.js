const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection Removed for Local Mode
console.log('Running in Local Mode with JSON file storage');
// const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/bookcycle';
// mongoose.connect(MONGO_URI)...

// Routes
const path = require('path');

// routes
const booksRouter = require('./books');
app.use('/api/books', booksRouter);

// Serve static assets in production
app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
