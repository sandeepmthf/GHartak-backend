import express from 'express';
import { body, param, query, validationResult } from 'express-validator';
import { 
  getRecommendations,
  getVendorInsights,
  getDemandPrediction,
  chatWithAI
} from '../controllers/aiController.js';

const router = express.Router();

// Validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Get product recommendations
router.get(
  '/recommendations',
  [
    query('userId').optional().isString(),
    query('location').optional().isString(),
  ],
  validate,
  getRecommendations
);

// Get vendor insights
router.get(
  '/vendor-insights/:vendorId',
  [param('vendorId').notEmpty().withMessage('Vendor ID is required')],
  validate,
  getVendorInsights
);

// Get demand prediction
router.get(
  '/demand-prediction/:vendorId',
  [param('vendorId').notEmpty().withMessage('Vendor ID is required')],
  validate,
  getDemandPrediction
);

// AI Chat
router.post(
  '/chat',
  [
    body('message').notEmpty().withMessage('Message is required'),
    body('conversationHistory').optional().isArray(),
  ],
  validate,
  chatWithAI
);

export default router;
