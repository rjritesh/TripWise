const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
  try {
    // Extract token from cookies
    const token = req.cookies.token

    // Check if token exists
    if (!token) {
      return res.status(401).json({
        message: 'Unauthorized'
      })
    }

    // Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // Attach user ID to request
    req.userId = decoded.userId

    // Continue to route handler
    next()

  } catch (error) {
    if (
      error.name === 'TokenExpiredError' ||
      error.name === 'JsonWebTokenError' ||
      error.name === 'NotBeforeError'
    ) {
      return res.status(401).json({
        message: 'Invalid or expired token'
      })
    }

    console.error(error)

    return res.status(500).json({
      message: 'Something went wrong'
    })
  }
}

module.exports = authMiddleware