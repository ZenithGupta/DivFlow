const mongoose = require("mongoose");

const FreelancingRequestSchema = new mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    leadFreelancerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    requiredSkills: {
      type: [String],
      required: true,
    },
    paymentAmount: {
      type: Number,
      required: true,
    },
    // --- NEW FIELD ---
    slots: {
      type: Number,
      required: true,
      min: 1,
    },
    status: {
      type: String,
      enum: ['open', 'closed'],
      default: 'open'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("FreelancingRequest", FreelancingRequestSchema);