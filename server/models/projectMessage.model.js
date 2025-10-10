const mongoose = require("mongoose");

const ProjectMessageSchema = new mongoose.Schema({
    projectConversationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ProjectConversation",
        required: true,
    },
    senderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    text: {
        type: String,
        required: true,
    },
}, { timestamps: true });

module.exports = mongoose.model("ProjectMessage", ProjectMessageSchema);