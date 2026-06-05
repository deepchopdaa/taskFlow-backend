const Checklist = require("../models/checklist.model");
const Card = require("../models/card.model");
const Board = require("../models/board.model");

const verifyAccess = async (cardId, userId) => {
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

const createChecklist = async (data, userId) => {
  await verifyAccess(data.cardId, userId);

  return Checklist.create({
    cardId: data.cardId,
    title: data.title,
    items: [],
  });
};

const getChecklistsByCard = async (cardId, userId) => {
  await verifyAccess(cardId, userId);

  return Checklist.find({
    cardId,
  });
};

const getChecklistById = async (checklistId, userId) => {
  const checklist = await Checklist.findById(checklistId);

  if (!checklist) {
    throw new Error("Checklist not found");
  }

  await verifyAccess(checklist.cardId, userId);

  return checklist;
};

const updateChecklist = async (checklistId, data, userId) => {
  const checklist = await Checklist.findById(checklistId);

  if (!checklist) {
    throw new Error("Checklist not found");
  }

  await verifyAccess(checklist.cardId, userId);

  if (data.title !== undefined) {
    checklist.title = data.title;
  }

  await checklist.save();

  return checklist;
};

const deleteChecklist = async (checklistId, userId) => {
  const checklist = await Checklist.findById(checklistId);

  if (!checklist) {
    throw new Error("Checklist not found");
  }

  await verifyAccess(checklist.cardId, userId);

  await Checklist.findByIdAndDelete(checklistId);

  return true;
};

const addItem = async (checklistId, data, userId) => {
  const checklist = await Checklist.findById(checklistId);

  if (!checklist) {
    throw new Error("Checklist not found");
  }

  await verifyAccess(checklist.cardId, userId);

  checklist.items.push({
    text: data.text,
    completed: false,
  });

  await checklist.save();

  return checklist;
};

const updateItem = async (checklistId, itemId, data, userId) => {
  const checklist = await Checklist.findById(checklistId);

  if (!checklist) {
    throw new Error("Checklist not found");
  }

  await verifyAccess(checklist.cardId, userId);

  const item = checklist.items.id(itemId);

  if (!item) {
    throw new Error("Item not found");
  }

  if (data.text !== undefined) {
    item.text = data.text;
  }

  if (data.completed !== undefined) {
    item.completed = data.completed;
  }

  await checklist.save();

  return checklist;
};

const deleteItem = async (checklistId, itemId, userId) => {
  const checklist = await Checklist.findById(checklistId);

  if (!checklist) {
    throw new Error("Checklist not found");
  }

  await verifyAccess(checklist.cardId, userId);

  checklist.items.pull(itemId);

  await checklist.save();

  return checklist;
};

module.exports = {
  createChecklist,
  getChecklistsByCard,
  getChecklistById,
  updateChecklist,
  deleteChecklist,
  addItem,
  updateItem,
  deleteItem,
};
