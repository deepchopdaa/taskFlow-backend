const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");
const validate = require("../middlewares/validate.middleware");

const commentController = require("../controllers/comment.controller");

const {
  createCommentSchema,
  updateCommentSchema,
} = require("../validators/comment.validation");

router.use(authMiddleware);

router.post(
  "/",
  validate(createCommentSchema),
  commentController.createComment,
);

router.get("/card/:cardId", commentController.getCommentsByCard);

router.get("/:id", commentController.getCommentById);

router.put(
  "/:id",
  validate(updateCommentSchema),
  commentController.updateComment,
);

router.delete("/:id", commentController.deleteComment);

module.exports = router;
