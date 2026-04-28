const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const authRoutes = require('./routes/auth')
const taskRoutes = require('./routes/tasks')
const { ensureDataFile } = require('./storage/dataStore')

dotenv.config()

const app = express()
const port = Number(process.env.PORT) || 5000

ensureDataFile()

app.use(
  cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    credentials: true,
  }),
)
app.use(express.json())

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)
app.use('/api/tasks', taskRoutes)

app.use((error, _request, response, _next) => {
  console.error(error)
  response.status(500).json({ message: 'Internal server error.' })
})

app.listen(port, () => {
  console.log(`TaskFlow backend running on http://localhost:${port}`)
})
