const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getProfile } = require('../controller/userController');
const protect = require('../middleware/authMiddleware');

// Route for user registration
// POST /api/register
router.post('/register', registerUser);

// Route for user login
// POST /api/login
router.post('/login', loginUser);

// Route to get logged-in user profile
// GET /api/profile
router.get('/profile', protect, getProfile);

module.exports = router;
