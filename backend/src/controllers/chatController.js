import { Message } from '../models/Message.js';

const enforceFreeLimit = (user) => {
  const now = new Date();
  if (new Date(user.lastChatReset).toDateString() !== now.toDateString()) {
    user.dailyChatCount = 0;
    user.lastChatReset = now;
  }
  if (user.plan === 'free' && user.dailyChatCount >= 5) return false;
  user.dailyChatCount += 1;
  return true;
};

export const sendMessage = async (req, res) => {
  const { to, text, imageUrl } = req.body;
  if (!enforceFreeLimit(req.user)) return res.status(403).json({ message: 'Daily chat limit reached' });
  await req.user.save();
  const message = await Message.create({ from: req.user._id, to, text, imageUrl });
  res.json(message);
};

export const getMessages = async (req, res) => {
  const { userId } = req.params;
  const messages = await Message.find({
    $or: [
      { from: req.user._id, to: userId },
      { from: userId, to: req.user._id }
    ]
  }).sort({ createdAt: 1 });
  res.json(messages);
};
