const mongoose = require("mongoose");

const ApplicationSchema = new mongoose.Schema(
  {
    freelancingRequestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FreelancingRequest",
      required: true,
    },
    freelancerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    coverLetter: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", ApplicationSchema);