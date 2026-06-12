const jwt = require('jsonwebtoken');

/**
 * Middleware to verify JWT token and authorize routes.
 */
const protect = (req, res, next) => {
  // Read token from the Authorization header (expected format: "Bearer <token>")
  const authHeader = req.headers.authorization;

  // If the Authorization header is missing or does not start with "Bearer ", return 401
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Access Denied. No token provided.',
    });
  }

  try {
    // Extract token (remove the "Bearer " prefix)
    const token = authHeader.split(' ')[1];

    // Verify token using JWT_SECRET
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Store decoded user details in req.user so that protected routes can access it
    req.user = decoded;

    // Proceed to the next middleware or route handler
    next();
  } catch (error) {
    // If the token is expired or altered, return 401
    return res.status(401).json({
      success: false,
      message: 'Access Denied. Invalid or expired token.',
    });
  }
};

module.exports = protect;
