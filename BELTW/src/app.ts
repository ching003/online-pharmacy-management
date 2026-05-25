import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import path from 'path'
// import { errorHandler } from './middlewares/error.middleware'
import routes from './routes'
import { setupSwagger } from './config/swagger'

const app = express()

app.use(cors())
app.use(helmet())
app.use(express.json())

// Serve static files from the V0 directory
app.use(express.static(path.join(__dirname, '../../V0')))

// Setup Swagger
setupSwagger(app);

// API routes
app.use('/api', routes)

// Serve the main HTML file for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../../V0/index.html'))
})

// app.use(errorHandler)

export default app
