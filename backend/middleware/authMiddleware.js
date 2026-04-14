const jwt = require('jsonwebtoken');

// Middleware for verifying JWT tokens
const authMiddleware = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'No token provided.' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: 'Failed to authenticate token.' });
        }
        // If everything is good, save to request for use in other routes
        req.userId = decoded.id;
        next();
    });
};

module.exports = authMiddleware;
