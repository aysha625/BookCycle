const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, './books.json');

// Helper to read data
const readData = () => {
    try {
        const data = fs.readFileSync(dataPath, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
};

// Helper to write data
const writeData = (data) => {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};

// GET all books
router.get('/', (req, res) => {
    const books = readData();
    res.json(books);
});

// POST a new book
router.post('/', (req, res) => {
    const books = readData();
    const newBook = {
        id: Date.now().toString(),
        title: req.body.title,
        author: req.body.author,
        price: Number(req.body.price),
        description: req.body.description,
        condition: req.body.condition,
        type: req.body.type,
        status: 'Available',
        imageUrl: req.body.imageUrl || 'https://via.placeholder.com/150',
        createdAt: new Date().toISOString()
    };

    books.push(newBook);
    writeData(books);
    res.status(201).json(newBook);
});

// GET a specific book
router.get('/:id', (req, res) => {
    const books = readData();
    const book = books.find(b => b.id === req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
});

// DELETE a book
router.delete('/:id', (req, res) => {
    let books = readData();
    const initialLength = books.length;
    books = books.filter(b => b.id !== req.params.id);

    if (books.length === initialLength) return res.status(404).json({ message: 'Book not found' });

    writeData(books);
    res.json({ message: 'Book deleted' });
});

module.exports = router;
