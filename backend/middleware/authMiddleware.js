const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware to verify JWT token and authenticate user
const authMiddleware = async (req, res, next) => {
  try {
    // Get token from Authorization header (format: "Bearer <token>")
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ 
        message: 'No token provided. Access denied.' 
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Find user by ID from token payload
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({ 
        message: 'User not found. Invalid token.' 
      });
    }

    // Attach user to request object so we can use it in routes
    req.user = user;
    next(); // Continue to the next middleware/route handler
    
  } catch (error) {
    return res.status(401).json({ 
      message: 'Invalid token. Authentication failed.' 
    });
  }
};

module.exports = authMiddleware;