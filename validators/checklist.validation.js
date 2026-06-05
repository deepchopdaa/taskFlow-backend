const { z } = require("zod");

const checklistItemSchema = z.object({
  text: z.string().min(1).max(500),

  completed: z.boolean().optional(),
});

const createChecklistSchema = z.object({
  cardId: z.string(),

  title: z.string().min(2).max(200),
});

const updateChecklistSchema = z.object({
  title: z.string().min(2).max(200).optional(),
});

const addItemSchema = z.object({
  text: z.string().min(1).max(500),
});

const updateItemSchema = z.object({
  text: z.string().min(1).max(500).optional(),

  completed: z.boolean().optional(),
});

module.exports = {
  createChecklistSchema,
  updateChecklistSchema,
  addItemSchema,
  updateItemSchema,
};
