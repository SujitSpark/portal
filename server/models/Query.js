const mongoose = require("mongoose");
const constant = require("../constant");

const ConversationSubdocument = new mongoose.Schema(
  {
    response: { type: String, required: true },
    from: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

const Query = new mongoose.Schema({
  images : [
    {
      type: String,
    },
  ],
  query: {
    type: String,
    required: true,
    trim: true,
  },
  body: {
    type: String,
    required: true,
    trim: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  addressee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  domain: [
    {
      type: String,
      enum: constant.domain,
    },
  ],
  comments: [
    {
      message: {
        type: String,
      },
      author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
      date: {
        type: Date,
        default: Date.now,
      },
      // slug:{
      //   type: String,
      //   unique: true,
      //   required: true,
      //   trim: true
      // },
      upVotes: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
      ],
      reply: [
        {
          message: {
            type: String,
          },
          author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
          },
          date: {
            type: Date,
            default: Date.now,
          },
        },
      ],
    },
  ],
  openQueryStatus: {
    type: Boolean,
    default: true,
  },
  slug: {
    type: String,
    unique: true,
    required: true,
    trim: true,
  },
  conversation: [ConversationSubdocument],
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    required: true,
  },
});

module.exports = mongoose.model("Queries", Query);
