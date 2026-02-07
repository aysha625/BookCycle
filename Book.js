const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String
    },
    condition: {
        type: String,
        enum: ['New', 'Like New', 'Good', 'Used'],
        default: 'Good'
    },
    type: {
        type: String,
        enum: ['Buy', 'Rent'], // Whether this book is for sale or rent
        required: true
    },
    status: {
        type: String,
        enum: ['Available', 'Sold', 'Rented'],
        default: 'Available'
    },
    imageUrl: {
        type: String,
        default: 'https://via.placeholder.com/150'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Book', bookSchema);
