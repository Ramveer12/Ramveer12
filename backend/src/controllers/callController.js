import { Call } from '../models/Call.js';

export const startCall = async (req, res) => {
  const { receiver, type } = req.body;
  const call = await Call.create({ caller: req.user._id, receiver, type });
  res.json(call);
};

export const endCall = async (req, res) => {
  const { callId } = req.body;
  const call = await Call.findByIdAndUpdate(callId, { status: 'ended', endedAt: new Date() }, { new: true });
  res.json(call);
};
