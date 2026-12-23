const express = require('express')
const validator = require('validator')
const bcrypt = require('bcryptjs')
const User = require('../models/User')
const jwt = require('jsonwebtoken')
const authMiddleware = require('../middleware/authMiddleware')

const router = express.Router()

// Signup API
router.post('/signup', async (req, res) => {
  try {
    // Check required fields
    if (!req.body.name || !req.body.emailId || !req.body.password) {
      return res.status(400).json({
        message: 'Required fields are missing'
      })
    }

    // Validate email
    if (!validator.isEmail(req.body.emailId)) {
      return res.status(400).json({
        message: 'Email is not valid'
      })
    }

    // Validate password strength
    if (!validator.isStrongPassword(req.body.password)) {
      return res.status(400).json({
        message: 'Password is not valid!'
      })
    }

    // Check existing user
    const existingUser = await User.findOne({
      emailId: req.body.emailId
    })

    if (existingUser) {
      return res.status(409).json({
        message: 'User already exists'
      })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(req.body.password, 10)

    // Create user
    await User.create({
      name: req.body.name,
      emailId: req.body.emailId,
      password: hashedPassword
    })

    return res.status(201).json({
      message: 'Signup successful'
    })

  } catch (error) {
    console.error(error)

    return res.status(500).json({
      message: 'Something went wrong'
    })
  }
})

// Login API
router.post('/login', async (req, res) => {
  try {
    if (!req.body.emailId || !req.body.password) {
      return res.status(400).json({
        message: 'Required fields are missing'
      })
    }

    if (!validator.isEmail(req.body.emailId)) {
      return res.status(400).json({
        message: 'Email is not valid'
      })
    }

    const existingUser = await User.findOne({
      emailId: req.body.emailId
    })

    if (!existingUser) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    const isPasswordValid = await bcrypt.compare(
      req.body.password,
      existingUser.password
    )

    if (!isPasswordValid) {
      return res.status(401).json({
        message: 'Invalid password'
      })
    }

    // Generate JWT
    const token = jwt.sign(
      { userId: existingUser._id },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    )

    // Store JWT in HTTP-only cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 1000,
      path: '/'
    })

    return res.status(200).json({
      message: 'Login successful'
    })

  } catch (error) {
    console.error(error)

    return res.status(500).json({
      message: 'Something went wrong'
    })
  }
})

// Get authenticated user
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId)

    if (!user) {
      return res.status(401).json({
        message: 'User not found'
      })
    }

    return res.status(200).json({
      name: user.name,
      emailId: user.emailId
    })

  } catch (error) {
    console.error(error)

    return res.status(500).json({
      message: 'Something went wrong'
    })
  }
})


router.post('/logout', (req, res) => {
  try {
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/'
    })

    return res.status(200).json({
      message: 'Logout successful'
    })

  } catch (error) {
    console.error(error)

    return res.status(500).json({
      message: 'Something went wrong'
    })
  }
})

module.exports = router