const Conversation = require("../models/conversation.model");
const createError = require("../utils/createError");

// FIX: This function is now more robust.
// It first checks if a conversation already exists before creating a new one.
exports.createConversation = async (req, res, next) => {
  const newConversation = new Conversation({
    id: req.user.isSeller ? req.user.id + req.body.to : req.body.to + req.user.id,
    sellerId: req.user.isSeller ? req.user.id : req.body.to,
    buyerId: req.user.isSeller ? req.body.to : req.user.id,
    readBySeller: req.user.isSeller,
    readByBuyer: !req.user.isSeller,
  });

  try {
    const savedConversation = await newConversation.save();
    res.status(201).send(savedConversation);
  } catch (err) {
    // Handle cases where a conversation might already exist (due to unique 'id')
    if (err.code === 11000) {
        // If it already exists, we can try to find and return it, or just send a conflict status
        const existingConversation = await Conversation.findOne({ id: newConversation.id });
        if (existingConversation) {
            return res.status(200).send(existingConversation);
        }
    }
    next(err);
  }
};

exports.getConversations = async (req, res, next) => {
  try {
    const conversations = await Conversation.find(
      req.user.isSeller ? { sellerId: req.user.id } : { buyerId: req.user.id }
    )
      // FIX: Added sorting to show the most recently updated conversations first.
      .sort({ updatedAt: -1 })
      .populate("sellerId", "username isSeller")
      .populate("buyerId", "username isSeller");
    res.status(200).json({ success: true, data: conversations });
  } catch (err) {
    next(err);
  }
};

exports.getConversation = async (req, res, next) => {
  try {
    const conversation = await Conversation.findOne({ id: req.params.id });
    if (!conversation)
      return next(createError(404, "Conversation not found"));
    res.status(200).json({ success: true, data: conversation });
  } catch (err) {
    next(err);
  }
};

exports.updateConversation = async (req, res, next) => {
  try {
    const updatedConversation = await Conversation.findOneAndUpdate(
      { id: req.params.id },
      {
        $set: {
          // seller reads buyer's message and vice versa
          ...(req.user.isSeller ? { readBySeller: true } : { readByBuyer: true }),
        },
      },
      { new: true }
    );
    res.status(200).json({ success: true, data: updatedConversation });
  } catch (err) {
    next(err);
  }
};
