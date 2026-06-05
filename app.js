const express = require("express");

const authRoutes = require("./routes/auth.routes");
const boardRoutes = require("./routes/board.routes");
const listRoutes = require("./routes/list.routes");
const cardRoutes = require("./routes/card.routes");
const checklistRoutes = require("./routes/checklist.routes");
const commentRoutes = require("./routes/comment.routes");
const cors = require("cors");
const errorHandler = require("./middlewares/error.middleware");

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:5173"],
    credentials: true,
  }),
);

app.use("/api/auth", authRoutes);

app.use("/boards", boardRoutes);

app.use("/lists", listRoutes);

app.use("/card", cardRoutes);

app.use("/checklist", checklistRoutes);

app.use("/comment", commentRoutes);

app.use(errorHandler);

module.exports = app;
