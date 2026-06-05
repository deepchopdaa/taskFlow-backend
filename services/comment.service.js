const Comment = require("../models/comment.model");
const Card = require("../models/card.model");
const Board = require("../models/board.model");

const verifyCardAccess = async (cardId, userId) => {
  const card = await Card.findById(cardId);

  if (!card) {
    throw new Error("Card not found");
  }

  const board = await Board.findOne({
    _id: card.boardId,
    members: userId,
  });

  if (!board) {
    throw new Error("Unauthorized");
  }

  return card;
};

const createComment = async (data, userId) => {
  await verifyCardAccess(data.cardId, userId);

  return Comment.create({
    text: data.text,
    userId,
    cardId: data.cardId,
  });
};

const getCommentsByCard = async (cardId, userId) => {
  await verifyCardAccess(cardId, userId);

  return Comment.find({
    cardId,
  })
    .populate("userId", "name email")
    .sort({
      createdAt: -1,
    });
};

const getCommentById = async (commentId, userId) => {
  const comment = await Comment.findById(commentId).populate(
    "userId",
    "name email",
  );

  if (!comment) {
    throw new Error("Comment not found");
  }

  await verifyCardAccess(comment.cardId, userId);

  return comment;
};

/* Only comment owner can edit. */

const updateComment = async (commentId, data, userId) => {
  const comment = await Comment.findById(commentId);

  if (!comment) {
    throw new Error("Comment not found");
  }

  if (comment.userId.toString() !== userId.toString()) {
    throw new Error("You can only edit your own comments");
  }

  comment.text = data.text;

  await comment.save();

  return comment;
};

const deleteComment = async (commentId, userId) => {
  const comment = await Comment.findById(commentId);

  if (!comment) {
    throw new Error("Comment not found");
  }

  if (comment.userId.toString() !== userId.toString()) {
    throw new Error("You can only delete your own comments");
  }

  await Comment.findByIdAndDelete(commentId);

  return true;
};

module.exports = {
  createComment,
  getCommentsByCard,
  getCommentById,
  updateComment,
  deleteComment,
};
