const boardService = require("../services/board.service");

const createBoard = async (req, res, next) => {
  try {
    const board = await boardService.createBoard(req.body, req.user.userId);

    return res.status(201).json({
      success: true,
      data: board,
    });
  } catch (error) {
    next(error);
  }
};

const getBoards = async (req, res, next) => {
  try {
    const boards = await boardService.getBoards(req.user.userId);

    return res.status(200).json({
      success: true,
      data: boards,
    });
  } catch (error) {
    next(error);
  }
};

const getBoardById = async (req, res, next) => {
  try {
    const board = await boardService.getBoardById(
      req.params.id,
      req.user.userId,
    );

    return res.status(200).json({
      success: true,
      data: board,
    });
  } catch (error) {
    next(error);
  }
};

const updateBoard = async (req, res, next) => {
  try {
    const board = await boardService.updateBoard(
      req.params.id,
      req.body,
      req.user.userId,
    );

    return res.status(200).json({
      success: true,
      data: board,
    });
  } catch (error) {
    next(error);
  }
};

const deleteBoard = async (req, res, next) => {
  try {
    await boardService.deleteBoard(req.params.id, req.user.userId);

    return res.status(200).json({
      success: true,
      message: "Board deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBoard,
  getBoards,
  getBoardById,
  updateBoard,
  deleteBoard,
};
