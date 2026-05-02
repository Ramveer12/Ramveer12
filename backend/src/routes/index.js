import { Router } from 'express';
import { register, login } from '../controllers/authController.js';
import { auth } from '../middleware/auth.js';
import { getProfile, updateProfile, discover, likeUser } from '../controllers/profileController.js';
import { sendMessage, getMessages } from '../controllers/chatController.js';
import { startCall, endCall } from '../controllers/callController.js';
import { createOrder, verifyPayment, wallet, userPlan } from '../controllers/walletController.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profile', auth, getProfile);
router.put('/profile', auth, updateProfile);
router.get('/discover', auth, discover);
router.post('/like', auth, likeUser);
router.post('/send-message', auth, sendMessage);
router.get('/messages/:userId', auth, getMessages);
router.post('/start-call', auth, startCall);
router.post('/end-call', auth, endCall);
router.post('/create-order', auth, createOrder);
router.post('/verify-payment', auth, verifyPayment);
router.get('/wallet', auth, wallet);
router.get('/user-plan', auth, userPlan);
router.post('/recharge-wallet', auth, createOrder);

export default router;
