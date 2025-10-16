import express from "express";
import {
  getBooks,
  getBookById,
  searchBooks,
  addBook,
  patchBook,
  deleleBook,
} from "../controllers/book.controller.js";
import { validateBookExists } from "../middlewares/validateBookExists.js";

const router = express.Router();

router.get("/", getBooks);
router.get("/search", searchBooks);
router.get("/:id", getBookById);
router.post("/", addBook);
router.patch("/:id", validateBookExists, patchBook);
router.delete("/:id", validateBookExists, deleleBook);

export default router;
