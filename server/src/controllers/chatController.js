import { Chat, Message } from '../models/Chat.js';
import ExchangeRequest from '../models/ExchangeRequest.js';

// @desc    Get all chats for user
// @route   GET /api/chat
// @access  Private
export const getChats = async (req, res) => {
  try {
    const chats = await Chat.find({ participants: req.user.id })
      .populate('participants', 'name profileImage')
      .populate('exchangeRequest')
      .sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      chats,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get chat by ID with messages
// @route   GET /api/chat/:id
// @access  Private
export const getChatById = async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.id)
      .populate('participants', 'name profileImage')
      .populate('exchangeRequest');

    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }

    // Check if user is participant
    if (!chat.participants.some(p => p._id.toString() === req.user.id)) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const messages = await Message.find({ chat: req.params.id })
      .populate('sender', 'name profileImage')
      .sort({ createdAt: 1 });

    // Mark messages as read
    await Message.updateMany(
      { chat: req.params.id, sender: { $ne: req.user.id }, read: false },
      { read: true }
    );

    res.status(200).json({
      success: true,
      chat,
      messages,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create or get chat
// @route   POST /api/chat
// @access  Private
export const createChat = async (req, res) => {
  try {
    const { participantId, exchangeRequestId } = req.body;

    // Check if chat already exists
    let chat = await Chat.findOne({
      participants: { $all: [req.user.id, participantId] },
    });

    if (!chat) {
      const participants = [req.user.id, participantId];
      chat = await Chat.create({
        participants,
        exchangeRequest: exchangeRequestId,
      });
    }

    const populatedChat = await Chat.findById(chat._id)
      .populate('participants', 'name profileImage')
      .populate('exchangeRequest');

    res.status(200).json({
      success: true,
      chat: populatedChat,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Send message
// @route   POST /api/chat/:id/message
// @access  Private
export const sendMessage = async (req, res) => {
  try {
    const { content } = req.body;
    const chat = await Chat.findById(req.params.id);

    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }

    // Check if user is participant
    if (!chat.participants.some(p => p.toString() === req.user.id)) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const message = await Message.create({
      chat: req.params.id,
      sender: req.user.id,
      content,
    });

    // Update chat
    chat.lastMessage = content;
    chat.updatedAt = Date.now();
    await chat.save();

    const populatedMessage = await Message.findById(message._id)
      .populate('sender', 'name profileImage');

    res.status(201).json({
      success: true,
      message: populatedMessage,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Mark messages as read
// @route   PUT /api/chat/:id/read
// @access  Private
export const markAsRead = async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.id);

    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }

    // Check if user is participant
    if (!chat.participants.some(p => p.toString() === req.user.id)) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Message.updateMany(
      { chat: req.params.id, sender: { $ne: req.user.id }, read: false },
      { read: true }
    );

    res.status(200).json({
      success: true,
      message: 'Messages marked as read',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
