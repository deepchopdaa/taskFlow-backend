const { z } = require("zod");

const createListSchema = z.object({
  boardId: z.string(),

  name: z.string().min(2).max(100),

  position: z.number().optional(),
});

const updateListSchema = z.object({
  name: z.string().min(2).max(100).optional(),

  position: z.number().optional(),
});

module.exports = {
  createListSchema,
  updateListSchema,
};
