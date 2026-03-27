const Message = require('../models/Message');

// @desc    Send a message
// @route   POST /api/messages
// @access  Private
const sendMessage = async (req, res) => {
    const { receiverId, content } = req.body;
    try {
        const message = await Message.create({
            senderId: req.user._id,
            receiverId,
            content,
        });
        res.status(201).json(message);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get messages between current user and another user
// @route   GET /api/messages/:userId
// @access  Private
const getMessages = async (req, res) => {
    try {
        const messages = await Message.find({
            $or: [
                { senderId: req.user._id, receiverId: req.params.userId },
                { senderId: req.params.userId, receiverId: req.user._id }
            ]
        }).sort({ createdAt: 1 });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Get conversations list (users who have messaged the current user)
// @route   GET /api/messages/conversations/list
// @access  Private
const getConversations = async (req, res) => {
    try {
        const messages = await Message.find({
            $or: [{ senderId: req.user._id }, { receiverId: req.user._id }]
        })
            .populate('senderId', 'name')
            .populate('receiverId', 'name')
            .sort({ createdAt: -1 });

        // Extract unique users
        const usersMap = new Map();
        messages.forEach(msg => {
            const otherUser = msg.senderId._id.toString() === req.user._id.toString() ? msg.receiverId : msg.senderId;
            if (!usersMap.has(otherUser._id.toString())) {
                usersMap.set(otherUser._id.toString(), otherUser);
            }
        });

        res.json(Array.from(usersMap.values()));
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { sendMessage, getMessages, getConversations };
