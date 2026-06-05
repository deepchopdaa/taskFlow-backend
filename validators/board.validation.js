const { z } = require("zod");

const createBoardSchema = z.object({
  name: z.string().min(3, "Board name must be at least 3 characters").max(100),

  description: z.string().optional(),
});

const updateBoardSchema = z.object({
  name: z.string().min(3).max(100).optional(),

  description: z.string().optional(),
});

module.exports = {
  createBoardSchema,
  updateBoardSchema,
};
