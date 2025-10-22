// Mock authentication middleware for testing purposes
// This bypasses Firebase verification and creates a mock user

const authenticateToken = async (req, res, next) => {
    try {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

        if (!token) {
            return res.status(401).json({ error: 'Access token required' });
        }

        console.log('Mock authentication - accepting token:', token.substring(0, 20) + '...');
        
        // Mock user data for testing
        const mockUser = {
            uid: 'test-user-123',
            email: 'test@example.com',
            name: 'Test User',
            picture: 'https://via.placeholder.com/50'
        };

        console.log('Mock user authenticated:', mockUser.uid);

        // Attach user info to request
        req.user = mockUser;

        next();
    } catch (error) {
        console.error('Mock authentication error:', error);
        res.status(403).json({ 
            error: 'Authentication failed',
            message: error.message 
        });
    }
};

module.exports = { authenticateToken };
