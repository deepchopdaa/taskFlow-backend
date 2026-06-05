const commentService = require("../services/comment.service");

const createComment = async (req, res, next) => {
  try {
    const comment = await commentService.createComment(
      req.body,
      req.user.userId,
    );

    res.status(201).json({
      success: true,
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

const getCommentsByCard = async (req, res, next) => {
  try {
    const comments = await commentService.getCommentsByCard(
      req.params.cardId,
      req.user.userId,
    );

    res.status(200).json({
      success: true,
      data: comments,
    });
  } catch (error) {
    next(error);
  }
};

const getCommentById = async (req, res, next) => {
  try {
    const comment = await commentService.getCommentById(
      req.params.id,
      req.user.userId,
    );

    res.status(200).json({
      success: true,
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

const updateComment = async (req, res, next) => {
  try {
    const comment = await commentService.updateComment(
      req.params.id,
      req.body,
      req.user.userId,
    );

    res.status(200).json({
      success: true,
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

const deleteComment = async (req, res, next) => {
  try {
    await commentService.deleteComment(req.params.id, req.user.userId);

    res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createComment,
  getCommentsByCard,
  getCommentById,
  updateComment,
  deleteComment,
};
