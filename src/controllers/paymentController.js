import Razorpay from 'razorpay';
import crypto from 'crypto';
import { AppError } from '../middleware/errorHandler.js';

// Initialize Razorpay
let razorpay = null;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
}

// In-memory payment storage
const payments = new Map();

export const createRazorpayOrder = async (req, res, next) => {
  try {
    if (!razorpay) {
      throw new AppError('Razorpay not configured. Please add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to .env', 500);
    }

    const { amount, orderId } = req.body;

    const options = {
      amount: amount * 100, // Convert to paise
      currency: 'INR',
      receipt: orderId,
      notes: {
        orderId: orderId
      }
    };

    const razorpayOrder = await razorpay.orders.create(options);

    // Store payment info
    payments.set(razorpayOrder.id, {
      razorpayOrderId: razorpayOrder.id,
      orderId,
      amount,
      status: 'created',
      createdAt: new Date().toISOString()
    });

    res.json({
      success: true,
      data: {
        id: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        orderId: orderId
      }
    });
  } catch (error) {
    next(error);
  }
};

export const verifyRazorpayPayment = async (req, res, next) => {
  try {
    if (!razorpay) {
      throw new AppError('Razorpay not configured', 500);
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    // Verify signature
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    const isValid = expectedSignature === razorpay_signature;

    if (!isValid) {
      throw new AppError('Invalid payment signature', 400);
    }

    // Update payment status
    const payment = payments.get(razorpay_order_id);
    if (payment) {
      payment.status = 'verified';
      payment.paymentId = razorpay_payment_id;
      payment.verifiedAt = new Date().toISOString();
      payments.set(razorpay_order_id, payment);
    }

    res.json({
      success: true,
      message: 'Payment verified successfully',
      data: {
        orderId: payment?.orderId,
        paymentId: razorpay_payment_id
      }
    });
  } catch (error) {
    next(error);
  }
};

export const confirmCOD = async (req, res, next) => {
  try {
    const { orderId } = req.body;

    const paymentId = `COD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    payments.set(paymentId, {
      paymentId,
      orderId,
      method: 'COD',
      status: 'confirmed',
      createdAt: new Date().toISOString()
    });

    res.json({
      success: true,
      message: 'COD order confirmed',
      data: {
        paymentId,
        orderId,
        method: 'COD'
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getPaymentStats = async (req, res, next) => {
  try {
    const allPayments = Array.from(payments.values());

    const stats = {
      totalPayments: allPayments.length,
      verifiedPayments: allPayments.filter(p => p.status === 'verified').length,
      codPayments: allPayments.filter(p => p.method === 'COD').length,
      totalRevenue: allPayments
        .filter(p => p.status === 'verified' || p.method === 'COD')
        .reduce((sum, p) => sum + (p.amount || 0), 0)
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
};
