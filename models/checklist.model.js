const mongoose = require("mongoose");

const checklistItemSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },

    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    _id: true,
  },
);

const checklistSchema = new mongoose.Schema(
  {
    cardId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Card",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 200,
    },

    items: [checklistItemSchema],
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Checklist", checklistSchema);
