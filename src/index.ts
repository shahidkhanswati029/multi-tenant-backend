import express from 'express'
import cors from 'cors'

// Always include `.js` in imports when using ts-node/esm
import routes from './routes/index.js'
import { errorHandler } from './middleware/error.js'
import { env } from './config/env.js'

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Health check
app.get('/health', (_req, res) => res.json({ ok: true }))

// Routes
app.use(routes)

// Error handler
app.use(errorHandler)

// Start server
app.listen(env.PORT, () => {
  console.log(`✅ API running on http://localhost:${env.PORT}`)
})
