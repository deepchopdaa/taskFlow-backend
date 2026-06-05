const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");

const listController = require("../controllers/list.controller");

const validate = require("../middlewares/validate.middleware");

const {
  createListSchema,
  updateListSchema,
} = require("../validators/list.validation");

router.use(authMiddleware);

router.post("/", validate(createListSchema), listController.createList);

router.get("/board/:boardId", listController.getListsByBoard);

router.get("/:id", listController.getListById);

router.put("/:id", validate(updateListSchema), listController.updateList);

router.delete("/:id", listController.deleteList);

module.exports = router;
