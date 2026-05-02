import mongoose from 'mongoose';

const callSchema = new mongoose.Schema(
  {
    caller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['voice', 'video'], required: true },
    status: { type: String, enum: ['started', 'ended'], default: 'started' },
    startedAt: { type: Date, default: Date.now },
    endedAt: Date
  },
  { timestamps: true }
);

export const Call = mongoose.model('Call', callSchema);
