const axios = require('axios');
const Book = require('../models/Book');

// GET /api/books/search?q=term
exports.searchBooks = async (req, res) => {
  try {
    const query = (req.query.q || '').trim();
    if (!query) return res.json([]);

    const response = await axios.get(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}`
    );

    const books = response.data.docs.slice(0, 10).map(b => ({
      title: b.title,
      author: b.author_name?.[0] || 'Unknown',
      openLibraryId: b.key
    }));

    res.json(books);
  } catch (err) {
    res.status(500).json({ error: 'Failed to search books' });
  }
};

// POST /api/books/save
exports.saveBook = async (req, res) => {
  try {
    const { title, author, openLibraryId } = req.body;
    if (!openLibraryId) {
      return res.status(400).json({ error: 'openLibraryId required' });
    }

    const existing = await Book.findOne({ openLibraryId });
    if (existing) return res.json(existing);

    const book = await Book.create({ title, author, openLibraryId });
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save book' });
  }
};

// GET /api/books/favorites
exports.getFavorites = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load favorites' });
  }
};

// DELETE /api/books/:id
exports.removeFavorite = async (req, res) => {
  try {
    await Book.deleteOne({ _id: req.params.id });
    res.sendStatus(204);
  } catch (err) {
    res.status(500).json({ error: 'Failed to remove favorite' });
  }
};
