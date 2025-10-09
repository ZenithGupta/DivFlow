const mongoose = require("mongoose");

const JobSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    desc: {
      type: String,
      required: true,
    },
    budget: {
      type: Number,
      required: true,
    },
    deliveryTime: {
      type: Number,
      required: true,
    },
    // To track which freelancer was awarded the job
    awardedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    status: {
      type: String,
      enum: ['open', 'awarded', 'completed'],
      default: 'open'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", JobSchema);
