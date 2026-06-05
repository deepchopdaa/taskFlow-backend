const Card = require("../models/card.model");
const List = require("../models/list.model");
const Board = require("../models/board.model");

const createCard = async (data, userId) => {
  const column = await List.findById(data.columnId);

  if (!column) {
    throw new Error("Column not found");
  }

  const board = await Board.findOne({
    _id: column.boardId,
    members: userId,
  });

  if (!board) {
    throw new Error("Unauthorized");
  }

  let position = data.position;

  if (position === undefined) {
    const count = await Card.countDocuments({
      columnId: data.columnId,
    });

    position = count;
  }

  return Card.create({
    boardId: board._id,
    columnId: data.columnId,
    title: data.title,
    description: data.description,
    labels: data.labels || [],
    members: data.members || [],
    dueDate: data.dueDate,
    position,
  });
};

const getCardsByColumn = async (columnId, userId) => {
  const column = await List.findById(columnId);

  if (!column) {
    throw new Error("Column not found");
  }

  const board = await Board.findOne({
    _id: column.boardId,
    members: userId,
  });

  if (!board) {
    throw new Error("Unauthorized");
  }

  return Card.find({
    columnId,
  })
    .populate("members", "name email")
    .sort({
      position: 1,
    });
};

const getCardById = async (cardId, userId) => {
  const card = await Card.findById(cardId).populate("members", "name email");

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

const updateCard = async (cardId, data, userId) => {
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

  Object.assign(card, data);

  await card.save();

  return card;
};

const deleteCard = async (cardId, userId) => {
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

  await Card.findByIdAndDelete(cardId);

  return true;
};

module.exports = {
  createCard,
  getCardsByColumn,
  getCardById,
  updateCard,
  deleteCard,
};
