const express = require('express')
const cors = require('cors')
const connectDb = require('./config/db')
const cookieParser = require('cookie-parser')
require('dotenv').config()

const app = express()
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))
app.use(express.json());
app.use(cookieParser());

const authRouter = require('./routes/authRoutes')

app.use('/api/auth', authRouter)
app.use('/api/login', authRouter)
app.use('/api/logout', authRouter)

app.get('/', (req, res) => {
  res.send('Backend server is running')
})


connectDb().then(() => {
  app.listen(5001, () => {
    console.log('Backend server is running on port 5001')
  })
})
