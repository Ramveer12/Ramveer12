import { v4 as uuidv4 } from 'uuid';
import { Transaction } from '../models/Transaction.js';
import { createCashfreeOrder, fetchPaymentStatus } from '../services/cashfree.js';
import { User } from '../models/User.js';

export const createOrder = async (req, res) => {
  const { amount, type, plan } = req.body;
  const orderId = `ord_${uuidv4()}`;
  await Transaction.create({ user: req.user._id, type, amount, orderId, metadata: { plan } });
  const order = await createCashfreeOrder({
    orderId,
    amount,
    customer: { id: String(req.user._id), email: req.user.email, phone: req.user.phone }
  });
  res.json(order);
};

export const verifyPayment = async (req, res) => {
  const { orderId } = req.body;
  const tx = await Transaction.findOne({ orderId, user: req.user._id });
  if (!tx) return res.status(404).json({ message: 'Transaction not found' });
  const payments = await fetchPaymentStatus(orderId);
  const paid = payments?.some((p) => p.payment_status === 'SUCCESS');
  tx.status = paid ? 'success' : 'failed';
  await tx.save();
  if (paid) {
    const user = await User.findById(req.user._id);
    if (tx.type === 'recharge') user.walletBalance += tx.amount;
    if (tx.type === 'premium') user.plan = tx.metadata?.plan || 'monthly';
    await user.save();
  }
  res.json({ success: paid });
};

export const wallet = async (req, res) => {
  const txs = await Transaction.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ balance: req.user.walletBalance, transactions: txs });
};

export const userPlan = async (req, res) => {
  res.json({ plan: req.user.plan });
};
