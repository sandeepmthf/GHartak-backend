import OpenAI from 'openai';
import { AppError } from '../middleware/errorHandler.js';
import { getOrdersForAnalytics } from './orderController.js';

// Initialize OpenAI
let openai = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

// Mock product data for recommendations
const mockProducts = [
  { id: 'p1', name: 'Fresh Tomatoes', category: 'Vegetables', price: 40, popularity: 95 },
  { id: 'p2', name: 'Potatoes', category: 'Vegetables', price: 30, popularity: 88 },
  { id: 'p3', name: 'Onions', category: 'Vegetables', price: 35, popularity: 92 },
  { id: 'p7', name: 'Rice (Basmati)', category: 'Grains', price: 120, popularity: 85 },
  { id: 'p11', name: 'Fresh Apples', category: 'Fruits', price: 150, popularity: 78 },
  { id: 'p12', name: 'Bananas', category: 'Fruits', price: 50, popularity: 90 },
];

export const getRecommendations = async (req, res, next) => {
  try {
    const { userId, location } = req.query;

    // Simple recommendation algorithm based on popularity
    const recommendations = mockProducts
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, 5)
      .map(product => ({
        ...product,
        reason: 'Popular in your area'
      }));

    res.json({
      success: true,
      data: {
        recommendations,
        algorithmUsed: 'popularity-based',
        location: location || 'default'
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getVendorInsights = async (req, res, next) => {
  try {
    const { vendorId } = req.params;

    // Get vendor orders
    const vendorOrders = getOrdersForAnalytics(vendorId);

    // Calculate insights
    const totalOrders = vendorOrders.length;
    const totalRevenue = vendorOrders.reduce((sum, order) => sum + order.total, 0);

    // Product analysis
    const productStats = {};
    vendorOrders.forEach(order => {
      order.items.forEach(item => {
        const productId = item.product.id;
        if (!productStats[productId]) {
          productStats[productId] = {
            productId,
            productName: item.product.name,
            totalQuantity: 0,
            totalRevenue: 0,
            orderCount: 0
          };
        }
        productStats[productId].totalQuantity += item.quantity;
        productStats[productId].totalRevenue += item.product.price * item.quantity;
        productStats[productId].orderCount += 1;
      });
    });

    const topProducts = Object.values(productStats)
      .sort((a, b) => b.totalRevenue - a.totalRevenue)
      .slice(0, 5);

    const insights = {
      vendorId,
      summary: {
        totalOrders,
        totalRevenue,
        averageOrderValue: totalOrders > 0 ? totalRevenue / totalOrders : 0,
        totalProducts: Object.keys(productStats).length
      },
      topProducts,
      recentTrend: totalOrders > 5 ? 'growing' : totalOrders > 0 ? 'stable' : 'new',
      generatedAt: new Date().toISOString()
    };

    res.json({
      success: true,
      data: insights
    });
  } catch (error) {
    next(error);
  }
};

export const getDemandPrediction = async (req, res, next) => {
  try {
    const { vendorId } = req.params;

    const vendorOrders = getOrdersForAnalytics(vendorId);

    if (vendorOrders.length < 3) {
      return res.json({
        success: true,
        data: {
          message: 'Insufficient data for prediction. Need at least 3 orders.',
          predictions: []
        }
      });
    }

    // Simple moving average prediction
    const recentOrders = vendorOrders.slice(-7);
    const avgDailyOrders = recentOrders.length / 7;
    const avgOrderValue = recentOrders.reduce((sum, o) => sum + o.total, 0) / recentOrders.length;

    const predictions = [];
    for (let i = 1; i <= 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      
      predictions.push({
        date: date.toISOString().split('T')[0],
        predictedOrders: Math.round(avgDailyOrders * (0.9 + Math.random() * 0.2)),
        predictedRevenue: Math.round(avgOrderValue * avgDailyOrders * (0.9 + Math.random() * 0.2)),
        confidence: 'medium'
      });
    }

    res.json({
      success: true,
      data: {
        vendorId,
        predictions,
        historicalAverage: {
          dailyOrders: avgDailyOrders.toFixed(2),
          orderValue: avgOrderValue.toFixed(2)
        },
        algorithmUsed: 'simple-moving-average',
        generatedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    next(error);
  }
};

export const chatWithAI = async (req, res, next) => {
  try {
    if (!openai) {
      throw new AppError('OpenAI not configured. Please add OPENAI_API_KEY to .env', 500);
    }

    const { message, conversationHistory = [] } = req.body;

    const systemPrompt = `You are a helpful assistant for GharTak, a hyperlocal grocery delivery platform. 
Help users with:
- Finding products and vendors
- Order tracking and status
- Platform features and navigation
- Payment and delivery questions
Keep responses concise and friendly.`;

    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory,
      { role: 'user', content: message }
    ];

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: messages,
      max_tokens: 200,
      temperature: 0.7,
    });

    const aiResponse = completion.choices[0].message.content;

    res.json({
      success: true,
      data: {
        response: aiResponse,
        conversationHistory: [...conversationHistory, 
          { role: 'user', content: message },
          { role: 'assistant', content: aiResponse }
        ]
      }
    });
  } catch (error) {
    if (error.message?.includes('API key')) {
      next(new AppError('OpenAI API key is invalid or missing', 500));
    } else {
      next(error);
    }
  }
};
