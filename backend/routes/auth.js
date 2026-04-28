const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const crypto = require('crypto')
const { readData, writeData } = require('../storage/dataStore')

const router = express.Router()

function buildToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET || 'taskflow_dev_secret',
    { expiresIn: '7d' },
  )
}

function sanitizeUser(user) {
  return {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt,
  }
}

router.post('/signup', async (request, response) => {
  const { email, password } = request.body
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : ''

  if (!normalizedEmail || !password) {
    return response.status(400).json({ message: 'Email and password are required.' })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(normalizedEmail)) {
    return response.status(400).json({ message: 'Please provide a valid email address.' })
  }

  if (password.length < 6) {
    return response.status(400).json({ message: 'Password must be at least 6 characters.' })
  }

  const data = readData()
  const existingUser = data.users.find((user) => user.email === normalizedEmail)

  if (existingUser) {
    return response.status(409).json({ message: 'An account with this email already exists.' })
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const user = {
    id: crypto.randomUUID(),
    email: normalizedEmail,
    passwordHash,
    createdAt: new Date().toISOString(),
  }

  data.users.push(user)
  writeData(data)

  return response.status(201).json({
    message: 'Account created successfully.',
    user: sanitizeUser(user),
  })
})

router.post('/login', async (request, response) => {
  const { email, password } = request.body
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : ''

  if (!normalizedEmail || !password) {
    return response.status(400).json({ message: 'Email and password are required.' })
  }

  const data = readData()
  const user = data.users.find((entry) => entry.email === normalizedEmail)

  if (!user) {
    return response.status(401).json({ message: 'Invalid email or password.' })
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash)

  if (!isMatch) {
    return response.status(401).json({ message: 'Invalid email or password.' })
  }

  return response.json({
    token: buildToken(user),
    user: sanitizeUser(user),
  })
})

module.exports = router
