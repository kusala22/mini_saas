const jwt = require('jsonwebtoken')

function authMiddleware(request, response, next) {
  const authHeader = request.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return response.status(401).json({ message: 'Authorization token is required.' })
  }

  const token = authHeader.split(' ')[1]

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'taskflow_dev_secret')
    request.user = decoded
    return next()
  } catch {
    return response.status(401).json({ message: 'Invalid or expired token.' })
  }
}

module.exports = authMiddleware
