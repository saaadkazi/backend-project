const User = require('../models/User');
const jwt = require('jsonwebtoken');

/**
 * Registers a new user.
 * POST /api/register
 */
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate that all fields are provided
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and password',
      });
    }

    // Check if the user already exists in the database
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists',
      });
    }

    // Create a new user in the database
    const newUser = await User.create({
      name,
      email,
      password, // Password stored as plain text for now (simple / beginner friendly)
    });

    // Return success response with created user details
    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        createdAt: newUser.createdAt,
      },
    });
  } catch (error) {
    // Handle database or server errors
    console.error('Error in registerUser:', error);
    return res.status(500).json({
      success: false,
      message: 'Server Error. Failed to register user.',
      error: error.message,
    });
  }
};

/**
 * Log in an existing user.
 * POST /api/login
 */
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate that both fields are provided
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password',
      });
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'User does not exist',
      });
    }

    // Compare password (plain text comparison)
    if (user.password !== password) {
      return res.status(400).json({
        success: false,
        message: 'Incorrect password',
      });
    }

    // Generate JWT token containing user id and email
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // Return success response with token and user details
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Error in loginUser:', error);
    return res.status(500).json({
      success: false,
      message: 'Server Error. Failed to log in.',
      error: error.message,
    });
  }
};

/**
 * Get the profile of the currently logged-in user.
 * GET /api/profile
 */
const getProfile = async (req, res) => {
  try {
    // req.user is populated by the authMiddleware (protect)
    const userId = req.user.id;

    // Find user in the database, excluding the password field from selection
    const user = await User.findById(userId).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Return the user details
    return res.status(200).json({
      success: true,
      message: 'User profile retrieved successfully',
      data: user,
    });
  } catch (error) {
    console.error('Error in getProfile:', error);
    return res.status(500).json({
      success: false,
      message: 'Server Error. Failed to retrieve profile.',
      error: error.message,
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getProfile,
};
