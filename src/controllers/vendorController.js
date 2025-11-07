import { AppError } from '../middleware/errorHandler.js';

// Mock vendor data (same as frontend)
const mockVendors = [
  {
    id: '1',
    name: 'Fresh Veggie Corner',
    category: 'Vegetables',
    rating: 4.5,
    distance: '0.5 km',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400',
    tags: ['Fresh', 'Organic', 'Vegetables'],
    deliveryTime: '30-45 min',
    minOrder: 50,
  },
  {
    id: '2',
    name: 'Daily Needs Store',
    category: 'Grocery',
    rating: 4.3,
    distance: '0.8 km',
    image: 'https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=400',
    tags: ['Daily Needs', 'Grocery', 'Essentials'],
    deliveryTime: '20-30 min',
    minOrder: 100,
  },
  {
    id: '3',
    name: 'Farm Fresh Fruits',
    category: 'Fruits',
    rating: 4.7,
    distance: '1.2 km',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400',
    tags: ['Fruits', 'Fresh', 'Organic'],
    deliveryTime: '25-40 min',
    minOrder: 80,
  },
  {
    id: '4',
    name: 'Dairy Delight',
    category: 'Dairy',
    rating: 4.6,
    distance: '0.3 km',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400',
    tags: ['Dairy', 'Milk', 'Fresh'],
    deliveryTime: '15-25 min',
    minOrder: 30,
  },
];

const mockProducts = {
  '1': [
    {
      id: 'p1',
      vendorId: '1',
      name: 'Fresh Tomatoes',
      category: 'Vegetables',
      price: 40,
      unit: 'kg',
      image: 'https://images.unsplash.com/photo-1546470427-227c06da5638?w=300',
      inStock: true,
    },
    {
      id: 'p2',
      vendorId: '1',
      name: 'Potatoes',
      category: 'Vegetables',
      price: 30,
      unit: 'kg',
      image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300',
      inStock: true,
    },
    {
      id: 'p3',
      vendorId: '1',
      name: 'Onions',
      category: 'Vegetables',
      price: 35,
      unit: 'kg',
      image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=300',
      inStock: true,
    },
  ],
  '2': [
    {
      id: 'p7',
      vendorId: '2',
      name: 'Rice (Basmati)',
      category: 'Grains',
      price: 120,
      unit: 'kg',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300',
      inStock: true,
    },
    {
      id: 'p8',
      vendorId: '2',
      name: 'Whole Wheat Flour',
      category: 'Grains',
      price: 50,
      unit: 'kg',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300',
      inStock: true,
    },
  ],
  '3': [
    {
      id: 'p11',
      vendorId: '3',
      name: 'Fresh Apples',
      category: 'Fruits',
      price: 150,
      unit: 'kg',
      image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300',
      inStock: true,
    },
    {
      id: 'p12',
      vendorId: '3',
      name: 'Bananas',
      category: 'Fruits',
      price: 50,
      unit: 'dozen',
      image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300',
      inStock: true,
    },
  ],
  '4': [
    {
      id: 'p15',
      vendorId: '4',
      name: 'Fresh Milk',
      category: 'Dairy',
      price: 60,
      unit: 'liter',
      image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300',
      inStock: true,
    },
  ],
};

export const getAllVendors = async (req, res, next) => {
  try {
    const { category, location } = req.query;

    let filteredVendors = [...mockVendors];

    // Filter by category
    if (category) {
      filteredVendors = filteredVendors.filter(
        vendor => vendor.category.toLowerCase() === category.toLowerCase()
      );
    }

    res.json({
      success: true,
      count: filteredVendors.length,
      data: filteredVendors
    });
  } catch (error) {
    next(error);
  }
};

export const getVendorById = async (req, res, next) => {
  try {
    const { vendorId } = req.params;

    const vendor = mockVendors.find(v => v.id === vendorId);

    if (!vendor) {
      throw new AppError('Vendor not found', 404);
    }

    res.json({
      success: true,
      data: vendor
    });
  } catch (error) {
    next(error);
  }
};

export const getVendorProducts = async (req, res, next) => {
  try {
    const { vendorId } = req.params;

    const vendor = mockVendors.find(v => v.id === vendorId);

    if (!vendor) {
      throw new AppError('Vendor not found', 404);
    }

    const products = mockProducts[vendorId] || [];

    res.json({
      success: true,
      vendor: {
        id: vendor.id,
        name: vendor.name
      },
      count: products.length,
      data: products
    });
  } catch (error) {
    next(error);
  }
};
