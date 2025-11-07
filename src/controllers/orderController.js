import { AppError } from '../middleware/errorHandler.js';
import { v4 as uuidv4 } from 'crypto';

// In-memory storage (replace with database in production)
const orders = new Map();

export const createOrder = async (req, res, next) => {
  try {
    const { vendorId, items, total, deliveryAddress, customerName, customerPhone, customerEmail } = req.body;

    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const newOrder = {
      id: orderId,
      vendorId,
      items,
      total,
      deliveryAddress,
      customerName,
      customerPhone,
      customerEmail: customerEmail || null,
      status: 'pending',
      paymentStatus: 'pending',
      paymentMethod: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    orders.set(orderId, newOrder);

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: newOrder
    });
  } catch (error) {
    next(error);
  }
};

export const getOrder = async (req, res, next) => {
  try {
    const { orderId } = req.params;

    const order = orders.get(orderId);

    if (!order) {
      throw new AppError('Order not found', 404);
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

export const getAllOrders = async (req, res, next) => {
  try {
    const { vendorId, status, customerPhone } = req.query;

    let filteredOrders = Array.from(orders.values());

    // Apply filters
    if (vendorId) {
      filteredOrders = filteredOrders.filter(order => order.vendorId === vendorId);
    }

    if (status) {
      filteredOrders = filteredOrders.filter(order => order.status === status);
    }

    if (customerPhone) {
      filteredOrders = filteredOrders.filter(order => order.customerPhone === customerPhone);
    }

    // Sort by creation date (newest first)
    filteredOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      success: true,
      count: filteredOrders.length,
      data: filteredOrders
    });
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const order = orders.get(orderId);

    if (!order) {
      throw new AppError('Order not found', 404);
    }

    order.status = status;
    order.updatedAt = new Date().toISOString();

    orders.set(orderId, order);

    res.json({
      success: true,
      message: 'Order status updated successfully',
      data: order
    });
  } catch (error) {
    next(error);
  }
};

// Helper function to get orders for AI analytics
export const getOrdersForAnalytics = (vendorId) => {
  const vendorOrders = Array.from(orders.values()).filter(
    order => order.vendorId === vendorId
  );
  return vendorOrders;
};
