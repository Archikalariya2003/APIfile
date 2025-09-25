const express = require('express');
const router = express.Router();
const BooksController = require('../controllers/booksController');

const booksController = new BooksController();

router.get('/', booksController.getAllBooks.bind(booksController));
router.post('/', booksController.addBook.bind(booksController));
router.put('/:id', booksController.updateBook.bind(booksController));
router.delete('/:id', booksController.deleteBook.bind(booksController));

module.exports = router;