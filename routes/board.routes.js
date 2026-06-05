const express = require("express");
const router = express.Router();

const boardController = require("../controllers/board.controller");

const authMiddleware = require("../middlewares/auth.middleware");

const validate = require("../middlewares/validate.middleware");

const {
  createBoardSchema,
  updateBoardSchema,
} = require("../validators/board.validation");

router.use(authMiddleware);

router.post("/", validate(createBoardSchema), boardController.createBoard);

router.get("/", boardController.getBoards);

router.get("/:id", boardController.getBoardById);

router.put("/:id", validate(updateBoardSchema), boardController.updateBoard);

router.delete("/:id", boardController.deleteBoard);

module.exports = router;
