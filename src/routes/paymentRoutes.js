import express from 'express';
import { body, validationResult } from 'express-validator';
import { 
  createRazorpayOrder, 
  verifyRazorpayPayment,
  confirmCOD,
  getPaymentStats
} from '../controllers/paymentController.js';

const router = express.Router();

// Validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Create Razorpay order
router.post(
  '/create-razorpay-order',
  [
    body('amount').isNumeric().withMessage('Amount must be a number'),
    body('orderId').notEmpty().withMessage('Order ID is required'),
  ],
  validate,
  createRazorpayOrder
);

// Verify Razorpay payment
router.post(
  '/verify-razorpay',
  [
    body('razorpay_order_id').notEmpty().withMessage('Razorpay order ID is required'),
    body('razorpay_payment_id').notEmpty().withMessage('Razorpay payment ID is required'),
    body('razorpay_signature').notEmpty().withMessage('Razorpay signature is required'),
  ],
  validate,
  verifyRazorpayPayment
);

// Confirm COD payment
router.post(
  '/confirm-cod',
  [
    body('orderId').notEmpty().withMessage('Order ID is required'),
  ],
  validate,
  confirmCOD
);

// Get payment statistics
router.get('/stats', getPaymentStats);

export default router;
