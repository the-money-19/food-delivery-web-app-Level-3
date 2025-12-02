// backend/middleware/adminMiddleware.js

const admin = (req, res, next) => {
    // 'req.user' is populated by the 'protect' middleware (checking the JWT)
    if (req.user && req.user.isAdmin) {
        next(); // User is authenticated AND is an Admin
    } else {
        res.status(401); // 401: Unauthorized
        throw new Error('Not authorized as an admin');
    }
};

export { admin };