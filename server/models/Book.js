const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: String,
    openLibraryId: { type: String, required: true, unique: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', BookSchema);
