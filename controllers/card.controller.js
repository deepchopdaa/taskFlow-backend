const cardService = require("../services/card.service");

const createCard = async (req, res, next) => {
  try {
    const card = await cardService.createCard(req.body, req.user.userId);

    res.status(201).json({
      success: true,
      data: card,
    });
  } catch (error) {
    next(error);
  }
};

const getCardsByColumn = async (req, res, next) => {
  try {
    const cards = await cardService.getCardsByColumn(
      req.params.columnId,
      req.user.userId,
    );

    res.status(200).json({
      success: true,
      data: cards,
    });
  } catch (error) {
    next(error);
  }
};

const getCardById = async (req, res, next) => {
  try {
    const card = await cardService.getCardById(req.params.id, req.user.userId);

    res.status(200).json({
      success: true,
      data: card,
    });
  } catch (error) {
    next(error);
  }
};

const updateCard = async (req, res, next) => {
  try {
    const card = await cardService.updateCard(
      req.params.id,
      req.body,
      req.user.userId,
    );

    res.status(200).json({
      success: true,
      data: card,
    });
  } catch (error) {
    next(error);
  }
};

const deleteCard = async (req, res, next) => {
  try {
    await cardService.deleteCard(req.params.id, req.user.userId);

    res.status(200).json({
      success: true,
      message: "Card deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCard,
  getCardsByColumn,
  getCardById,
  updateCard,
  deleteCard,
};
