import express from 'express';
import { param, query, validationResult } from 'express-validator';
import { 
  getAllVendors,
  getVendorById,
  getVendorProducts
} from '../controllers/vendorController.js';

const router = express.Router();

// Validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Get all vendors
router.get(
  '/',
  [
    query('category').optional().isString(),
    query('location').optional().isString(),
  ],
  validate,
  getAllVendors
);

// Get vendor by ID
router.get(
  '/:vendorId',
  [param('vendorId').notEmpty().withMessage('Vendor ID is required')],
  validate,
  getVendorById
);

// Get vendor products
router.get(
  '/:vendorId/products',
  [param('vendorId').notEmpty().withMessage('Vendor ID is required')],
  validate,
  getVendorProducts
);

export default router;
