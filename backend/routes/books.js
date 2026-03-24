const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// GET all books
router.get('/', (req, res) => {
  const { search, genre } = req.query;
  let books = Book.getAll();

  if (search) {
    books = books.filter(b => 
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  if (genre) {
    books = books.filter(b => b.genre === genre);
  }

  res.json(books);
});

// Recommend by genre (simple: return top by genre)
router.get('/recommend/:genre', (req, res) => {
  const books = Book.getAll().filter(b => b.genre === req.params.genre);
  res.json(books.slice(0, 5)); // Top 5
});

module.exports = router;

