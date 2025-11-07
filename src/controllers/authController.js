import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AppError } from '../middleware/errorHandler.js';

// In-memory user storage (replace with database in production)
const users = new Map();

// Helper function to generate JWT token
const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET || 'your_jwt_secret_key_change_this_in_production',
    { expiresIn: '7d' }
  );
};

// Signup
export const signup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = Array.from(users.values()).find(
      (user) => user.email === email
    );

    if (existingUser) {
      throw new AppError('Email already registered', 400);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const userId = `USER-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newUser = {
      id: userId,
      name,
      email,
      password: hashedPassword,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    users.set(userId, newUser);

    // Generate token
    const token = generateToken(userId);

    // Return user without password
    const { password: _, ...userWithoutPassword } = newUser;

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        user: userWithoutPassword,
        token,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Login
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = Array.from(users.values()).find((u) => u.email === email);

    if (!user) {
      throw new AppError('Invalid email or password', 401);
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new AppError('Invalid email or password', 401);
    }

    // Generate token
    const token = generateToken(user.id);

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: userWithoutPassword,
        token,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get profile (protected)
export const getProfile = async (req, res, next) => {
  try {
    const user = users.get(req.userId);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      success: true,
      data: userWithoutPassword,
    });
  } catch (error) {
    next(error);
  }
};

// Update profile (protected)
export const updateProfile = async (req, res, next) => {
  try {
    const user = users.get(req.userId);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    const { name, email } = req.body;

    // Check if email is being changed and if it's already taken
    if (email && email !== user.email) {
      const emailExists = Array.from(users.values()).find(
        (u) => u.email === email && u.id !== user.id
      );

      if (emailExists) {
        throw new AppError('Email already in use', 400);
      }
    }

    // Update user
    if (name) user.name = name;
    if (email) user.email = email;
    user.updatedAt = new Date().toISOString();

    users.set(user.id, user);

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: userWithoutPassword,
    });
  } catch (error) {
    next(error);
  }
};

// Helper function to get user by ID (for other controllers)
export const getUserById = (userId) => {
  return users.get(userId);
};

// Helper function to get all users (for admin purposes)
export const getAllUsers = () => {
  return Array.from(users.values()).map(({ password, ...user }) => user);
};
