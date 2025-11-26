const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const MsgBoardSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    creator: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    settings: {
      showAuthorNames: {
        type: Boolean,
        default: true,
      },
      isAnonymous: {
        type: Boolean,
        default: false,
      },
    },
  },

  { timestamps: true }
);

module.exports = mongoose.model("MsgBoard", MsgBoardSchema);
