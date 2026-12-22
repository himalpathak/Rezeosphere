import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'

const app = express()

const PORT = process.env.PORT || 5000


app.use(express.json())


app.get('/', (req, res) => {
  res.send('Welcome to Rezeosphere API!')
})


app.get('/api/health', (req, res) => {
  res.json({
    status: 'success',
    message: 'Rezeosphere API is running!'
  })
})


async function startServer() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is missing from .env')
    }

    await mongoose.connect(process.env.MONGODB_URI)

    console.log('Successful Connection --> MongoDB Atlas!')

    app.listen(PORT, () => {
      console.log(`Rezeosphere server --> All good port ${PORT}`)
    })
  } catch (error) {
    console.error('Database connection failed:', error.message)
    process.exit(1)
  }
}

startServer()