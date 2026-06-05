const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");

const cardController = require("../controllers/card.controller");

const validate = require("../middlewares/validate.middleware");

const {
  createCardSchema,
  updateCardSchema,
} = require("../validators/card.validation");

router.use(authMiddleware);

router.post("/", validate(createCardSchema), cardController.createCard);

router.get("/column/:columnId", cardController.getCardsByColumn);

router.get("/:id", cardController.getCardById);

router.put("/:id", validate(updateCardSchema), cardController.updateCard);

router.delete("/:id", cardController.deleteCard);

module.exports = router;

/* POST   /api/v1/cards

GET    /api/v1/cards/column/:columnId

GET    /api/v1/cards/:id

PUT    /api/v1/cards/:id

DELETE /api/v1/cards/:id */
