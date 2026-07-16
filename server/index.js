import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

// Explicitly load .env from the server folder to ensure variables are available
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
dotenv.config({ path: path.resolve(__dirname, '.env') })

const app = express()
app.use(cors())
app.use(express.json())

const MONGO_URI = process.env.MONGO_URI || ''
if (!MONGO_URI) {
  console.error('MONGO_URI not set. Add it to .env or set environment variable.')
}

// Connect to MongoDB (log full error if connection fails)
mongoose
  .connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err && err.message ? err.message : err))

const verificationSchema = new mongoose.Schema({
  name: String,
  enrollment: String,
  email: String,
  status: { type: String, default: 'pending' },
  createdAt: { type: Date, default: Date.now }
})

const Verification = mongoose.model('Verification', verificationSchema)

app.post('/api/verify', async (req, res) => {
  try {
    const { name, enrollment, email } = req.body
    if (!name || !enrollment || !email) {
      return res.status(400).json({ ok: false, message: 'Missing required fields' })
    }

    const doc = new Verification({ name, enrollment, email })
    await doc.save()

    return res.json({ ok: true, message: 'Verification request saved', id: doc._id })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ ok: false, message: 'Server error' })
  }
})

const port = process.env.PORT || 5175
app.listen(port, () => console.log(`FIEM backend listening on http://localhost:${port}`))
