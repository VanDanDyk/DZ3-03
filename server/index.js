import cookieParser from 'cookie-parser'
import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import mongoose from 'mongoose'
import routes from './routes.js'

dotenv.config()
const app = express()

app.use(
  cors({
    origin: '*',
    exposedHeaders: ['Authorization', 'refresh-token', 'userid', 'username'],
  }),
)
app.use(express.json())
app.use(routes)

mongoose.connect(process.env.MONGO_URI).then(() => {
  app.listen(process.env.PORT, () => {
    console.log(`server is running on PORT: ${process.env.PORT}`)
  })
})
