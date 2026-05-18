import jwt from 'jsonwebtoken'
import UserModel from '../models/userModel.js'

const auth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || req.headers.Authorization
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Unauthorized access. Token missing.' })
    }

    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    if (!decoded?.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized access. Invalid token.' })
    }

    const user = await UserModel.findById(decoded.id)
    if (!user) {
      return res.status(401).json({ success: false, message: 'Unauthorized access. User not found.' })
    }

    req.userId = user._id.toString()
    req.userEmail = user.email
    req.userName = user.name
    next()
  } catch (error) {
    console.log('Auth middleware error:', error.message)
    res.status(401).json({ success: false, message: 'Unauthorized access. Invalid or expired token.' })
  }
}

export default auth
