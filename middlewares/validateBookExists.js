import { books } from "../data/books.js";
import createError from "http-errors";

export function validateBookExists(req, res, next) {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    throw createError(404, "Book not found");
  }

  next();
}
