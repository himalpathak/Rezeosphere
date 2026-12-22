
import express from 'express'

const app = express()

const port = 5000

app.get('/', (req, res) => {
  res.send('Welcome to Rezeosphere API !')
})

app.listen(port, () => {
  console.log(`Rezeosphere server --> All good on port ${port}`)
})
