const router = require('express').Router();
const {
  searchBooks,
  saveBook,
  getFavorites,
  removeFavorite
} = require('../controllers/booksController');

router.get('/search', searchBooks);
router.post('/save', saveBook);
router.get('/favorites', getFavorites);
router.delete('/:id', removeFavorite);

module.exports = router;
