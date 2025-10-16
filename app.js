import express from "express";
import bookRoutes from "./routes/book.routes.js";
import errorHandler from "./middlewares/errorHandler.js";
import notFound from "./middlewares/notFound.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome Api v0.3.0");
});

app.use("/books", bookRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
