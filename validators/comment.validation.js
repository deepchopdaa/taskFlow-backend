const { z } = require("zod");

const createCommentSchema = z.object({
  cardId: z.string(),

  text: z.string().trim().min(1, "Comment is required").max(2000),
});

const updateCommentSchema = z.object({
  text: z.string().trim().min(1).max(2000),
});

module.exports = {
  createCommentSchema,
  updateCommentSchema,
};
