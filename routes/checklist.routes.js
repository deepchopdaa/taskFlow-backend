const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");

const checklistController = require("../controllers/checklist.controller");

const validate = require("../middlewares/validate.middleware");

const {
  createChecklistSchema,
  updateChecklistSchema,
  addItemSchema,
  updateItemSchema,
} = require("../validators/checklist.validation");

router.use(authMiddleware);

/* Routes */

router.post(
  "/",
  validate(createChecklistSchema),
  checklistController.createChecklist,
);

router.get("/card/:cardId", checklistController.getChecklistsByCard);

router.get("/:id", checklistController.getChecklistById);

router.put(
  "/:id",
  validate(updateChecklistSchema),
  checklistController.updateChecklist,
);

router.delete("/:id", checklistController.deleteChecklist);

router.post("/:id/items", validate(addItemSchema), checklistController.addItem);

router.put(
  "/:id/items/:itemId",
  validate(updateItemSchema),
  checklistController.updateItem,
);

router.delete("/:id/items/:itemId", checklistController.deleteItem);

module.exports = router;
