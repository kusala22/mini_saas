const express = require('express')
const crypto = require('crypto')
const authMiddleware = require('../middleware/auth')
const { readData, writeData } = require('../storage/dataStore')

const router = express.Router()

router.use(authMiddleware)

router.get('/', (request, response) => {
  const data = readData()
  const tasks = data.tasks
    .filter((task) => task.userId === request.user.id)
    .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt))

  return response.json(tasks)
})

router.post('/', (request, response) => {
  const title = typeof request.body.title === 'string' ? request.body.title.trim() : ''
  const description =
    typeof request.body.description === 'string' ? request.body.description.trim() : ''

  if (!title) {
    return response.status(400).json({ message: 'Task title is required.' })
  }

  const data = readData()
  const task = {
    id: crypto.randomUUID(),
    userId: request.user.id,
    title,
    description,
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  data.tasks.push(task)
  writeData(data)

  return response.status(201).json(task)
})

router.put('/:id', (request, response) => {
  const { id } = request.params
  const data = readData()
  const task = data.tasks.find((entry) => entry.id === id && entry.userId === request.user.id)

  if (!task) {
    return response.status(404).json({ message: 'Task not found.' })
  }

  const nextTitle =
    typeof request.body.title === 'string' ? request.body.title.trim() : task.title
  const nextDescription =
    typeof request.body.description === 'string'
      ? request.body.description.trim()
      : task.description
  const nextStatus = request.body.status

  if (!nextTitle) {
    return response.status(400).json({ message: 'Task title is required.' })
  }

  if (nextStatus && !['pending', 'completed'].includes(nextStatus)) {
    return response.status(400).json({ message: 'Status must be pending or completed.' })
  }

  task.title = nextTitle
  task.description = nextDescription
  task.status = nextStatus || task.status
  task.updatedAt = new Date().toISOString()

  writeData(data)

  return response.json(task)
})

router.delete('/:id', (request, response) => {
  const { id } = request.params
  const data = readData()
  const taskIndex = data.tasks.findIndex(
    (entry) => entry.id === id && entry.userId === request.user.id,
  )

  if (taskIndex === -1) {
    return response.status(404).json({ message: 'Task not found.' })
  }

  data.tasks.splice(taskIndex, 1)
  writeData(data)

  return response.json({ message: 'Task deleted successfully.' })
})

module.exports = router
