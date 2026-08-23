const User = require("../models/User");
const Conversation = require("../models/Conversation");
const validateChatRequest = require("../validators/chatValidator");
const { generateAIResponse } = require("../services/aiService");

const sendChatMessage = async (req, res) => {
  try {
    const { name, conversationId, message } = req.body;

    // Validate request
    const validation = validateChatRequest({
      name,
      message,
    });

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        errors: validation.errors,
      });
    }

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    // Find existing user or create a new user
    let user = await User.findOne({ name: trimmedName });

    if (!user) {
      user = await User.create({
        name: trimmedName,
      });
    }

    // Find existing conversation or create a new one
    let conversation;

    if (conversationId) {
      conversation = await Conversation.findOne({
        _id: conversationId,
        userId: user._id,
      });

      if (!conversation) {
        return res.status(404).json({
          success: false,
          message: "Conversation not found.",
        });
      }
    } else {
      conversation = await Conversation.create({
        userId: user._id,
        messages: [],
      });
    }

    // Save user's message
    conversation.messages.push({
      role: "user",
      content: trimmedMessage,
    });

    await conversation.save();

    // Convert conversation history to Gemini format
    const aiMessages = conversation.messages.map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

    // Generate AI response
    const aiResponse = await generateAIResponse(aiMessages);

    // Save AI response
    conversation.messages.push({
      role: "assistant",
      content: aiResponse,
    });

    await conversation.save();

    // Return response
    return res.status(200).json({
      success: true,
      data: {
        conversationId: conversation._id,
        response: aiResponse,
      },
    });
  } catch (error) {
    console.error("Chat controller error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while processing your request.",
    });
  }
};

module.exports = {
  sendChatMessage,
};