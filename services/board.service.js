const Board = require("../models/board.model");

const createBoard = async (data, userId) => {
  const board = await Board.create({
    name: data.name,
    description: data.description,
    ownerId: userId,

    // owner automatically member
    members: [userId],
  });

  return board;
};

const getBoards = async (userId) => {
  return Board.find({
    members: userId,
  })
    .populate("ownerId", "name email")
    .populate("members", "name email");
};

const getBoardById = async (boardId, userId) => {
  return Board.findOne({
    _id: boardId,
    members: userId,
  })
    .populate("ownerId", "name email")
    .populate("members", "name email");
};

const updateBoard = async (boardId, data, userId) => {
  const board = await Board.findOne({
    _id: boardId,
    ownerId: userId,
  });

  if (!board) {
    throw new Error("Board not found");
  }

  board.name = data.name || board.name;
  board.description = data.description || board.description;

  await board.save();

  return board;
};

const deleteBoard = async (boardId, userId) => {
  const board = await Board.findOne({
    _id: boardId,
    ownerId: userId,
  });

  if (!board) {
    throw new Error("Board not found");
  }

  await Board.findByIdAndDelete(boardId);

  return true;
};

module.exports = {
  createBoard,
  getBoards,
  getBoardById,
  updateBoard,
  deleteBoard,
};
