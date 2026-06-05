const List = require("../models/list.model");
const Board = require("../models/board.model");

const createList = async (data, userId) => {
  const board = await Board.findOne({
    _id: data.boardId,
    members: userId,
  });

  if (!board) {
    throw new Error("Board not found");
  }

  let position = data.position;

  if (position === undefined) {
    const count = await List.countDocuments({
      boardId: data.boardId,
    });

    position = count;
  }

  const list = await List.create({
    boardId: data.boardId,
    name: data.name,
    position,
  });

  return list;
};

const getListsByBoard = async (boardId, userId) => {
  const board = await Board.findOne({
    _id: boardId,
    members: userId,
  });

  if (!board) {
    throw new Error("Board not found");
  }

  return List.find({ boardId }).sort({
    position: 1,
  });
};

const getListById = async (listId, userId) => {
  const list = await List.findById(listId);

  if (!list) {
    throw new Error("List not found");
  }

  const board = await Board.findOne({
    _id: list.boardId,
    members: userId,
  });

  if (!board) {
    throw new Error("Unauthorized");
  }

  return list;
};

const updateList = async (listId, data, userId) => {
  const list = await List.findById(listId);

  if (!list) {
    throw new Error("List not found");
  }

  const board = await Board.findOne({
    _id: list.boardId,
    members: userId,
  });

  if (!board) {
    throw new Error("Unauthorized");
  }

  if (data.name !== undefined) {
    list.name = data.name;
  }

  if (data.position !== undefined) {
    list.position = data.position;
  }

  await list.save();

  return list;
};

const deleteList = async (listId, userId) => {
  const list = await List.findById(listId);

  if (!list) {
    throw new Error("List not found");
  }

  const board = await Board.findOne({
    _id: list.boardId,
    members: userId,
  });

  if (!board) {
    throw new Error("Unauthorized");
  }

  await List.findByIdAndDelete(listId);

  return true;
};

module.exports = {
  createList,
  getListsByBoard,
  getListById,
  updateList,
  deleteList,
};
