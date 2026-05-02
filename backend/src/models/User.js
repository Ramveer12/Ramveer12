import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true, sparse: true },
    phone: { type: String, unique: true, sparse: true },
    password: String,
    age: Number,
    gender: String,
    location: String,
    bio: String,
    interests: [String],
    profilePhoto: String,
    isVerified: { type: Boolean, default: false },
    plan: { type: String, enum: ['free', 'monthly', 'yearly'], default: 'free' },
    walletBalance: { type: Number, default: 0 },
    dailyChatCount: { type: Number, default: 0 },
    lastChatReset: { type: Date, default: Date.now },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    matches: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);
