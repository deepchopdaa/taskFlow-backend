const checklistService = require("../services/checklist.service");

const createChecklist = async (req, res, next) => {
  try {
    const checklist = await checklistService.createChecklist(
      req.body,
      req.user.userId,
    );

    res.status(201).json({
      success: true,
      data: checklist,
    });
  } catch (error) {
    next(error);
  }
};

const getChecklistsByCard = async (req, res, next) => {
  try {
    const checklists = await checklistService.getChecklistsByCard(
      req.params.cardId,
      req.user.userId,
    );

    res.status(200).json({
      success: true,
      data: checklists,
    });
  } catch (error) {
    next(error);
  }
};

const getChecklistById = async (req, res, next) => {
  try {
    const checklist = await checklistService.getChecklistById(
      req.params.id,
      req.user.userId,
    );

    res.status(200).json({
      success: true,
      data: checklist,
    });
  } catch (error) {
    next(error);
  }
};

const updateChecklist = async (req, res, next) => {
  try {
    const checklist = await checklistService.updateChecklist(
      req.params.id,
      req.body,
      req.user.userId,
    );

    res.status(200).json({
      success: true,
      data: checklist,
    });
  } catch (error) {
    next(error);
  }
};

const deleteChecklist = async (req, res, next) => {
  try {
    await checklistService.deleteChecklist(req.params.id, req.user.userId);

    res.status(200).json({
      success: true,
      message: "Checklist deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const addItem = async (req, res, next) => {
  try {
    const checklist = await checklistService.addItem(
      req.params.id,
      req.body,
      req.user.userId,
    );

    res.status(200).json({
      success: true,
      data: checklist,
    });
  } catch (error) {
    next(error);
  }
};

const updateItem = async (req, res, next) => {
  try {
    const checklist = await checklistService.updateItem(
      req.params.id,
      req.params.itemId,
      req.body,
      req.user.userId,
    );

    res.status(200).json({
      success: true,
      data: checklist,
    });
  } catch (error) {
    next(error);
  }
};

const deleteItem = async (req, res, next) => {
  try {
    const checklist = await checklistService.deleteItem(
      req.params.id,
      req.params.itemId,
      req.user.userId,
    );

    res.status(200).json({
      success: true,
      data: checklist,
    });
  } catch (error) {
    next(error);
  }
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
