const listService = require("../services/list.service");

const createList = async (req, res, next) => {
  try {
    const list = await listService.createList(req.body, req.user.userId);

    res.status(201).json({
      success: true,
      data: list,
    });
  } catch (error) {
    next(error);
  }
};

const getListsByBoard = async (req, res, next) => {
  try {
    const lists = await listService.getListsByBoard(
      req.params.boardId,
      req.user.userId,
    );

    res.status(200).json({
      success: true,
      data: lists,
    });
  } catch (error) {
    next(error);
  }
};

const getListById = async (req, res, next) => {
  try {
    const list = await listService.getListById(req.params.id, req.user.userId);

    res.status(200).json({
      success: true,
      data: list,
    });
  } catch (error) {
    next(error);
  }
};

const updateList = async (req, res, next) => {
  try {
    const list = await listService.updateList(
      req.params.id,
      req.body,
      req.user.userId,
    );

    res.status(200).json({
      success: true,
      data: list,
    });
  } catch (error) {
    next(error);
  }
};

const deleteList = async (req, res, next) => {
  try {
    await listService.deleteList(req.params.id, req.user.userId);

    res.status(200).json({
      success: true,
      message: "List deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createList,
  getListsByBoard,
  getListById,
  updateList,
  deleteList,
};
