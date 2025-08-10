import Message from "../models/message.model.js";

export const sendMessage = async (req, res) => {
  const { groupId, content } = req.body;

  if (!groupId || !content) {
    return res.status(400).json({ message: 'Group ID and message content are required.' });
  }

  try {
    const message = new Message({
      groupId,
      senderId: req.user._id,
      content
    });

    await message.save();
    const populated = await message.populate('senderId', 'username avatar');

    return res.status(201).json({ message: populated });
  } catch (error) {
    console.error('Error sending message:', error.message);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const getGroupMessages = async (req, res) => {
  const { groupId } = req.params;

  try {
    const messages = await Message.find({ groupId })
      .sort({ createdAt: 1 })
      .populate('senderId', 'username avatar');

    return res.status(200).json({ messages });
  } catch (error) {
    console.error('Error fetching messages:', error.message);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
