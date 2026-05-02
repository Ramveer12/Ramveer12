import { User } from '../models/User.js';

export const getProfile = async (req, res) => res.json(req.user);

export const updateProfile = async (req, res) => {
  const updates = req.body;
  const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true });
  res.json(user);
};

export const discover = async (req, res) => {
  const users = await User.find({ _id: { $ne: req.user._id } }).limit(20);
  res.json(users);
};

export const likeUser = async (req, res) => {
  const { targetUserId } = req.body;
  const me = await User.findById(req.user._id);
  const target = await User.findById(targetUserId);
  if (!target) return res.status(404).json({ message: 'Target user not found' });

  if (!me.likes.includes(target._id)) me.likes.push(target._id);
  if (target.likes.includes(me._id)) {
    if (!me.matches.includes(target._id)) me.matches.push(target._id);
    if (!target.matches.includes(me._id)) target.matches.push(me._id);
    await target.save();
  }
  await me.save();
  res.json({ match: me.matches.includes(target._id) });
};
