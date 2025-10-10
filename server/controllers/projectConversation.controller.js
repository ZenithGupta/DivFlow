const ProjectConversation = require("../models/projectConversation.model.js");
const ProjectMessage = require("../models/projectMessage.model.js");
const Project = require("../models/project.model.js");
const createError = require("../utils/createError");

// Create or get a conversation between two users within a project
exports.createOrGetConversation = async (req, res, next) => {
    try {
        const { projectId, recipientId } = req.body;
        const project = await Project.findById(projectId);

        if (!project) return next(createError(404, "Project not found."));

        // Authorization checks
        const isUserClient = project.clientId.toString() === req.user.id;
        const isUserLead = project.leadFreelancerId.toString() === req.user.id;
        const isUserOnTeam = project.team.map(id => id.toString()).includes(req.user.id);

        if (!isUserOnTeam && !isUserClient) {
            return next(createError(403, "You are not part of this project."));
        }

        // Define a unique ID for the conversation
        const sortedIds = [req.user.id, recipientId].sort();
        const conversationId = `${projectId}_${sortedIds[0]}_${sortedIds[1]}`;

        // Find existing or create a new conversation
        const conversation = await ProjectConversation.findOneAndUpdate(
            { conversationId },
            { 
                $setOnInsert: { 
                    conversationId, 
                    projectId, 
                    participants: [req.user.id, recipientId],
                    readBy: [req.user.id]
                } 
            },
            { new: true, upsert: true }
        );

        res.status(200).json(conversation);
    } catch (err) {
        next(err);
    }
};

// Get all conversations for a user within a specific project
exports.getProjectConversations = async (req, res, next) => {
    try {
        const conversations = await ProjectConversation.find({
            projectId: req.params.projectId,
            participants: req.user.id,
        }).populate("participants", "username img");
        res.status(200).json(conversations);
    } catch (err) {
        next(err);
    }
};

// Send a message in a project conversation
exports.sendMessage = async (req, res, next) => {
    try {
        const newMessage = new ProjectMessage({
            projectConversationId: req.params.conversationId,
            senderId: req.user.id,
            text: req.body.text,
        });

        const savedMessage = await newMessage.save();

        await ProjectConversation.findByIdAndUpdate(req.params.conversationId, {
            lastMessage: req.body.text,
            $set: { readBy: [req.user.id] } // Only sender has read it
        });
        
        res.status(201).json(savedMessage);
    } catch (err) {
        next(err);
    }
};

// Get all messages for a specific project conversation
exports.getMessages = async (req, res, next) => {
    try {
        const messages = await ProjectMessage.find({
            projectConversationId: req.params.conversationId,
        }).populate("senderId", "username img");

        // Mark as read by current user
        await ProjectConversation.findByIdAndUpdate(req.params.conversationId, {
            $addToSet: { readBy: req.user.id }
        });
        
        res.status(200).json(messages);
    } catch (err) {
        next(err);
    }
};