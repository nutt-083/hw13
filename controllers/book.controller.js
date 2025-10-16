import { books } from "../data/books.js";
import createError from "http-errors";

export function getBooks(req, res) {
  res.json(books);
}

export function getBookById(req, res) {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    throw createError(404, "Book not found");
  }

  res.json(book);
}

export function searchBooks(req, res) {
  const author = req.query.author;

  if (!author) {
    throw createError(400, "Query parameter 'author' is required");
  }

  const result = books.filter((b) =>
    b.author.toLowerCase().includes(author.toLowerCase())
  );

  res.send(result);
}

export function addBook(req, res) {
  const { title, author } = req.body;

  if (!title || !author) {
    throw createError(400, "Title and author are required");
  }

  const newBook = {
    id: books.length ? books[books.length - 1].id + 1 : 1,
    title,
    author,
  };

  //เอาหนังสือเล่มมา มาต่อท้ายข้อมูลหนังสือเดิม
  books.push(newBook);

  res.status(201).json({
    message: "Book added",
    book: newBook,
  });
}

export function patchBook(req, res) {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  //อัพเดตข้อมูลบางส่วน
  books[index] = { ...books[index], ...req.body };

  res.json({
    message: "Book partially updated",
    book: books[index],
  });
}

export function deleleBook(req, res) {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  //ลบข้อมูลด้วย ตำแหน่งของมูล 1 ตัว
  books.splice(index, 1);

  res.json({
    message: "Book deleted",
  });
}
