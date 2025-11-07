import express from 'express';
import { body, param, validationResult } from 'express-validator';
import { AppError } from '../middleware/errorHandler.js';
import { 
  createOrder, 
  getOrder, 
  getAllOrders, 
  updateOrderStatus 
} from '../controllers/orderController.js';

const router = express.Router();

// Validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Create new order
router.post(
  '/',
  [
    body('vendorId').notEmpty().withMessage('Vendor ID is required'),
    body('items').isArray({ min: 1 }).withMessage('Items array is required'),
    body('total').isNumeric().withMessage('Total must be a number'),
    body('deliveryAddress').notEmpty().withMessage('Delivery address is required'),
    body('customerName').notEmpty().withMessage('Customer name is required'),
    body('customerPhone').notEmpty().withMessage('Customer phone is required'),
  ],
  validate,
  createOrder
);

// Get single order
router.get(
  '/:orderId',
  [param('orderId').notEmpty().withMessage('Order ID is required')],
  validate,
  getOrder
);

// Get all orders (with optional filters)
router.get('/', getAllOrders);

// Update order status
router.patch(
  '/:orderId',
  [
    param('orderId').notEmpty().withMessage('Order ID is required'),
    body('status').isIn(['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'])
      .withMessage('Invalid status value')
  ],
  validate,
  updateOrderStatus
);

export default router;
