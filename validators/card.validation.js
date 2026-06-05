const { z } = require("zod");

const createCardSchema = z.object({
  columnId: z.string(),

  title: z.string().min(2).max(200),

  description: z.string().optional(),

  labels: z.array(z.string()).optional(),

  members: z.array(z.string()).optional(),

  dueDate: z.string().optional(),

  position: z.number().optional(),
});

const updateCardSchema = z.object({
  title: z.string().min(2).max(200).optional(),

  description: z.string().optional(),

  labels: z.array(z.string()).optional(),

  members: z.array(z.string()).optional(),

  dueDate: z.string().optional(),

  position: z.number().optional(),

  columnId: z.string().optional(),
});

module.exports = {
  createCardSchema,
  updateCardSchema,
};
