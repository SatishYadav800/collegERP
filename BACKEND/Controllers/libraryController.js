import Library from "../models/Library.js";

export const addBook = async (req, res) => {
  try {
    const book = new Library(req.body);
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getBooks = async (req, res) => {
  try {
    const books = await Library.find().populate("issuedTo");
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getBookById = async (req, res) => {
  try {
    const book = await Library.findById(req.params.id).populate("issuedTo");
    res.json(book);
  } catch {
    res.status(404).json({ error: "Book not found" });
  }
};

export const updateBook = async (req, res) => {
  try {
    const book = await Library.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteBook = async (req, res) => {
  try {
    await Library.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};